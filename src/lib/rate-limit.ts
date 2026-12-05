/**
 * Rate limiter supporting optional shared Upstash Redis REST storage for distributed serverless
 * deployments, with fail-safe fallback to a process-local sliding-window limiter.
 *
 * NOTE: Process-local limiting alone only enforces per-instance limits and is NOT globally
 * consistent across multiple serverless instances unless UPSTASH_REDIS_REST_URL and
 * UPSTASH_REDIS_REST_TOKEN are configured.
 */

interface RateLimitBucket {
  timestamps: number[];
}

export interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
  mode: "upstash-redis" | "local-memory";
}

const store = new Map<string, RateLimitBucket>();

export function extractClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "local-client";
}

export function checkRateLimit(
  key: string,
  config: RateLimitConfig
): RateLimitResult {
  const now = Date.now();
  const cutoff = now - config.windowMs;
  const existing = store.get(key);
  const recent = existing
    ? existing.timestamps.filter((ts) => ts > cutoff)
    : [];

  if (recent.length >= config.maxRequests) {
    const oldest = recent[0] ?? now;
    const retryAfterMs = Math.max(oldest + config.windowMs - now, 1000);
    store.set(key, { timestamps: recent });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
      mode: "local-memory",
    };
  }

  recent.push(now);
  store.set(key, { timestamps: recent });

  if (store.size > 500) {
    for (const [entryKey, bucket] of store.entries()) {
      if (bucket.timestamps.every((ts) => ts <= cutoff)) {
        store.delete(entryKey);
      }
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, config.maxRequests - recent.length),
    retryAfterSeconds: 0,
    mode: "local-memory",
  };
}

/**
 * Enforces rate limits via Upstash Redis REST when configured, failing safely to local memory.
 */
export async function enforceRateLimit(
  key: string,
  config: RateLimitConfig
): Promise<RateLimitResult> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!redisUrl || !redisToken) {
    return checkRateLimit(key, config);
  }

  const windowSeconds = Math.max(1, Math.ceil(config.windowMs / 1000));
  const redisKey = `rl:${key}`;

  try {
    const response = await fetch(`${redisUrl.replace(/\/+$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", redisKey],
        ["EXPIRE", redisKey, windowSeconds, "NX"],
        ["TTL", redisKey],
      ]),
      signal: AbortSignal.timeout(2500),
    });

    if (!response.ok) {
      return checkRateLimit(key, config);
    }

    const results = (await response.json()) as Array<{ result?: number }>;
    const count = Number(results?.[0]?.result ?? 1);
    const ttl = Number(results?.[2]?.result ?? windowSeconds);

    if (count > config.maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: ttl > 0 ? ttl : windowSeconds,
        mode: "upstash-redis",
      };
    }

    return {
      allowed: true,
      remaining: Math.max(0, config.maxRequests - count),
      retryAfterSeconds: 0,
      mode: "upstash-redis",
    };
  } catch (err) {
    console.warn("Distributed rate-limit store unavailable; falling back to local memory.", err);
    return checkRateLimit(key, config);
  }
}

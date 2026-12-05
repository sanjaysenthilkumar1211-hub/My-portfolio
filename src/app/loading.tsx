import { ProjectCardSkeleton } from "@/components/ui/ProjectCardSkeleton";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Grid } from "@/components/ui/Grid";

export default function Loading() {
  return (
    <SectionContainer spacing="default" aria-label="Loading page content">
      <div className="mb-10 space-y-4">
        <div className="h-3.5 w-32 animate-pulse rounded bg-surface-muted" />
        <div className="h-10 w-2/3 max-w-xl animate-pulse rounded-lg bg-surface-muted" />
        <div className="h-5 w-1/2 max-w-md animate-pulse rounded bg-surface-muted" />
      </div>
      <Grid cols={2} gap="md">
        <ProjectCardSkeleton isLoading />
        <ProjectCardSkeleton isLoading />
      </Grid>
    </SectionContainer>
  );
}


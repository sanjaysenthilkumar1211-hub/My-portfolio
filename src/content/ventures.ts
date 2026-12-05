import type { VentureEntry } from "./schema";

/**
 * Business and entrepreneurial context for the Ventures page, based strictly on the approved brief.
 * The resume records the Admission Consultant role separately in experience.ts.
 * No separate official title, venture dates, revenue, employees, or client figures are asserted.
 */
export const ventures = [
  {
    id: "shasthi-guru",
    name: "SHASTHI GURU",
    description:
      "Business and entrepreneurial interests spanning education support, real estate exploration, IT solutions, and digital presence.",
    areas: [
      "Education and admission consulting",
      "Real estate research and opportunities",
      "IT solutions and digital products",
      "Business development and digital presence",
    ],
    formalRole: null,
    formalPeriod: null,
    note:
      "The resume separately lists Sanjay's formal role as Admission Consultant at SHASTHI GURU, Udumalpet (20 May 2026 – 4 June 2026). That employment record is kept distinct from broader business and venture interests.",
  },
] satisfies readonly VentureEntry[];


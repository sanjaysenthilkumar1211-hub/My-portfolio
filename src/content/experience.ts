import type { ExperienceEntry } from "./schema";

/** Most recent experience first. Dates, titles, and descriptions match the approved resume. */
export const experience = [
  {
    id: "shasthi-guru-admission-consultant",
    role: "Admission Consultant",
    organization: "SHASTHI GURU",
    location: "Udumalpet",
    startDate: "2026-05-20",
    endDate: "2026-06-04",
    displayDate: "20 May 2026 – 4 June 2026",
    description:
      "Supported prospective students with admission enquiries and explained relevant options and next steps.",
    category: "Education Consulting",
  },
  {
    id: "budget-app-studio-seo-intern",
    role: "SEO Intern",
    organization: "Budget App Studio",
    location: "Coimbatore",
    startDate: "2025-06",
    endDate: "2025-07",
    displayDate: "June 2025 – July 2025",
    description:
      "Conducted keyword research and competitor analysis, and worked on on-page and off-page optimisation.",
    category: "SEO and Digital Marketing",
  },
  {
    id: "internshala-digital-marketing-intern",
    role: "Digital Marketing Intern",
    organization: "Internshala",
    location: "Coimbatore",
    startDate: "2025-02",
    endDate: "2025-04",
    displayDate: "February 2025 – April 2025",
    description:
      "Gained practical exposure to digital marketing, online communication and campaign-related activities.",
    category: "Digital Marketing",
  },
  {
    id: "geeks-kepler-web-development-intern",
    role: "Basic Web Development Intern",
    organization: "Geeks Kepler",
    location: "Virtual",
    startDate: "2024-06-14",
    endDate: "2024-07-15",
    displayDate: "14 June 2024 – 15 July 2024",
    description: "Completed a four-week programme introducing web development concepts.",
    category: "Web Development",
  },
] satisfies readonly ExperienceEntry[];


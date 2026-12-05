import type { EducationEntry } from "./schema";

export const education = [
  {
    id: "karunya-btech-cse-ai",
    qualification: "B.Tech",
    institution: "Karunya Institute of Technology and Sciences (Deemed to be University)",
    period: "2023–2027",
    field: "Computer Science and Engineering (Artificial Intelligence)",
  },
  {
    id: "srinivasa-vidhyalaya-hsc",
    qualification: "HSC",
    institution: "Srinivasa Vidhyalaya Matriculation Higher Secondary School",
    period: "2021–2023",
    field: "CS-Maths",
  },
] satisfies readonly EducationEntry[];


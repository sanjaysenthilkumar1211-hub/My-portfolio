import type { ProfileContent } from "./schema";
import { assets } from "./assets";

/** Resume-backed identity and contact information. */
export const profile = {
  name: "Sanjay S.",
  location: "Udumalpet, Tamil Nadu, India",
  phone: "+91 9123569077",
  email: "sanjaysenthilkumar1211@gmail.com",
  linkedin: "https://linkedin.com/in/sanjay-s-1871042b1",
  github: "https://github.com/sanjay-1211",
  tagline: "Ideas into Intelligence.",
  brandStatement:
    "Building intelligent systems. Creating meaningful experiences. Exploring what's next.",
  headline: "Building intelligent systems. Creating meaningful experiences.",
  introduction:
    "I'm Sanjay S., a B.Tech Computer Science and Engineering (Artificial Intelligence) student based in Udumalpet, Tamil Nadu, India. My project experience spans mobile and web application development, with internship exposure in SEO, digital marketing and web development, alongside student-facing experience as an Admission Consultant.",
  professionalSummary:
    "B.Tech Computer Science and Engineering (Artificial Intelligence) student (2023–2027) with project experience in mobile and web application development, internship exposure in SEO, digital marketing and web development, and student-facing experience as an Admission Consultant. Combines technical knowledge with communication, problem-solving and adaptability, and is keen to learn and contribute in an entry-level role.",
  educationLabel: "B.Tech Computer Science and Engineering (Artificial Intelligence)",
  graduationYears: "2023–2027",
  profileImage: assets.profilePhoto,
  resumePdf: assets.resumePdf,
  socialLinks: [
    {
      platform: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/in/sanjay-s-1871042b1",
    },
    {
      platform: "github",
      label: "GitHub",
      href: "https://github.com/sanjay-1211",
    },
  ],
} satisfies ProfileContent;


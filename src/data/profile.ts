import type { ProfileData } from "@/types/content";
import type { ResumeContact } from "@/types/resume";

export const profile: ProfileData = {
  fullName: "Sugam",
  headline: "Full-Stack Developer | AI/ML Enthusiast",

  // The big text at the top of the homepage.
  greeting: "Hi, I'm Sugam.",
  intro:
    "A Computer Engineering student building full-stack web applications and exploring AI and machine learning.",

  // The "About" paragraph on the homepage. One entry per paragraph.
  bio: [
    "I'm an eighth-semester Computer Engineering student in Nepal. I started with HTML, CSS, and JavaScript, and I'm now learning to build complete full-stack applications with React and Next.js.",
    "This portfolio is one of those projects. I'm building it step by step, from the interface to the contact form to deployment, so that I understand every layer of it.",
    "Alongside web development, I'm drawn to AI and machine learning, and I'm working toward a software engineering career that can grow internationally.",
  ],

  location: "Nepal",

  photo: { src: "/images/sugam.PNG", alt: "Portrait of Sugam" },

  learningFocus: [
    "React and Next.js",
    "TypeScript",
    "Databases with PostgreSQL",
    "Deploying full-stack applications to production servers",
  ],

  careerInterests: [
    "Full-stack software engineering",
    "Applied AI and machine learning",
  ],
};

export const contact: ResumeContact = {
  location: profile.location,
  email: "luitelsugam19@gmail.com",
  githubUrl: "https://github.com/sugam-3",
  linkedinUrl: "https://www.linkedin.com/in/sugam-luitel/",
};
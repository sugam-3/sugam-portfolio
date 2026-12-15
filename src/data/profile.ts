import type { ProfileData } from "@/types/content";
import type { ResumeContact } from "@/types/resume";

// ---------------------------------------------------------------------
// YOUR PERSONAL DETAILS
//
// Edit the text, save the file, and the website updates.
// Only write facts that are true.
// ---------------------------------------------------------------------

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
    "This portfolio is one of those projects. I'm building it step by step, from the interface to the database to deployment, so that I understand every layer of it.",
    "Alongside web development, I'm drawn to AI and machine learning, and I'm working toward a software engineering career that can grow internationally.",
  ],

  location: "Nepal",

  // YOUR PHOTO: put the file in the folder public/images/, then remove the
  // two slashes at the start of the next line and fix the file name.
  photo: { src: "/images/sugam.jpg", alt: "Portrait of Sugam" },

  learningFocus: [
    "React and Next.js",
    "TypeScript",
    "Databases with PostgreSQL and Prisma",
    "Deploying full-stack applications to production servers",
  ],

  careerInterests: [
    "Full-stack software engineering",
    "Applied AI and machine learning",
    "International career opportunities",
  ],
};

// Your contact details, shown in the footer and on the resume page.
// Remove the slashes from a line to show it. Leave it out to hide it.
export const contact: ResumeContact = {
  location: profile.location,
  email: "luitelsugam19@gmail.com",
  githubUrl: "https://github.com/sugam-3",
  linkedinUrl: "https://www.linkedin.com/in/sugam-luitel/",
};
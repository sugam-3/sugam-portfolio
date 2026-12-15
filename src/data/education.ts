import type { Certification, EducationRecord } from "@/types/content";

// ---------------------------------------------------------------------
// EDUCATION
//
// Text in [square brackets] is a placeholder: replace it with your real
// information. Only write facts that are true.
// ---------------------------------------------------------------------

export const educationHeader = {
  eyebrow: "Education",
  title: "Engineering education.",
  description:
    "My degree, my academic timeline, and the coursework and projects that shaped my skills.",
};

export const education: EducationRecord = {
  degree: "Bachelor of Computer Engineering",
  institution: "Kathford College of Engineering & Management",
  university: "Tribhuvan University (TU)",
  period: "2022 to 2027",
  status: "Eighth semester (final year)",
  coursework: [
    "Data Structures and Algorithms",
    "Database Management Systems",
    "Artificial Intelligence",
    "Computer Networks"
  ],
};

// Add real certifications here. The Certifications section on the
// Education and Resume pages appears when there is at least one.
//
// Example:
 export const certifications: Certification[] = [
  {
    name: "JavaScript Certification",
    issuer: "freeCodeCamp.org",
    year: "2026",
  },
  {
    name: "Machine Learning with Python Certification ",
    issuer: "freeCodeCamp.org",
    year: "2026",
  },
];

// Central place for site-wide information.
// In Phase 7, much of this will move into the database and be editable
// from the admin dashboard. For now it lives here.

export const siteConfig = {
  name: "Sugam",
  title: "Full-Stack Developer | AI/ML Enthusiast",
  description: "Portfolio of Sugam: full-stack development and AI/ML projects.",
};

export type NavLink = {
  label: string;
  href: string;
};

// The pages will be built in the coming phases.
// Until then, these links will show a 404 page. That is expected.
export const navLinks: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Education", href: "/education" },
  { label: "Journey", href: "/journey" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

// PLACEHOLDERS: replace these with your real links when you are ready.
export const socialLinks: NavLink[] = [
  { label: "GitHub", href: "https://github.com/your-username" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/your-username" },
  { label: "Email", href: "mailto:your-email@example.com" },
];
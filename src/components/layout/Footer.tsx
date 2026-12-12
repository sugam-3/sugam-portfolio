import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { navLinks, siteConfig } from "@/lib/site";
import { safeHttpUrl } from "@/lib/urls";
import { getResumeContact } from "@/server/resume";

type ConnectLink = {
  label: string;
  href: string;
  newTab: boolean;
};

// A Server Component: it reads your contact details from the database and
// sends plain HTML, with no JavaScript, to the browser.
export async function Footer() {
  const year = new Date().getFullYear();
  const contact = await getResumeContact();

  // Only the links you have actually filled in.
  const connectLinks: ConnectLink[] = [];

  if (contact.email) {
    connectLinks.push({
      label: "Email",
      href: `mailto:${contact.email}`,
      newTab: false,
    });
  }

  const github = safeHttpUrl(contact.githubUrl);
  if (github) {
    connectLinks.push({ label: "GitHub", href: github, newTab: true });
  }

  const linkedin = safeHttpUrl(contact.linkedinUrl);
  if (linkedin) {
    connectLinks.push({ label: "LinkedIn", href: linkedin, newTab: true });
  }

  const linkStyles = "text-foreground transition-colors hover:text-accent";

  return (
    <footer className="border-t border-border">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="text-lg font-semibold tracking-tight">{siteConfig.name}</p>
          <p className="mt-2 max-w-xs text-sm text-muted">{siteConfig.title}</p>
        </div>

        <nav aria-label="Footer navigation">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Pages
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkStyles}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Connect
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {connectLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.newTab ? "_blank" : undefined}
                  rel={link.newTab ? "noopener noreferrer" : undefined}
                  className={linkStyles}
                >
                  {link.label}
                  {link.newTab && (
                    <span className="sr-only"> (opens in a new tab)</span>
                  )}
                </a>
              </li>
            ))}
            <li>
              <Link href="/contact" className={linkStyles}>
                Contact form
              </Link>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="py-6 text-sm text-muted">
          &copy; {year} {siteConfig.name}. All rights reserved.
        </Container>
      </div>
    </footer>
  );
}
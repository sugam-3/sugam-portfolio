import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { navLinks, siteConfig, socialLinks } from "@/lib/site";

// No "use client" here: this is a Server Component. It needs no
// interactivity, so it sends plain HTML and no JavaScript to the browser.
export function Footer() {
  
  const year = new Date().getFullYear();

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
                <Link
                  href={link.href}
                  className="text-foreground transition-colors hover:text-accent"
                >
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
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="text-foreground transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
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
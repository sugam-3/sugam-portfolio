import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { contactInvite } from "@/data/home";

export function ContactCta() {
  return (
    <Section aria-labelledby="contact-title">
      <h2
        id="contact-title"
        className="text-4xl font-semibold tracking-tight sm:text-5xl"
      >
        {contactInvite.title}
      </h2>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
        {contactInvite.description}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/contact">Contact me</ButtonLink>
        <ButtonLink href="/resume" variant="secondary">
          View resume
        </ButtonLink>
      </div>
    </Section>
  );
}
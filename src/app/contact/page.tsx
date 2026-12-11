import type { Metadata } from "next";
import { ContactForm } from "@/components/public/ContactForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Sugam about roles, collaborations, or questions about his work.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk."
        description="Whether it is a role, a collaboration, or a question about my work, send me a message using the form."
      />

      <Section aria-labelledby="contact-form-title" className="py-12 sm:py-16">
        <h2 id="contact-form-title" className="sr-only">
          Contact form
        </h2>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="space-y-4 text-muted">
            <p className="text-foreground">What to include</p>
            <p>
              Tell me a little about what you have in mind. The more context
              you share, the easier it is to reply usefully.
            </p>
            <p>
              Your name and email are used only to reply to your message.
            </p>
          </div>

          <ContactForm />
        </div>
      </Section>
    </>
  );
}
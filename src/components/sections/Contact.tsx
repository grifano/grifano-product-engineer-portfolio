import { Button } from "@/components/Button";
import { ExternalIcon } from "@/components/ExternalIcon";
import { ContactForm } from "./ContactForm";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact" title="Let's talk about your team" split>
      <p className="mt-4 max-w-reading text-lead text-ink-muted">
        Tell me about your product and who you&apos;re looking for. A few
        sentences are enough.
      </p>
      <ContactForm />
      {/* -ml-4: текст посилання стоїть на одній лінії із заголовком */}
      <div className="mt-6 -ml-4 lg:col-start-1 lg:row-start-3">
        <Button href="https://www.linkedin.com/in/sorlenko" variant="quiet">
          LinkedIn <ExternalIcon />
        </Button>
      </div>
    </Section>
  );
}

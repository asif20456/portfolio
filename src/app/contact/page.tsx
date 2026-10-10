import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Have an idea? Let's build it. Contact Asif Web Developer about a new website, web application or rebuild — including a direct email option.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Have an idea? Let's build it."
        description="Tell me what you are working on. If you already know the scope, great — if not, a rough idea is a perfectly good place to start."
        meta={
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-muted">
                Email
              </dt>
              <dd className="mt-1.5 text-sm font-medium">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="break-all text-ink transition-colors hover:text-accent"
                >
                  {siteConfig.contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-muted">
                Response
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">
                Usually within 1–2 business days
              </dd>
            </div>
          </dl>
        }
      />

      <ContactSection showHeading={false} />
    </>
  );
}

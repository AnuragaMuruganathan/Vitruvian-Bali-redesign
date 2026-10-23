import type { Metadata } from "next";
import { contactEmail, studios } from "@/data/site";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Vitruvian Bali collects, uses and protects your personal information.",
};

const sections: [string, string[]][] = [
  [
    "Information we collect",
    [
      "Personal information you provide, such as your name, contact details and payment information for deposits and payments.",
      "Class and session details, including the services you request, class times, fitness goals, health considerations and preferences.",
      "Website usage information, such as IP address, browser type, pages visited and referral sources, which helps us improve our services.",
    ],
  ],
  [
    "How we use it",
    [
      "To schedule and provide Pilates classes and personal training, including reminders and confirmations.",
      "To send relevant updates, schedules and news. You can opt out at any time.",
      "To process deposits and payments, respond to your enquiries, and meet our legal obligations.",
    ],
  ],
  [
    "Data security",
    [
      "We take reasonable measures to protect your personal information from unauthorised access, disclosure, alteration or destruction. No transmission over the internet is entirely secure, so we cannot guarantee absolute security.",
    ],
  ],
  [
    "Sharing of information",
    [
      "We may share information with service providers who help us operate our website, process payments and deliver studio services. They are contractually obliged to keep it confidential and secure.",
      "We may disclose information to comply with the law, respond to lawful requests, or protect our rights, privacy, safety or property.",
    ],
  ],
  [
    "Your choices",
    [
      `You may access and correct your personal information by contacting us at ${contactEmail}.`,
      "You can opt out of marketing communications by using the unsubscribe link in our emails or contacting us directly.",
    ],
  ],
  ["Children’s privacy", ["Our website and services are not intended for children under 18, and we do not knowingly collect their personal information."]],
  ["Changes to this policy", ["We may update this policy to reflect changes in our practices or for legal reasons. Changes will be posted on this page."]],
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero title="Privacy policy" line="How Vitruvian Bali collects, uses and protects your personal information." />
      <section className="bg-cream pb-[var(--pad-y)]">
        <div className="wrap grid gap-x-10 lg:grid-cols-2">
          {sections.map(([title, paras]) => (
            <div key={title} className="border-t border-ink/12 py-6">
              <h2 className="h-card">{title}</h2>
              <div className="mt-3 space-y-2 text-ink/80">
                {paras.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
          <div className="border-t border-ink/12 py-6">
            <h2 className="h-card">Contact us</h2>
            <p className="mt-3 text-ink/80">
              Vitruvian Bali, {studios.gatsu.address}
              <br />
              {studios.gatsu.phoneLabel} ·{" "}
              <a href={`mailto:${contactEmail}`} className="underline decoration-accent underline-offset-4">
                {contactEmail}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

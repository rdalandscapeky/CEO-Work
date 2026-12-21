import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage, LegalSection } from "@/components/layout/legal-page";
import { PRICING_CONFIRMED } from "@/lib/pricing";
import { siteConfig } from "@/lib/site-config";
import { OFFER_PROMO_TEXTS } from "@/lib/sms-consent";

export const metadata: Metadata = {
  title: `Terms and Conditions | ${siteConfig.name}`,
  description: `Website and text message terms for ${siteConfig.legalName}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions" updated="December 21, 2026">
      <LegalSection title="About these terms">
        <p>
          These terms apply to {siteConfig.domain} and to text messages from{" "}
          {siteConfig.legalName} (&ldquo;{siteConfig.name}&rdquo;). By using
          this site, you agree to them.
        </p>
      </LegalSection>

      <LegalSection title="Quotes and estimates">
        <p>
          {PRICING_CONFIRMED
            ? "Instant quotes are estimates based only on the photos and services you submit. They are not a final price or a binding offer."
            : "Sending a quote request does not commit you to anything."}{" "}
          We confirm the final price on-site before any work begins.
        </p>
      </LegalSection>

      <LegalSection id="text-messages" title="Text message terms">
        <ul>
          <li>
            <strong>Program:</strong> {siteConfig.name} text messages.
          </li>
          <li>
            <strong>What we send:</strong> quote follow-ups, appointment
            reminders, job status and invoice updates, and replies to your
            questions.
            {OFFER_PROMO_TEXTS &&
              " If you separately agree, we also send promotional messages such as seasonal offers."}
          </li>
          <li>
            <strong>How you sign up:</strong> by checking a text message box on
            our <Link href="/#quote">quote form</Link>. The boxes are optional
            and unchecked by default. Consent is not a condition of purchase.
          </li>
          <li>
            <strong>Frequency:</strong> message frequency varies.
          </li>
          <li>
            <strong>Cost:</strong> message and data rates may apply.
          </li>
          <li>
            <strong>Opt out:</strong> reply <strong>STOP</strong> to any
            message. You may get one message confirming it.
          </li>
          <li>
            <strong>Help:</strong> reply <strong>HELP</strong>, call{" "}
            <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>, or email{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </li>
          <li>Carriers are not liable for delayed or undelivered messages.</li>
        </ul>
        <p>
          Our <Link href="/privacy#text-messages">Privacy Policy</Link> explains
          how we handle your mobile number.
        </p>
      </LegalSection>

      <LegalSection title="Using this site">
        <p>
          Upload only photos you have the right to share, and don&rsquo;t misuse
          or interfere with the site. We may update or remove content at any
          time.
        </p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>
          We may update these terms by posting a new version here. Questions?
          Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or
          call <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

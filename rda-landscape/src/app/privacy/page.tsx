import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage, LegalSection } from "@/components/layout/legal-page";
import { PRICING_CONFIRMED } from "@/lib/pricing";
import { siteConfig } from "@/lib/site-config";
import { OFFER_PROMO_TEXTS } from "@/lib/sms-consent";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.name}`,
  description: `How ${siteConfig.legalName} collects, uses, and protects your information.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 21, 2026">
      <LegalSection title="Who we are">
        <p>
          {siteConfig.legalName} (&ldquo;{siteConfig.name},&rdquo;
          &ldquo;we,&rdquo; &ldquo;us&rdquo;) provides property services in{" "}
          {siteConfig.serviceArea}. This policy covers {siteConfig.domain} and
          the information you give us when you request a quote or book a job.
        </p>
      </LegalSection>

      <LegalSection title="What we collect">
        <ul>
          <li>Your name, phone number, and email address.</li>
          <li>The services you ask about and the photos you upload.</li>
          <li>
            Details needed to do the work, such as your property address,
            appointment times, and job notes.
          </li>
          <li>
            Your text message choices, including the date, time, and wording
            you agreed to.
          </li>
          <li>
            Basic technical information, such as your IP address, used to run
            the site and prevent abuse.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="How we use it">
        <ul>
          <li>To prepare quotes, schedule work, and complete jobs.</li>
          <li>To answer your questions and send updates about your service.</li>
          <li>To send invoices and keep business records.</li>
          {OFFER_PROMO_TEXTS && (
            <li>To send offers by text, only if you separately agreed to them.</li>
          )}
        </ul>
        {PRICING_CONFIRMED && (
          <p>
            Our instant quote tool uses an AI service to estimate measurements
            from the photos you upload. Please don&rsquo;t include people or
            private documents in your photos.
          </p>
        )}
      </LegalSection>

      <LegalSection id="text-messages" title="Text messages">
        <p>
          We text you only if you agree to it. Message frequency varies. Message
          and data rates may apply. Reply <strong>STOP</strong> to opt out at
          any time, or <strong>HELP</strong> for help.
        </p>
        <p>
          <strong>
            We do not sell or share your mobile number, text message opt-in, or
            consent with third parties or affiliates for their marketing or
            promotional purposes.
          </strong>{" "}
          We share them only with the providers that deliver our messages, and
          only for that purpose.
        </p>
        <p>
          See our <Link href="/terms#text-messages">text message terms</Link>.
        </p>
      </LegalSection>

      <LegalSection title="Who we share information with">
        <p>
          We do not sell your personal information. We share it only with
          service providers that help us run the business, such as website
          hosting, form storage, website analytics, AI photo analysis, customer records, and text
          message delivery, or when the law requires it.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <p>
          We keep your information as long as we need it to serve you, keep
          business and consent records, and meet legal requirements.
        </p>
      </LegalSection>

      <LegalSection title="Your choices">
        <p>
          You can ask to see, correct, or delete the information we have about
          you. Email{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or call{" "}
          <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>. We may need to
          keep some records, such as invoices and opt-out requests.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>
          This site is not directed to children under 13, and we do not
          knowingly collect their information.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          If we change this policy, we will post the new version here and update
          the date at the top.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

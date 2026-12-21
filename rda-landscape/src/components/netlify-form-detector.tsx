/**
 * Netlify Forms only detects forms present in the static HTML at build
 * time — it can't see the real, client-rendered form in quote-tool.tsx.
 * This hidden replica exists purely so Netlify's build bot registers the
 * form name and field list; the real submission happens via a matching
 * fetch() POST from quote-tool.tsx. Server component (no "use client") so
 * it's part of the static HTML output, not injected after hydration.
 */
export function NetlifyFormDetector() {
  return (
    <form
      name="quote-request"
      data-netlify="true"
      netlify-honeypot="bot-field"
      hidden
    >
      <input type="text" name="bot-field" />
      <input type="text" name="name" />
      <input type="email" name="email" />
      <input type="tel" name="phone" />
      <input type="text" name="services" />
      <input type="text" name="details" />
      <input type="text" name="estimate" />
      <input type="text" name="ai_notes" />
      <input type="text" name="sms_service_consent" />
      <input type="text" name="sms_promo_consent" />
      <input type="text" name="sms_consent_text" />
      <input type="text" name="sms_consent_at" />
      <input type="text" name="photo_count" />
      <input type="file" name="photo_1" />
      <input type="file" name="photo_2" />
      <input type="file" name="photo_3" />
      <input type="file" name="photo_4" />
      <input type="file" name="photo_5" />
      <input type="file" name="photo_6" />
    </form>
  );
}

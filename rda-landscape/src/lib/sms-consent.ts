import { siteConfig } from "@/lib/site-config";

/**
 * Text-message opt-in wording. The exact text shown is saved with every
 * submission as proof of consent, so edit it here only — never in the form.
 *
 * Set OFFER_PROMO_TEXTS to false if the Twilio campaign does not cover
 * marketing. That removes the promo checkbox and the promo wording from the
 * privacy policy and terms.
 */
export const OFFER_PROMO_TEXTS = true;

const DISCLOSURE =
  "Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase.";

export const SERVICE_CONSENT_TEXT = `I agree to receive text messages from ${siteConfig.name} about my quote, appointments, and service updates at the phone number provided. ${DISCLOSURE}`;

export const PROMO_CONSENT_TEXT = `I agree to receive promotional text messages from ${siteConfig.name}, such as seasonal offers, at the phone number provided. ${DISCLOSURE}`;

import { siteConfig } from "@/lib/site-config";

export const faqs = [
  {
    question: "What areas do you serve?",
    answer: `We serve ${siteConfig.serviceArea}. If you're just outside that area, reach out — we may still be able to help.`,
  },
  {
    question: "How do I get a quote?",
    answer: `Send the quote form on this page, or call or text us at ${siteConfig.phone}.`,
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Yes. RDA Landscape is a licensed LLC and we carry liability insurance, so you're covered on every job we do.",
  },
  {
    question: "Do you require a contract for lawn maintenance or snow removal?",
    answer:
      "No — we don't require a contract for anything. Book what you need, when you need it.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept cash, check, and online payment.",
  },
  {
    question: "Do you offer free estimates?",
    answer: "Yes, we offer free estimates.",
  },
];

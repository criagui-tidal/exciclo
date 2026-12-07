// Shared across every English page: site identity, navigation, contact, footer.
// Mirrors src/content/es/common.ts and is type-checked against it.

export const common = {
  site: {
    name: "Exciclo",
    tagline: "Every cycle, an outcome",
    ogAlt:
      "Exciclo · Technology & AI Assessment, modernization and AI agents in production.",
    location: "Medellín, Colombia · Projects across Latin America",
  },

  nav: {
    links: [
      { key: "solve" as const, label: "Services" },
      { key: "cases" as const, label: "Cases" },
      { key: "enterprise" as const, label: "For Enterprise" },
      { key: "about" as const, label: "About" },
    ],
    cycleLabel: "How we work",
    cta: "Request a conversation",
    switchTo: "Español",
    switchLabel: "Ver el sitio en español",
  },

  form: {
    title: "Tell us about the problem",
    fields: {
      firstname: "First name",
      lastname: "Last name",
      email: "Work email",
      company: "Company",
      jobtitle: "Job title",
      message: "What would you like to solve?",
    },
    messagePlaceholder:
      "For example: we want to know where to apply AI in operations, or to renew a platform that is holding us back.",
    consent:
      "I agree that Exciclo may process my data to respond to this request.",
    submit: "Send request",
    sending: "Sending…",
    successTitle: "Thank you. We've received your request.",
    successBody:
      "We'll get back to you within one business day to schedule the conversation.",
    error:
      "We couldn't send the form. Please try again or reach us on WhatsApp or by email.",
    required: "Required",
  },

  contact: {
    whatsapp: "Message on WhatsApp",
    email: "Send an email",
    or: "Or, if you prefer, reach us directly:",
  },

  footer: {
    navLabel: "The site",
    moreLabel: "More",
    contactLabel: "Contact",
    moreLinks: [
      { key: "assessment" as const, label: "Technology & AI Assessment" },
      { key: "modernization" as const, label: "Modernization & Integration" },
      { key: "aiValue" as const, label: "AI & Agentic Solutions" },
      { key: "colombia" as const, label: "Colombia" },
    ],
  },
};

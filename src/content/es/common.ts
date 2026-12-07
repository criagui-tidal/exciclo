// Textos compartidos por todas las páginas en español: identidad del sitio,
// navegación, contacto y footer. El inglés se tipa contra este objeto.

export const common = {
  site: {
    name: "Exciclo",
    tagline: "Cada ciclo, un éxito",
    ogAlt:
      "Exciclo · Technology & AI Assessment, modernización y agentes de IA en producción.",
    location: "Medellín, Colombia · Proyectos en toda Latinoamérica",
  },

  nav: {
    // Las claves son rutas de `@/lib/i18n`; el menú visible se queda en cuatro
    // entradas a propósito, el resto del sitio se alcanza desde el footer.
    links: [
      { key: "solve" as const, label: "Servicios" },
      { key: "cases" as const, label: "Casos" },
      { key: "enterprise" as const, label: "Para empresas" },
      { key: "about" as const, label: "Sobre Exciclo" },
    ],
    cycleLabel: "Cómo trabajamos",
    cta: "Solicitar conversación",
    switchTo: "English",
    switchLabel: "Ver el sitio en inglés",
  },

  contact: {
    whatsapp: "Escribir por WhatsApp",
    email: "Enviar un correo",
    or: "O si lo prefiere, directamente:",
  },

  // Formulario de contacto (HubSpot). Los `name` de cada campo son las
  // propiedades estándar de contacto de HubSpot y no se traducen.
  form: {
    title: "Cuéntenos el problema",
    fields: {
      firstname: "Nombre",
      lastname: "Apellido",
      email: "Correo corporativo",
      company: "Empresa",
      jobtitle: "Cargo",
      message: "¿Qué le gustaría resolver?",
    },
    messagePlaceholder:
      "Por ejemplo: queremos saber dónde aplicar IA en la operación, o renovar una plataforma que nos frena.",
    consent:
      "Acepto que Exciclo trate mis datos para responder a esta solicitud, conforme a la Ley 1581 de 2012.",
    submit: "Enviar solicitud",
    sending: "Enviando…",
    successTitle: "Gracias. Hemos recibido su solicitud.",
    successBody:
      "Le responderemos en menos de un día hábil para agendar la conversación.",
    error:
      "No pudimos enviar el formulario. Inténtelo de nuevo o escríbanos por WhatsApp o correo.",
    required: "Obligatorio",
  },

  footer: {
    navLabel: "El sitio",
    moreLabel: "Más",
    contactLabel: "Contacto",
    // Páginas que no caben en el menú del header pero sí deben ser rastreables.
    moreLinks: [
      { key: "assessment" as const, label: "Technology & AI Assessment" },
      { key: "modernization" as const, label: "Modernization & Integration" },
      { key: "aiValue" as const, label: "AI & Agentic Solutions" },
      { key: "colombia" as const, label: "Colombia" },
    ],
  },
};

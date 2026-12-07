// Las páginas interiores en español. Cada clave corresponde a una ruta de
// `@/lib/i18n`; el `meta` de cada una alimenta el <head> de su page.tsx.

export const pages = {
  // ───────────────────────────────────────────────────────── Qué resolvemos
  solve: {
    meta: {
      title: "Servicios · Assessment, modernización e IA con agentes",
      description:
        "Tres líneas de servicio: Technology & AI Assessment (diagnóstico, arquitectura y roadmap), Modernization & Integration (integraciones, cloud, datos y automatización) y AI & Agentic Solutions (agentes, RAG, guardrails y despliegue).",
    },
    hero: {
      eyebrow: "Servicios",
      titleLead: "Tres líneas de servicio.",
      titleAccent: "Un mismo criterio de arquitectura.",
      paragraphs: [
        "Diagnosticar, modernizar y poner la IA a trabajar. Puede empezar por cualquiera de las tres, pero todas parten de lo mismo: entender el problema del negocio antes de elegir la tecnología.",
      ],
      ctaPrimary: "Solicitar una conversación",
      ctaSecondary: "Cómo trabajamos",
    },
    pillars: {
      outcomeLabel: "Resultado",
      signalsLabel: "Señales de que lo necesita",
      linkLabel: "Ver el servicio",
      items: [
        {
          index: "01",
          color: "#1AA0AB",
          title: "Technology & AI Assessment",
          subtitle: "Diagnóstico, oportunidades, arquitectura y roadmap",
          body: "Evaluamos su tecnología, sus procesos y sus datos para saber dónde se pierde valor, qué conviene modernizar y dónde la IA puede producir un resultado medible.",
          outcome:
            "Un mapa de valor, una arquitectura objetivo y un roadmap priorizado para decidir con datos.",
          routeKey: "assessment" as const,
          signals: [
            "Hay que decidir inversiones tecnológicas sin una visión completa",
            "Proveedores y licencias que nadie ha revisado en años",
            "La dirección pide una estrategia de IA y no hay por dónde empezar",
          ],
        },
        {
          index: "02",
          color: "#58BD8C",
          title: "Modernization & Integration",
          subtitle: "Modernización, integraciones, cloud, datos y automatización",
          body: "Modernizamos plataformas e integraciones, movemos a cloud lo que tiene sentido mover, ordenamos los datos y automatizamos el trabajo que hoy pasa de mano en mano.",
          outcome:
            "Una tecnología más simple, más barata de operar y preparada para crecer y para la IA.",
          routeKey: "modernization" as const,
          signals: [
            "Integraciones que solo entiende una persona",
            "Cambios simples que tardan semanas en salir",
            "Información que alguien consolida a mano cada semana",
          ],
        },
        {
          index: "03",
          color: "#FBBD0C",
          title: "AI & Agentic Solutions",
          subtitle: "Procesos, agentes, RAG, integraciones, guardrails y despliegue",
          body: "Identificamos los procesos donde un agente aporta valor, lo diseñamos, lo conectamos a sus sistemas y a su conocimiento interno, y lo desplegamos con reglas y supervisión humana.",
          outcome:
            "Agentes de IA trabajando en producción, con métricas claras. No pilotos aislados.",
          routeKey: "aiValue" as const,
          signals: [
            "Pilotos de IA que no llegaron a producción",
            "Equipos que responden las mismas preguntas todos los días",
            "Nadie sabe decir cuánto valor ha generado la IA hasta hoy",
          ],
        },
      ],
    },
    catalog: {
      eyebrow: "Concretamente",
      title: "Qué cabe en un ciclo de 4 semanas.",
      lead: "Las líneas de servicio explican el nivel al que trabajamos. Esta es la lista concreta de problemas que más vemos, y con qué los resolvemos. Si el suyo se parece a alguno, ya lo hemos resuelto antes.",
      problemLabel: "El problema",
      solutionLabel: "En un ciclo",
      featuredEyebrow: "Donde nuestra experiencia marca la diferencia",
      closingTitle: "¿Su problema no está en la lista?",
      closingBody:
        "Casi siempre se parece a alguno. Y si no, para eso existe el Assessment: diagnosticamos su tecnología y le decimos con datos qué se puede resolver, antes de construir nada.",
    },
  },

  // ────────────────────────────────────── Evaluación de valor de tecnología
  assessment: {
    media: {
      alt: "Racks de servidores y cableado de red en una sala técnica",
      caption:
        "Arquitectura, integraciones, proveedores y coste: lo que se acumula cuando nadie lo revisa entero.",
    },
    meta: {
      title: "Technology & AI Assessment · Diagnóstico, arquitectura y roadmap",
      description:
        "Diagnóstico ejecutivo de tecnología e IA: dónde invertir, qué modernizar y dónde aplicar IA y agentes. Incluye un mapa de valor, una arquitectura objetivo y un roadmap priorizado a 12-24 meses.",
    },
    hero: {
      eyebrow: "Technology & AI Assessment",
      titleLead: "¿Cuánto valor está generando su tecnología,",
      titleAccent: "y dónde puede generarlo la IA?",
      paragraphs: [
        "Un diagnóstico para empresas que necesitan decidir dónde invertir, qué modernizar y dónde aplicar IA antes de seguir sumando herramientas a su stack.",
        "Termina con una arquitectura objetivo y un roadmap priorizado, no con una lista de buenas intenciones.",
      ],
      note: "Para CEO, CIO, CTO, CFO y COO",
      ctaPrimary: "Solicitar un Assessment",
      ctaSecondary: "Hablar antes con Exciclo",
    },
    dimensions: {
      eyebrow: "Qué analizamos",
      title: "Cuatro dimensiones. Una sola lectura del negocio.",
      items: [
        {
          title: "Tecnología",
          items: [
            "Arquitectura",
            "Aplicaciones",
            "Integraciones",
            "Cloud",
            "Proveedores",
          ],
          color: "#1AA0AB",
        },
        {
          title: "Operaciones",
          items: [
            "Procesos",
            "Productividad",
            "Puntos de fricción",
            "Automatización",
          ],
          color: "#58BD8C",
        },
        {
          title: "Economía",
          items: [
            "Costes",
            "Licencias",
            "Capacidad",
            "Inversión",
            "Run vs. change",
          ],
          color: "#FBBD0C",
        },
        {
          title: "IA",
          items: ["Datos", "Casos de uso", "Preparación", "Agentes", "Gobierno"],
          color: "#102A50",
        },
      ],
    },
    deliverable: {
      eyebrow: "Qué recibe",
      title: "Technology & AI Value Map",
      lead: "Un mapa ejecutivo que muestra:",
      items: [
        "dónde existe complejidad",
        "dónde se está perdiendo valor",
        "qué debería optimizarse",
        "qué debería modernizarse",
        "dónde tiene sentido aplicar IA y agentes",
        "cuál es la arquitectura objetivo",
        "qué iniciativas deberían venir primero",
      ],
      closing:
        "Y un roadmap priorizado para los próximos 12-24 meses, con la decisión de inversión que corresponde a cada iniciativa.",
    },
    next: {
      title: "El Assessment no termina en un informe.",
      body: "Cada iniciativa del roadmap que merece resolverse entra directamente en un ciclo de Modernization o de AI & Agentic Solutions, y sale funcionando.",
      cta: "Cómo trabajamos",
    },
  },

  // ───────────────────────────────────────────────────────────── IA y valor
  aiValue: {
    meta: {
      title: "AI & Agentic Solutions · Agentes de IA en producción",
      description:
        "Identificamos los procesos donde la IA aporta valor y diseñamos, integramos y desplegamos agentes con RAG sobre su conocimiento interno, conexión a sus sistemas, guardrails y supervisión humana.",
    },
    hero: {
      eyebrow: "AI & Agentic Solutions",
      titleLead: "La pregunta no es qué puede hacer la IA.",
      titleAccent: "Es qué trabajo puede hacer un agente en su empresa.",
      paragraphs: [
        "La IA está pasando de los experimentos a formar parte de las operaciones. Pero un piloto que funciona en una demo no es un agente que funciona en producción.",
        "Exciclo identifica los procesos adecuados, diseña los agentes, los conecta a sus sistemas y a sus datos, y los despliega con reglas claras sobre qué pueden hacer y qué no.",
      ],
      ctaPrimary: "Evaluar un proceso",
      ctaSecondary: "Ver el Assessment",
    },
    columns: {
      eyebrow: "Cómo llevamos la IA a producción",
      title: "Identificar. Construir. Operar.",
      items: [
        {
          title: "Identificamos",
          color: "#1AA0AB",
          items: [
            "Procesos candidatos",
            "Datos y conocimiento disponibles",
            "Casos de uso de agentes",
            "Nivel de autonomía adecuado",
            "Riesgos y dependencias",
            "Métricas de éxito",
          ],
        },
        {
          title: "Construimos",
          color: "#58BD8C",
          items: [
            "Agentes de IA",
            "RAG sobre sus documentos",
            "Integraciones con sus sistemas (APIs, MCP)",
            "Guardrails y supervisión humana",
            "Evaluación de calidad",
            "Despliegue en su cloud",
          ],
        },
        {
          title: "Operamos y medimos",
          color: "#FBBD0C",
          items: [
            "Tiempo ahorrado",
            "Coste por tarea",
            "Capacidad",
            "Calidad de las respuestas",
            "Trazabilidad",
            "Ingresos",
          ],
        },
      ],
    },
    statement: {
      lead: "No hacemos IA por hacer IA.",
      emphasis: "La ponemos a trabajar donde resuelve un problema que importa.",
    },
  },

  // ─────────────────────────────────────────────────── Modernización
  modernization: {
    meta: {
      title: "Modernization & Integration · Modernización, cloud y datos",
      description:
        "Modernizamos plataformas e integraciones, migramos a cloud lo que tiene sentido, ordenamos los datos y automatizamos procesos, sin detener la operación. Arquitectura con experiencia enterprise.",
    },
    hero: {
      eyebrow: "Modernization & Integration",
      titleLead: "Una tecnología que acompaña al negocio,",
      titleAccent: "en lugar de frenarlo.",
      paragraphs: [
        "Sistemas legados, integraciones frágiles y datos dispersos hacen que cada cambio sea lento y caro, y que la IA no tenga sobre qué trabajar.",
        "Exciclo moderniza por partes, con una arquitectura objetivo clara y sin detener la operación: cada ciclo deja una pieza funcionando.",
      ],
      ctaPrimary: "Hablar de su plataforma",
      ctaSecondary: "Ver el Assessment",
    },
    columns: {
      eyebrow: "Qué modernizamos",
      title: "Plataformas. Integraciones. Datos.",
      items: [
        {
          title: "Plataformas y cloud",
          color: "#1AA0AB",
          items: [
            "Arquitectura objetivo",
            "Comercio digital composable",
            "Migración a cloud",
            "Reducción de costes de operación",
            "Desacople de sistemas legados",
          ],
        },
        {
          title: "Integraciones",
          color: "#58BD8C",
          items: [
            "ERP, CRM y ecommerce conectados",
            "APIs y eventos",
            "SAP y sistemas propios",
            "Precios, inventario y pedidos",
            "Monitoreo de integraciones",
          ],
        },
        {
          title: "Datos y automatización",
          color: "#FBBD0C",
          items: [
            "Datos ordenados y accesibles",
            "Tableros automáticos",
            "Flujos entre sistemas",
            "Eliminación de digitación manual",
            "Base preparada para la IA",
          ],
        },
      ],
    },
    statement: {
      lead: "Modernizar no es cambiarlo todo.",
      emphasis: "Es cambiar primero lo que más frena al negocio.",
    },
  },

  // ─────────────────────────────────────────────────────────── Para empresas
  enterprise: {
    media: {
      alt: "Fachada acristalada de un edificio corporativo al atardecer",
      caption:
        "Experiencia enterprise, sin la maquinaria de una gran consultora.",
    },
    meta: {
      title: "Para empresas · Tecnología e IA a nivel ejecutivo",
      description:
        "La experiencia que espera de una gran consultora, con la velocidad que una gran consultora no siempre puede ofrecer. Exciclo trabaja directamente con CEO, CFO, COO, CIO y CTO sobre problemas concretos.",
    },
    hero: {
      eyebrow: "Para empresas",
      titleLead: "La experiencia que espera de una gran consultora.",
      titleAccent:
        "La velocidad que una gran consultora no siempre puede ofrecer.",
      paragraphs: [
        "Exciclo trabaja directamente con líderes empresariales en tres frentes: diagnosticar su tecnología, modernizarla y llevar la IA a producción. Sin capas intermedias y sin equipos que cambian en el camino.",
      ],
      ctaPrimary: "Hablar con Exciclo",
      ctaSecondary: "Ver el Assessment",
    },
    roles: {
      eyebrow: "Según dónde esté el problema",
      title: "Una conversación distinta para cada silla.",
      items: [
        {
          role: "Para CEOs",
          body: "Convierta complejidad tecnológica y operacional en capacidad de crecimiento.",
          color: "#1AA0AB",
        },
        {
          role: "Para CFOs",
          body: "Entienda dónde se está consumiendo presupuesto tecnológico y dónde existe oportunidad de optimización.",
          color: "#58BD8C",
        },
        {
          role: "Para COOs",
          body: "Rediseñe operaciones para aumentar capacidad sin aumentar proporcionalmente la estructura.",
          color: "#FBBD0C",
        },
        {
          role: "Para CIOs",
          body: "Simplifique el landscape tecnológico y conecte inversión tecnológica con resultados empresariales.",
          color: "#102A50",
        },
        {
          role: "Para CTOs",
          body: "Modernice arquitectura, integración y plataformas sin perder de vista el negocio.",
          color: "#1AA0AB",
        },
        {
          role: "Para líderes de IA",
          body: "Convierta experimentos de IA en agentes que trabajan en producción, con métricas y guardrails.",
          color: "#58BD8C",
        },
      ],
    },
    closing: {
      title: "Una conversación. Un problema concreto. Un primer ciclo.",
      body: "No necesita tener resuelto el diagnóstico antes de llamarnos. Necesita saber qué le está costando más de lo que debería.",
      cta: "Hablar con Exciclo",
    },
  },

  // ─────────────────────────────────────────────────────────────────── Casos
  cases: {
    media: {
      alt: "Pasillo de un almacén con estanterías industriales llenas de mercancía",
      caption:
        "Operaciones de gran escala: miles de referencias, miles de puntos de venta, sin parar.",
    },
    meta: {
      title: "Casos · Proyectos de Exciclo y trayectoria del fundador",
      description:
        "Prototipos y pruebas de concepto de IA de Exciclo, y veinte años de proyectos del fundador para Comex — PPG, Luxottica, Kering, Unit4 e iVcardo: arquitectura, comercio digital, agentes de IA y equipos de ingeniería.",
    },
    hero: {
      eyebrow: "Casos",
      titleLead: "Tecnología entregada",
      titleAccent: "a escala empresarial.",
      paragraphs: [
        "Separamos dos cosas que conviene no mezclar: lo que Exciclo ha construido desde 2025 y los proyectos que su fundador lideró antes, como empleado o consultor de otras empresas. Cada caso indica la organización, las fechas y el rol que se tuvo.",
        "La escala importa: lo que se aprende sosteniendo una operación grande es exactamente lo que evita errores caros en una mediana.",
      ],
      ctaPrimary: "Solicitar una conversación",
    },
    readMore: "Ver el caso",
    scaleLabel: "La escala",
    roleLabel: "Rol",
    kindLabels: {
      exciclo: "Proyecto de Exciclo",
      prior: "Trayectoria del fundador",
    },
    groups: {
      exciclo: {
        title: "Proyectos de Exciclo",
        lead: "Prototipos, pruebas de concepto y producto propio desarrollados por Exciclo desde 2025. Indicamos el estado real de cada uno.",
      },
      prior: {
        title: "Trayectoria del fundador",
        lead: "Proyectos liderados por Cristian Aguirre Montes antes de Exciclo, dentro de otras organizaciones. No son contratos de Exciclo; son la experiencia que Exciclo aplica hoy.",
      },
    },
    items: [
      // ── Proyectos de Exciclo
      {
        slug: "agentsforce" as const,
        kind: "exciclo" as const,
        status: "Prueba de concepto con cliente",
        client: "AgentsForce · producto propio",
        org: "Exciclo",
        period: "2025 – hoy",
        role: "Arquitectura y desarrollo",
        title: "Agentes de IA operados por el negocio, en su propia infraestructura.",
        summary:
          "Una consola para que los equipos de negocio pongan a trabajar agentes de IA sin depender de una plataforma de terceros: los datos y la ejecución se quedan en la infraestructura del cliente. La prueba de concepto está en marcha con un cliente real, atendiendo por WhatsApp Business.",
        scale: [
          { value: "1", label: "cliente real en piloto" },
          { value: "WhatsApp", label: "canal de atención" },
          { value: "Propia", label: "infraestructura del cliente" },
        ],
        tech: ["Claude API", "MCP", "Python", "FastAPI", "Supabase", "Twilio"],
        hasPage: false,
      },
      {
        slug: "asistente-rag" as const,
        kind: "exciclo" as const,
        status: "Prototipo",
        client: "Asistente sobre contenido corporativo",
        org: "Exciclo",
        period: "2025 – hoy",
        role: "Arquitectura y desarrollo",
        title: "Respuestas con fuente sobre los documentos de la empresa.",
        summary:
          "Un asistente que lee el contenido de SharePoint y responde citando el documento del que sale cada respuesta. Cubre todo el recorrido: ingesta, embeddings, recuperación vectorial y respuesta con referencias que el usuario puede verificar.",
        scale: [
          { value: "SharePoint", label: "fuente de contenido" },
          { value: "RAG", label: "arquitectura" },
          { value: "Citadas", label: "respuestas con su fuente" },
        ],
        tech: ["Claude API", "Embeddings", "Recuperación vectorial", "Python"],
        hasPage: false,
      },
      {
        slug: "promociones" as const,
        kind: "exciclo" as const,
        status: "Prueba de concepto",
        client: "Cliente de comercio digital",
        org: "Exciclo",
        period: "2025",
        role: "Arquitecto de solución",
        title: "Promociones aplicadas en tiempo real, sin paso manual.",
        summary:
          "Una tienda headless en Shopify que evalúa el carrito y el contexto del cliente contra un motor de reglas externo (Talon.One) y aplica la promoción que corresponde en el momento, vía API.",
        scale: [
          { value: "Tiempo real", label: "evaluación de reglas" },
          { value: "Headless", label: "tienda" },
          { value: "0", label: "pasos manuales" },
        ],
        tech: ["Shopify", "Talon.One", "Next.js", "APIs"],
        hasPage: false,
      },
      {
        slug: "agentos" as const,
        kind: "exciclo" as const,
        status: "En diseño · código abierto",
        client: "AgentOS · producto propio",
        org: "Exciclo",
        period: "2025 – hoy",
        role: "Arquitectura",
        title: "Una plataforma abierta para orquestar agentes en la empresa.",
        summary:
          "Plataforma de orquestación de agentes de código abierto, organizada por capacidades. Cada decisión de arquitectura está documentada y justificada antes de construirla.",
        scale: [
          { value: "14", label: "decisiones de arquitectura (ADR)" },
          { value: "Abierto", label: "código" },
        ],
        tech: ["Python", "FastAPI", "Multiagente", "MCP"],
        hasPage: false,
      },

      // ── Trayectoria del fundador
      {
        slug: "comex" as const,
        kind: "prior" as const,
        client: "Comex — PPG",
        org: "Valtech",
        period: "2023 – 2026",
        role: "Arquitecto de soluciones",
        title: "Modernizar el comercio a escala empresarial.",
        summary:
          "La primera plataforma MACH construida al 100 % en Latinoamérica. Tras el discovery con el negocio, la recomendación fue commercetools y precios por eventos en lugar de procesos por lotes. MVP en seis meses y Team of the Year global de Valtech en 2025.",
        scale: [
          { value: "8M+", label: "precios gestionados" },
          { value: "6.500", label: "tiendas" },
          { value: "6 meses", label: "hasta el MVP" },
          { value: "2025", label: "Team of the Year, Valtech" },
        ],
        tech: ["commercetools", "AWS", "Event-driven", "GraphQL", "MACH"],
        hasPage: true,
      },
      {
        slug: "agente-despliegues" as const,
        kind: "prior" as const,
        client: "Cliente enterprise global",
        org: "Valtech",
        period: "2023 – 2026",
        role: "Diseño y puesta en producción",
        title: "Un agente de IA que prepara cada paso a producción.",
        summary:
          "Un agente en AWS Bedrock que apoya los despliegues a producción: revisa la versión, gestiona la promoción entre entornos y redacta el resumen de go/no-go. Ninguna acción en producción ocurre sin aprobación humana.",
        scale: [
          { value: "Bedrock", label: "en producción" },
          { value: "Go/no-go", label: "resumen por versión" },
          { value: "Humana", label: "aprobación antes de cada release" },
        ],
        tech: ["AWS Bedrock", "Serverless", "CI/CD", "Human-in-the-loop"],
        hasPage: false,
      },
      {
        slug: "adopcion-ia" as const,
        kind: "prior" as const,
        client: "Cliente enterprise global",
        org: "Valtech",
        period: "2023 – 2026",
        role: "Creador y líder del programa",
        title: "De la curiosidad a la adopción de IA en los equipos.",
        summary:
          "El primer AI Day de Valtech en un gran cliente global, seguido de mentoría a ingenieros y arquitectos sobre IA generativa y agentes de código, y de pautas para usarla con seguridad: manejo de datos, revisión del código generado y flujos de aprobación.",
        scale: [
          { value: "1.º", label: "AI Day de Valtech en el cliente" },
          { value: "5", label: "países con mentoría" },
          { value: "Pautas", label: "de uso seguro de IA" },
        ],
        tech: ["IA generativa", "Agentes de código", "Gobierno de IA", "Mentoría"],
        hasPage: false,
      },
      {
        slug: "ivcardo" as const,
        kind: "prior" as const,
        client: "iVcardo · movilidad",
        org: "iVcardo",
        period: "2022 – 2023",
        role: "Engineering Manager y líder técnico",
        title: "De plataforma frágil a producto adquirido en un año.",
        summary:
          "Una plataforma de movilidad fragmentada y poco fiable pasó a estar lista para una adquisición, que se cerró con éxito. Reorganización de un equipo heredado de 30 ingenieros, nuevos procesos ágiles y estándares de arquitectura, con planificación, estimación y presupuesto a cargo.",
        scale: [
          { value: "1 año", label: "hasta estar lista para venta" },
          { value: "30", label: "ingenieros" },
          { value: "20M", label: "viajes al mes" },
          { value: "5", label: "continentes" },
        ],
        tech: ["C#", ".NET", "Azure", "Microservicios", "Integración GDS"],
        hasPage: false,
      },
      {
        slug: "unit4" as const,
        kind: "prior" as const,
        client: "Unit4 · software empresarial",
        org: "Unit4",
        period: "2020 – 2022",
        role: "Arquitecto sénior y líder de equipo",
        title: "Una comunidad global de clientes sobre Azure.",
        summary:
          "Responsable de la plataforma de comunidad global de la compañía y de su arquitectura cloud-native en Azure. Integración con Salesforce y ServiceNow que redujo el coste operativo del servicio al cliente. Ciclo completo: arquitectura, desarrollo, DevOps y Scrum.",
        scale: [
          { value: "20.000+", label: "usuarios" },
          { value: "Azure", label: "arquitectura cloud-native" },
          { value: "2", label: "integraciones clave (Salesforce, ServiceNow)" },
        ],
        tech: ["AKS", "API Management", "Service Bus", "Salesforce", "ServiceNow"],
        hasPage: false,
      },
      {
        slug: "centros-entrega" as const,
        kind: "prior" as const,
        client: "Ray-Ban, Versace, Persol, Sunglass Hut, Kering",
        org: "Neticon",
        period: "2015 – 2020",
        role: "Head of Digital & Technology Centre",
        title: "Dos centros tecnológicos al servicio de marcas globales.",
        summary:
          "Cofundación y dirección de dos centros de entrega, en Málaga y en Mauricio, que daban servicio continuo a marcas de moda y óptica de alcance mundial con equipos distribuidos.",
        scale: [
          { value: "2", label: "centros de entrega" },
          { value: "12", label: "ingenieros en España" },
          { value: "10", label: "ingenieros en Mauricio" },
          { value: "5", label: "marcas globales" },
        ],
        tech: [".NET Core", "AWS", "Magento", "Pimcore", "Vue Storefront"],
        hasPage: false,
      },
      {
        slug: "kering" as const,
        kind: "prior" as const,
        client: "Kering",
        org: "Neticon",
        period: "2015 – 2020",
        role: "Arquitecto",
        title: "Los datos de producto de un grupo de lujo, en un solo flujo.",
        summary:
          "Arquitectura de la capa de integración de datos de producto de Kering en AWS: servicios .NET Core que alimentan el comercio en Magento con la información de catálogo de las marcas.",
        scale: [
          { value: "AWS", label: "plataforma" },
          { value: "Magento", label: "comercio" },
        ],
        tech: [".NET Core", "AWS", "Magento", "Integración"],
        hasPage: false,
      },
      {
        slug: "mailicon" as const,
        kind: "prior" as const,
        client: "Mailicon",
        org: "Neticon",
        period: "2015 – 2020",
        role: "Diseño y arquitectura",
        title: "Comunicación omnicanal personalizada, a escala y con RGPD.",
        summary:
          "Plataforma de engagement omnicanal que envía más de cien millones de correos personalizados al año, cumpliendo el RGPD. Twilio la publicó como caso de estudio.",
        scale: [
          { value: "100M+", label: "correos al año" },
          { value: "RGPD", label: "cumplimiento" },
          { value: "Twilio", label: "caso de estudio" },
        ],
        tech: ["SendGrid", "Twilio", ".NET", "AWS"],
        hasPage: false,
      },
      {
        slug: "rayban" as const,
        kind: "prior" as const,
        client: "Luxottica · Ray-Ban",
        org: "Neticon, consultor para Luxottica",
        period: "2011 – 2020",
        role: "Arquitecto técnico",
        title: "El producto personalizado, conectado con la fábrica.",
        summary:
          "Arquitectura y desarrollo del PIM a medida, integrado con los datos de fábrica en SAP, que sostiene la personalización de producto de Ray-Ban. Contribuyó a que el canal digital pasara a ser el principal canal de venta de la marca.",
        scale: [
          { value: "SAP", label: "datos de fábrica integrados" },
          { value: "PIM", label: "desarrollado a medida" },
          { value: "9 años", label: "de relación" },
        ],
        tech: ["C#", ".NET", "PIM", "SAP", "Configurador de producto"],
        hasPage: false,
      },
    ],
  },

  comex: {
    media: {
      alt: "Pasillo de un almacén con estanterías industriales llenas de mercancía",
      caption: "",
    },
    meta: {
      title: "Comex — PPG · De complejidad tecnológica a plataforma empresarial",
      description:
        "La primera plataforma MACH construida al 100 % en Latinoamérica: commercetools, precios por eventos, 8M+ precios y 6.500 tiendas, con MVP en seis meses. Experiencia del fundador de Exciclo como arquitecto de soluciones en Valtech.",
    },
    eyebrow: "Caso · Comex — PPG",
    title: "De complejidad tecnológica a plataforma empresarial.",
    sections: [
      {
        label: "El contexto",
        body: "Comex, la marca de pinturas de PPG en México, necesitaba evolucionar su comercio digital sin detener una operación de 6.500 tiendas, más de ocho millones de precios y unas 8.000 combinaciones de color. La transición no podía interrumpir la venta.",
      },
      {
        label: "El rol",
        body: "Arquitecto de soluciones del proyecto, dentro de Valtech (2023 – 2026). Lideré el discovery con los responsables de negocio, escribí el diseño de alto nivel, participé en la construcción del backend y revisé código.",
      },
      {
        label: "Las decisiones",
        body: "Recomendamos commercetools como núcleo de comercio y un modelo de precios por eventos en lugar de cargas por lotes, para que un cambio de precio llegue a las 6.500 tiendas sin esperar a la siguiente carga. El backend corre en AWS (Fargate y serverless) con GraphQL / Apollo como capa de APIs, siguiendo principios MACH: servicios desacoplados, APIs como contrato y despliegue independiente por dominio.",
      },
      {
        label: "El resultado",
        body: "La primera plataforma MACH construida al 100 % en Latinoamérica, con MVP en seis meses. El equipo recibió el reconocimiento Team of the Year global de Valtech en 2025.",
      },
    ],
    scaleLabel: "La escala",
    scale: [
      { value: "8M+", label: "precios gestionados" },
      { value: "6.500", label: "tiendas" },
      { value: "8.000", label: "combinaciones de color" },
      { value: "6 meses", label: "hasta el MVP" },
    ],
    techLabel: "Tecnología",
    tech: ["commercetools", "AWS Fargate", "Serverless", "Event-driven", "GraphQL · Apollo", "MACH"],
    closing: {
      title: "Su operación no necesita este tamaño para necesitar este criterio.",
      body: "Las decisiones que sostienen una plataforma de 6.500 tiendas son las mismas que evitan que una operación mediana se quede atascada dentro de tres años.",
      cta: "Solicitar una conversación",
    },
    backLabel: "Todos los casos",
    provenance:
      "Trayectoria del fundador · Valtech · 2023 – 2026 · Arquitecto de soluciones. Proyecto realizado antes de Exciclo; no es un contrato de Exciclo.",
  },

  // ──────────────────────────────────────────────────────────────── Colombia
  colombia: {
    media: {
      alt: "Vista de Medellín: edificios de El Poblado con las montañas del valle de Aburrá al fondo",
      caption:
        "Desde Medellín, trabajamos con empresas en Colombia y Latinoamérica.",
    },
    meta: {
      title: "Colombia · Tecnología empresarial para la próxima etapa",
      description:
        "Las empresas colombianas están acelerando la adopción de tecnología, automatización e IA. Exciclo ayuda a diagnosticar su tecnología, modernizar sus plataformas y poner agentes de IA a trabajar en producción.",
    },
    hero: {
      eyebrow: "Colombia",
      titleLead: "Tecnología empresarial para la",
      titleAccent: "próxima etapa de crecimiento de Colombia.",
      paragraphs: [
        "Las empresas colombianas están acelerando la adopción de tecnología, automatización e IA.",
        "El reto ya no es solamente digitalizar. Es conseguir que las inversiones realizadas generen más productividad, capacidad y crecimiento.",
      ],
      ctaPrimary: "Hablar con Exciclo",
      ctaSecondary: "Ver el Assessment",
    },
    help: {
      eyebrow: "En qué ayudamos",
      title: "Exciclo ayuda a las empresas colombianas a:",
      items: [
        { title: "Diagnosticar su tecnología y su IA", color: "#1AA0AB" },
        { title: "Priorizar inversiones con un roadmap", color: "#58BD8C" },
        { title: "Modernizar plataformas e integraciones", color: "#FBBD0C" },
        { title: "Poner agentes de IA en producción", color: "#102A50" },
      ],
    },
    closing: {
      title: "Desde Medellín, trabajamos con empresas en Colombia y Latinoamérica.",
      body: "La conversación empieza igual en cualquier ciudad: cuál es el problema, cuánto está costando y qué se puede resolver en cuatro semanas.",
      cta: "Hablar con Exciclo",
    },
  },

  // ─────────────────────────────────────────────────────────── Sobre Exciclo
  about: {
    founderTitle: "Fundador y arquitecto principal",
    meta: {
      title: "Sobre Exciclo · Experiencia construida a escala enterprise",
      description:
        "Cristian Aguirre Montes, arquitecto y líder de transformación tecnológica con más de 20 años trabajando con organizaciones y marcas globales. Exciclo lleva esa experiencia directamente a empresas de la región.",
    },
    hero: {
      eyebrow: "Sobre Exciclo",
      titleLead: "Experiencia construida",
      titleAccent: "a escala enterprise.",
      paragraphs: [
        "Soy Cristian Aguirre Montes, arquitecto y líder de transformación tecnológica con más de 20 años trabajando con organizaciones y marcas globales.",
        "He liderado equipos, arquitecturas y transformaciones en Europa, Latinoamérica y otros mercados, desde la creación de centros tecnológicos hasta plataformas digitales utilizadas por miles de tiendas.",
      ],
      ctaPrimary: "Solicitar una conversación",
      ctaSecondary: "Ver los casos",
    },
    imageAlt: "Cristian Aguirre Montes, fundador de Exciclo",
    story: {
      eyebrow: "La trayectoria",
      title: "De un centro tecnológico en Málaga a las empresas de la región.",
      paragraphs: [
        "Dirigí un centro tecnológico en Málaga al servicio de marcas como Ray-Ban y Versace. En Valtech lideré la primera plataforma MACH 100% latinoamericana, para Comex en México.",
        "Entre los proyectos en los que he trabajado se encuentran Ray-Ban, Versace, Persol, Sunglass Hut y Comex.",
        "Fundé Exciclo para que las empresas de la región accedan a ese mismo nivel de experiencia, sin esperar meses ni pagar tarifas de gran consultora. Sin capas innecesarias. Sin equipos intercambiables. Directamente con la experiencia que necesita el problema.",
      ],
    },
    statsLabel: "Construido a escala enterprise",
    stats: [
      { value: "20+", label: "años liderando tecnología" },
      { value: "5", label: "continentes con proyectos entregados" },
      { value: "6.500", label: "tiendas en una sola plataforma" },
      { value: "2025", label: "Team of the Year, Valtech Global Awards" },
    ],
  },
};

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
      ctaPrimary: "Agendar una conversación",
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
      title: "Casos · Tecnología entregada a escala empresarial",
      description:
        "Proyectos de arquitectura, comercio digital y transformación tecnológica entregados para marcas y organizaciones globales, con la complejidad comercial y operacional de un negocio grande.",
    },
    hero: {
      eyebrow: "Casos",
      titleLead: "Tecnología entregada",
      titleAccent: "a escala empresarial.",
      paragraphs: [
        "Estos son proyectos en los que he trabajado durante los últimos veinte años, en roles de arquitectura, liderazgo técnico y transformación. La escala importa: lo que se aprende sosteniendo una operación grande es exactamente lo que evita errores caros en una mediana.",
      ],
      ctaPrimary: "Agendar una conversación",
    },
    readMore: "Ver el caso",
    scaleLabel: "La escala",
    items: [
      {
        slug: "comex" as const,
        client: "Comex — PPG",
        title: "Modernizar el comercio a escala empresarial.",
        summary:
          "Una operación de gran escala necesitaba evolucionar su plataforma digital manteniendo la complejidad comercial y operacional del negocio.",
        scale: [
          { value: "8M+", label: "precios gestionados" },
          { value: "6.500", label: "tiendas" },
          { value: "MACH", label: "arquitectura" },
          { value: "México", label: "mercado" },
        ],
        tech: ["Arquitectura", "Commerce", "Cloud", "Integración", "Delivery"],
        hasPage: true,
      },
      {
        slug: "retail-global" as const,
        client: "Retail global de moda y óptica",
        title: "Un centro tecnológico al servicio de marcas globales.",
        summary:
          "Dirección de un centro tecnológico en Málaga que daba servicio a marcas de alcance mundial, con equipos distribuidos y operación continua.",
        scale: [
          { value: "5", label: "continentes" },
          { value: "20+", label: "años de trayectoria" },
          { value: "2025", label: "Team of the Year, Valtech" },
        ],
        tech: ["Ray-Ban", "Versace", "Persol", "Sunglass Hut", "Kering"],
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
        "Arquitectura, modelo de integración y plataforma tecnológica para soportar una operación de comercio de gran escala en México: 8M+ precios y 6.500 tiendas sobre arquitectura MACH.",
    },
    eyebrow: "Caso · Comex — PPG",
    title: "De complejidad tecnológica a plataforma empresarial.",
    sections: [
      {
        label: "El desafío",
        body: "Una operación de gran escala necesitaba evolucionar su plataforma digital manteniendo la complejidad comercial y operacional del negocio: miles de puntos de venta, estructuras de precio extensas y procesos que no podían detenerse durante la transición.",
      },
      {
        label: "La intervención",
        body: "Diseñamos la arquitectura, el modelo de integración y la plataforma tecnológica necesarios para soportar la operación a escala, sobre principios MACH: servicios desacoplados, APIs como contrato y despliegue independiente por dominio.",
      },
      {
        label: "El resultado",
        body: "Una plataforma preparada para soportar la evolución digital del negocio y nuevas capacidades comerciales, sin rehacer la operación existente para conseguirlo.",
      },
    ],
    scaleLabel: "La escala",
    scale: [
      { value: "8M+", label: "precios gestionados" },
      { value: "6.500", label: "tiendas" },
      { value: "MACH", label: "arquitectura" },
      { value: "México", label: "mercado" },
    ],
    techLabel: "Disciplinas",
    tech: ["Arquitectura", "Commerce", "Cloud", "Integración", "Delivery"],
    closing: {
      title: "Su operación no necesita este tamaño para necesitar este criterio.",
      body: "Las decisiones que sostienen una plataforma de 6.500 tiendas son las mismas que evitan que una operación mediana se quede atascada dentro de tres años.",
      cta: "Agendar una conversación",
    },
    backLabel: "Todos los casos",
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
      ctaPrimary: "Agendar una conversación",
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

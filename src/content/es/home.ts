// La home en español, en el orden en que se renderiza. Cada clave de primer
// nivel es una sección del HomeTemplate.

export const home = {
  meta: {
    title:
      "Exciclo | Technology & AI Assessment, modernización y agentes de IA",
    description:
      "Diagnosticamos su tecnología, modernizamos lo que frena al negocio y llevamos la IA y los agentes a producción. Arquitectura con criterio enterprise para empresas de Colombia y Latinoamérica. 20+ años de experiencia.",
  },

  hero: {
    eyebrow: "Assessment · Modernización · IA y agentes",
    titleLead: "Arquitectura y criterio enterprise para",
    titleAccent: "llevar su tecnología y su IA a producción.",
    paragraphs: [
      "Primero entendemos dónde está su tecnología y dónde puede crear valor la IA. Después modernizamos lo que frena al negocio y ponemos agentes a trabajar en procesos reales.",
      "Sin informes que se quedan en un cajón: cada etapa termina en una decisión clara o en algo funcionando.",
    ],
    note: "20+ años de experiencia enterprise · Ciclos de 4 semanas · Alcance cerrado",
    ctaPrimary: "Agendar una conversación",
    ctaSecondary: "Cómo trabajamos",
  },

  brands: {
    label: "Experiencia construida junto a marcas como",
    items: ["Ray-Ban", "Versace", "Persol", "Sunglass Hut", "Kering", "Comex"],
  },

  problem: {
    eyebrow: "El punto de partida",
    title: "Más sistemas, más proveedores, más IA. No siempre más valor.",
    paragraphs: [
      "Las empresas han acumulado sistemas, integraciones, proveedores y, ahora, herramientas de IA. Cada decisión tenía sentido por separado.",
      "El resultado suele ser una tecnología cara de mantener, difícil de cambiar y pilotos de IA que nunca llegan a la operación.",
      "Exciclo ordena ese punto de partida y lo convierte en un plan que se puede ejecutar.",
    ],
    cards: [
      {
        title: "Sin un mapa claro",
        body: "Nadie tiene una visión completa de la arquitectura, los costes y dónde invertir primero.",
        color: "#1AA0AB",
      },
      {
        title: "Tecnología que frena",
        body: "Sistemas legados, integraciones frágiles y datos dispersos que hacen lento cada cambio.",
        color: "#58BD8C",
      },
      {
        title: "IA sin camino a producción",
        body: "Pilotos prometedores sin caso de negocio, sin datos preparados y sin reglas para operar con seguridad.",
        color: "#FBBD0C",
      },
    ],
    closing: "No empezamos por la herramienta. Empezamos por el problema.",
  },

  pillars: {
    eyebrow: "Servicios",
    title: "Tres líneas de servicio. Un mismo criterio de arquitectura.",
    outcomeLabel: "Resultado",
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
      },
    ],
    linkLabel: "Ver el servicio",
    cta: "Ver todos los servicios",
  },

  differentiator: {
    title: "Experiencia enterprise. Sin la maquinaria de una gran consultora.",
    lead: "Durante más de 20 años hemos diseñado arquitecturas y liderado transformaciones tecnológicas para marcas y organizaciones globales. Exciclo pone esa experiencia directamente a disposición de su empresa.",
    points: [
      "Sin equipos junior para preparar el diagnóstico.",
      "Sin meses de propuestas antes de empezar.",
      "Sin contratos abiertos desde el primer día.",
    ],
    closing: "Un problema. Un ciclo. Un resultado.",
    cta: "Cómo trabajamos",
  },

  cycle: {
    eyebrow: "Cómo trabajamos",
    title: "Entender. Priorizar. Resolver.",
    lead: "Las tres líneas avanzan en ciclos de 4 semanas. Cada ciclo termina en una decisión tomada o en una solución funcionando.",
    cards: [
      {
        index: "01",
        color: "#1AA0AB",
        week: "SEMANA 1",
        title: "Entender",
        description:
          "Analizamos el negocio, los procesos, los datos y la tecnología involucrada. Identificamos dónde existe mayor oportunidad de impacto.",
        highlight: false,
      },
      {
        index: "02",
        color: "#58BD8C",
        week: "SEMANA 2",
        title: "Priorizar",
        description:
          "Evaluamos las opciones según impacto, inversión, viabilidad y riesgo. Diseñamos la arquitectura y acordamos qué merece ser construido.",
        highlight: false,
      },
      {
        index: "03",
        color: "#FBBD0C",
        week: "SEMANAS 3 Y 4",
        title: "Resolver",
        description:
          "Construimos e implementamos: una integración, una modernización o un agente. Su equipo lo prueba, recibe capacitación y empieza a utilizarlo.",
        highlight: false,
      },
      {
        index: "∞",
        color: "#DFF1F2",
        week: "DESPUÉS",
        title: "Exciclo Continuo",
        description:
          "Un ciclo resuelve una oportunidad. Varios ciclos ejecutan el roadmap. Cada mes, la siguiente prioridad.",
        highlight: true,
      },
    ],
    footnoteTitle: "Al final de cada ciclo",
    footnoteBody:
      "No recibe solamente un informe. Recibe una solución funcionando, o la información para decidir con seguridad el siguiente paso.",
    cta: "Empezar un ciclo",
    // Rótulos del anillo del hero. Son cuatro porque el anillo tiene cuatro
    // cuadrantes: "Resolver" ocupa las semanas 3 y 4.
    ring: {
      ariaLabel: "El Ciclo Exciclo: cuatro semanas",
      weeks: [
        { title: "Semana 1", subtitle: "Entender" },
        { title: "Semana 2", subtitle: "Priorizar" },
        { title: "Semana 3", subtitle: "Resolver" },
        { title: "Semana 4", subtitle: "Funcionando" },
      ],
      unit: "SEMANAS",
      tagline: "Cada ciclo, un éxito",
    },
  },

  deliverable: {
    lead: "No entregamos recomendaciones para que otro las implemente.",
    emphasis: "Diseñamos la arquitectura y la dejamos funcionando.",
  },

  // Sin precio publicado: la sección explica por dónde se empieza y cómo se
  // contrata. El alcance y la propuesta se cierran en la primera conversación.
  engagement: {
    eyebrow: "Punto de partida",
    title: "Cómo empezamos a trabajar juntos.",
    entryTitle: "Assessment",
    entrySubtitle: "Technology & AI Assessment",
    includesLabel: "Incluye",
    includes: [
      "Diagnóstico de tecnología, procesos y datos",
      "Mapa de oportunidades de modernización e IA",
      "Arquitectura objetivo",
      "Casos de uso de IA y agentes priorizados",
      "Roadmap con la inversión de cada iniciativa",
      "Recomendación del primer ciclo de ejecución",
    ],
    note: "Alcance y propuesta cerrados antes de empezar. Sin horas facturables ni presupuestos abiertos.",
    cta: "Agendar conversación",
    asideTitle: "Si ya sabe qué necesita",
    asideBody:
      "No hace falta empezar por el Assessment. Si el problema ya está claro, entramos directamente con un ciclo de Modernization o de AI & Agentic Solutions.",
    continuousEyebrow: "Después del primer ciclo",
    continuousTitle: "Exciclo Continuo",
    continuousBody:
      "Un ciclo resuelve una oportunidad. Varios ciclos ejecutan el roadmap. Cada mes, la siguiente prioridad, sin contratos largos y sin comprometer todo el presupuesto desde el principio.",
    continuousNote: "Acompañamiento mensual, a la medida del roadmap",
  },

  credentials: {
    eyebrow: "Construido a escala enterprise",
    title: "La experiencia no se improvisa. Se acumula.",
    stats: [
      { value: "20+", label: "años liderando tecnología" },
      { value: "5", label: "continentes con proyectos entregados" },
      { value: "6.500", label: "tiendas en una sola plataforma" },
      { value: "2025", label: "Team of the Year, Valtech Global Awards" },
    ],
  },

  cases: {
    eyebrow: "Casos",
    title: "De complejidad tecnológica a plataforma empresarial.",
    lead: "Proyectos entregados a escala real, con la complejidad comercial y operacional que tiene un negocio grande.",
    cta: "Ver los casos",
  },

  idealClient: {
    eyebrow: "Con quién trabajamos",
    title: "¿Es Exciclo para su empresa?",
    lead: "Trabajamos mejor con organizaciones que:",
    items: [
      "tienen una inversión tecnológica significativa",
      "han acumulado sistemas, integraciones y proveedores",
      "necesitan modernizar sin detener la operación",
      "quieren llevar la IA más allá de los pilotos",
      "tienen procesos donde un agente de IA puede ahorrar horas cada semana",
      "necesitan demostrar retorno de sus inversiones",
      "quieren avanzar sin iniciar una transformación de años",
    ],
    closingLead: "No necesita tener claro qué tecnología necesita.",
    closingEmphasis: "Necesita tener claro qué problema quiere resolver.",
    cta: "Cuéntenos el problema",
  },

  about: {
    eyebrow: "Quién está detrás",
    title: "Experiencia construida a escala enterprise.",
    paragraphs: [
      "Soy Cristian Aguirre Montes, arquitecto de soluciones y líder de ingeniería con más de 20 años trabajando con organizaciones y marcas globales.",
      "He diseñado arquitecturas y liderado equipos en Europa, Latinoamérica y otros mercados, desde la creación de centros tecnológicos hasta plataformas digitales utilizadas por miles de tiendas. Hoy aplico ese criterio a la IA y a los agentes.",
      "En Exciclo llevo esa experiencia directamente a empresas de la región. Sin capas innecesarias. Sin equipos intercambiables. Directamente con la experiencia que necesita el problema.",
    ],
    imageAlt: "Cristian Aguirre Montes, fundador de Exciclo",
    cta: "Conocer mi experiencia",
  },

  signature: {
    lead: "No vendemos tecnología.",
    emphasis: "Resolvemos problemas empresariales con ella.",
  },

  cta: {
    title: "¿Por dónde debería empezar su empresa?",
    lead: "Cuéntenos el problema. En 30 minutos le diremos si conviene empezar por un Assessment o ir directo a un ciclo, y cuál debería ser el siguiente paso.",
    note: "Sin compromiso. Sin propuesta genérica. Hablamos de un problema real.",
  },
};

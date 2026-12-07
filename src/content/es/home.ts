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
    eyebrow: "Consultoría en tecnología e inteligencia artificial",
    titleLead: "Convierta su inversión en tecnología e IA en",
    titleAccent: "resultados de negocio medibles.",
    paragraphs: [
      "Ayudamos a la dirección a decidir dónde invertir, a simplificar lo que hoy frena a la empresa y a poner la inteligencia artificial a trabajar en la operación.",
      "Ciclos cortos, alcance cerrado y un resultado concreto en cada etapa.",
    ],
    note: "20+ años de experiencia enterprise · Ciclos de 4 semanas · Alcance cerrado",
    stats: [
      { value: "20+", label: "años liderando tecnología en marcas globales" },
      { value: "4", label: "semanas por ciclo, con un resultado tangible" },
      { value: "6.500", label: "tiendas operando sobre una sola plataforma" },
    ],
    ctaPrimary: "Solicitar una conversación",
    ctaSecondary: "Cómo trabajamos",
  },

  brands: {
    label: "Experiencia construida junto a marcas como",
    items: ["Ray-Ban", "Versace", "Persol", "Sunglass Hut", "Kering", "Comex"],
  },

  problem: {
    eyebrow: "El punto de partida",
    title: "Más inversión en tecnología no siempre significa más resultados.",
    paragraphs: [
      "Con los años, las empresas suman plataformas, proveedores y, ahora, iniciativas de IA. Cada decisión tenía sentido por separado.",
      "El resultado suele ser un gasto tecnológico difícil de justificar, una operación que tarda en adaptarse y pilotos de IA que nunca llegan a generar retorno.",
      "Exciclo pone orden en ese punto de partida y lo convierte en un plan de inversión que la dirección puede ejecutar.",
    ],
    cards: [
      {
        title: "Decisiones sin visibilidad",
        body: "No hay una visión completa de qué tiene la empresa, cuánto cuesta y dónde conviene invertir primero.",
        color: "#1AA0AB",
      },
      {
        title: "Tecnología que frena al negocio",
        body: "Plataformas antiguas y procesos manuales que encarecen la operación y retrasan cada nueva iniciativa.",
        color: "#58BD8C",
      },
      {
        title: "IA sin retorno",
        body: "Pilotos prometedores que no llegan a la operación porque les falta un caso de negocio claro y un plan para escalar con seguridad.",
        color: "#FBBD0C",
      },
    ],
    closing: "No empezamos por la herramienta. Empezamos por el problema de negocio.",
  },

  // Banda fotográfica entre el problema y los servicios.
  strategyBand: {
    image: "/img/estrategia.jpg",
    alt: "Equipo directivo priorizando iniciativas en una sesión de trabajo",
    caption:
      "Primero se decide qué merece inversión. Después se ejecuta, un ciclo cada vez.",
  },

  pillars: {
    eyebrow: "Servicios",
    title: "Tres formas de generar valor. Un mismo criterio.",
    outcomeLabel: "Resultado",
    items: [
      {
        index: "01",
        color: "#1AA0AB",
        title: "Technology & AI Assessment",
        subtitle: "Saber dónde invertir y en qué orden",
        body: "Revisamos su tecnología, sus procesos y su información para identificar dónde se pierde dinero, qué conviene renovar y dónde la IA puede producir un retorno medible.",
        outcome:
          "Un plan de inversión priorizado, con el impacto esperado de cada iniciativa.",
        routeKey: "assessment" as const,
        image: "/img/servicio-assessment.jpg",
        imageAlt: "Panel con indicadores de negocio en un portátil",
      },
      {
        index: "02",
        color: "#58BD8C",
        title: "Modernization & Integration",
        subtitle: "Una operación más ágil y más eficiente",
        body: "Renovamos las plataformas que frenan al negocio, conectamos las áreas que hoy trabajan aisladas y automatizamos las tareas repetitivas, sin detener la operación.",
        outcome:
          "Menor coste operativo y una empresa preparada para crecer y para aprovechar la IA.",
        routeKey: "modernization" as const,
        image: "/img/servicio-modernizacion.jpg",
        imageAlt: "Profesional revisando la infraestructura tecnológica de la empresa",
      },
      {
        index: "03",
        color: "#FBBD0C",
        title: "AI & Agentic Solutions",
        subtitle: "La IA trabajando en procesos reales",
        body: "Elegimos los procesos donde la IA ahorra más tiempo y dinero, la ponemos a trabajar con la información de su empresa y la desplegamos con control y supervisión de su equipo.",
        outcome:
          "Asistentes de IA en la operación diaria, con resultados medibles. No pilotos aislados.",
        routeKey: "aiValue" as const,
        image: "/img/servicio-ia.jpg",
        imageAlt: "Representación abstracta de la inteligencia artificial",
      },
    ],
    linkLabel: "Ver el servicio",
    cta: "Ver todos los servicios",
  },

  differentiator: {
    title: "Experiencia enterprise. Sin la maquinaria de una gran consultora.",
    lead: "Durante más de 20 años hemos liderado transformaciones tecnológicas para marcas y organizaciones globales. Exciclo pone esa experiencia directamente al servicio de su equipo directivo.",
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
          "Analizamos el negocio, los procesos y la tecnología involucrada. Identificamos dónde está la mayor oportunidad de impacto.",
        highlight: false,
      },
      {
        index: "02",
        color: "#58BD8C",
        week: "SEMANA 2",
        title: "Priorizar",
        description:
          "Comparamos las opciones por impacto, inversión y riesgo. Acordamos con la dirección qué merece ejecutarse.",
        highlight: false,
      },
      {
        index: "03",
        color: "#FBBD0C",
        week: "SEMANAS 3 Y 4",
        title: "Resolver",
        description:
          "Implementamos la solución acordada. Su equipo la prueba, recibe capacitación y empieza a utilizarla en el día a día.",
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
    emphasis: "Diseñamos la solución y la dejamos funcionando.",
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
      "Diagnóstico de tecnología, procesos e información",
      "Mapa de oportunidades de ahorro, mejora e IA",
      "Visión de cómo debería evolucionar su tecnología",
      "Iniciativas de IA priorizadas por retorno",
      "Plan de inversión con el coste y el impacto de cada iniciativa",
      "Recomendación del primer ciclo de ejecución",
    ],
    note: "Alcance y propuesta cerrados antes de empezar. Sin horas facturables ni presupuestos abiertos.",
    cta: "Solicitar conversación",
    asideTitle: "Si ya sabe qué necesita",
    asideBody:
      "No hace falta empezar por el Assessment. Si el problema ya está claro, empezamos directamente con un ciclo de modernización o de inteligencia artificial.",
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
    title: "De la complejidad a resultados a escala.",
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
      "tienen procesos donde la IA puede ahorrar horas de trabajo cada semana",
      "necesitan demostrar retorno de sus inversiones",
      "quieren avanzar sin iniciar una transformación de años",
    ],
    closingLead: "No necesita tener claro qué tecnología necesita.",
    closingEmphasis: "Necesita tener claro qué problema quiere resolver.",
    cta: "Cuéntenos el problema",
  },

  // Banda fotográfica antes de "Quién está detrás".
  resultsBand: {
    image: "/img/resultados.jpg",
    alt: "Dos directivos celebrando un resultado en una reunión",
    caption:
      "Cada ciclo termina en una decisión tomada o en algo funcionando. Nunca en un informe archivado.",
  },

  about: {
    eyebrow: "Quién está detrás",
    title: "Experiencia construida a escala enterprise.",
    paragraphs: [
      "Soy Cristian Aguirre Montes, arquitecto de soluciones y líder de ingeniería con más de 20 años trabajando con organizaciones y marcas globales.",
      "He liderado equipos y transformaciones en Europa, Latinoamérica y otros mercados, desde la creación de centros tecnológicos hasta plataformas digitales utilizadas por miles de tiendas. Hoy aplico ese criterio a la inteligencia artificial.",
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

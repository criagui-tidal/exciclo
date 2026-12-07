// The English homepage, in render order. Mirrors src/content/es/home.ts.

export const home = {
  meta: {
    title:
      "Exciclo | Technology & AI Assessment, modernization and AI agents",
    description:
      "We assess your technology, modernize what holds the business back and take AI and agents into production. Enterprise-grade architecture for businesses in Colombia and Latin America. 20+ years of experience.",
  },

  hero: {
    eyebrow: "Technology and artificial intelligence advisory",
    titleLead: "Turn your technology and AI investment into",
    titleAccent: "measurable business results.",
    paragraphs: [
      "We help leadership decide where to invest, simplify what is slowing the company down and put artificial intelligence to work in day-to-day operations.",
      "Short cycles, fixed scope and a concrete outcome at every stage.",
    ],
    note: "20+ years of enterprise experience · 4-week cycles · Fixed scope",
    stats: [
      { value: "20+", label: "years leading technology for global brands" },
      { value: "4", label: "weeks per cycle, with a tangible outcome" },
      { value: "6,500", label: "stores running on a single platform" },
    ],
    ctaPrimary: "Request a conversation",
    ctaSecondary: "How we work",
  },

  brands: {
    label: "Experience built alongside brands like",
    items: ["Ray-Ban", "Versace", "Persol", "Sunglass Hut", "Kering", "Comex"],
  },

  problem: {
    eyebrow: "The starting point",
    title: "More technology spend doesn't always mean more results.",
    paragraphs: [
      "Over the years, companies add platforms, vendors and, now, AI initiatives. Each decision made sense on its own.",
      "The result is often technology spend that is hard to justify, operations that are slow to adapt and AI pilots that never deliver a return.",
      "Exciclo brings order to that starting point and turns it into an investment plan leadership can execute.",
    ],
    cards: [
      {
        title: "Decisions without visibility",
        body: "There is no complete view of what the company has, what it costs and where to invest first.",
        color: "#1AA0AB",
      },
      {
        title: "Technology that slows the business",
        body: "Ageing platforms and manual processes that raise operating costs and delay every new initiative.",
        color: "#58BD8C",
      },
      {
        title: "AI without a return",
        body: "Promising pilots that never reach operations because they lack a clear business case and a plan to scale safely.",
        color: "#FBBD0C",
      },
    ],
    closing: "We don't start with the technology. We start with the business problem.",
  },

  strategyBand: {
    image: "/img/estrategia.jpg",
    alt: "Leadership team prioritizing initiatives in a working session",
    caption:
      "First, decide what deserves investment. Then execute, one cycle at a time.",
  },

  pillars: {
    eyebrow: "Services",
    title: "Three ways to create value. One standard.",
    outcomeLabel: "Outcome",
    items: [
      {
        index: "01",
        color: "#1AA0AB",
        title: "Technology & AI Assessment",
        subtitle: "Know where to invest, and in what order",
        body: "We review your technology, processes and information to find where money is being lost, what is worth renewing and where AI can deliver a measurable return.",
        outcome:
          "A prioritized investment plan, with the expected impact of each initiative.",
        routeKey: "assessment" as const,
        image: "/img/servicio-assessment.jpg",
        imageAlt: "Business dashboard on a laptop",
      },
      {
        index: "02",
        color: "#58BD8C",
        title: "Modernization & Integration",
        subtitle: "Leaner, more agile operations",
        body: "We renew the platforms holding the business back, connect the areas that work in silos today and automate repetitive tasks, without stopping operations.",
        outcome:
          "Lower operating costs and a company ready to grow and to make the most of AI.",
        routeKey: "modernization" as const,
        image: "/img/servicio-modernizacion.jpg",
        imageAlt: "Professional reviewing the company's technology infrastructure",
      },
      {
        index: "03",
        color: "#FBBD0C",
        title: "AI & Agentic Solutions",
        subtitle: "AI working on real processes",
        body: "We pick the processes where AI saves the most time and money, put it to work with your company's own information and deploy it under your team's control and oversight.",
        outcome:
          "AI assistants in daily operations, with measurable results. Not isolated pilots.",
        routeKey: "aiValue" as const,
        image: "/img/servicio-ia.jpg",
        imageAlt: "Abstract representation of artificial intelligence",
      },
    ],
    linkLabel: "See the service",
    cta: "See all services",
  },

  differentiator: {
    title: "Enterprise experience. Without the machinery of a large consultancy.",
    lead: "For more than 20 years, we've led technology transformations for global brands and organizations. Exciclo puts that experience directly at the service of your leadership team.",
    points: [
      "No junior teams preparing the diagnosis.",
      "No months of proposals before getting started.",
      "No open-ended contracts from day one.",
    ],
    closing: "One problem. One cycle. One outcome.",
    cta: "How we work",
  },

  cycle: {
    eyebrow: "How we work",
    title: "Understand. Prioritize. Solve.",
    lead: "All three service lines move in 4-week cycles. Every cycle ends in a decision made or a solution working.",
    cards: [
      {
        index: "01",
        color: "#1AA0AB",
        week: "WEEK 1",
        title: "Understand",
        description:
          "We analyze the business, the processes and the technology involved. We identify where the greatest opportunity for impact sits.",
        highlight: false,
      },
      {
        index: "02",
        color: "#58BD8C",
        week: "WEEK 2",
        title: "Prioritize",
        description:
          "We compare options by impact, investment and risk. We agree with leadership on what deserves to be executed.",
        highlight: false,
      },
      {
        index: "03",
        color: "#FBBD0C",
        week: "WEEKS 3 AND 4",
        title: "Solve",
        description:
          "We implement the agreed solution. Your team tests it, gets trained and starts using it day to day.",
        highlight: false,
      },
      {
        index: "∞",
        color: "#DFF1F2",
        week: "AFTER",
        title: "Exciclo Continuous",
        description:
          "One cycle solves an opportunity. Several cycles execute the roadmap. Each month, the next priority.",
        highlight: true,
      },
    ],
    footnoteTitle: "At the end of every cycle",
    footnoteBody:
      "You don't just receive a report. You receive a working solution, or the information to decide the next step with confidence.",
    cta: "Start a cycle",
    ring: {
      ariaLabel: "The Exciclo Cycle: four weeks",
      weeks: [
        { title: "Week 1", subtitle: "Understand" },
        { title: "Week 2", subtitle: "Prioritize" },
        { title: "Week 3", subtitle: "Solve" },
        { title: "Week 4", subtitle: "Working" },
      ],
      unit: "WEEKS",
      tagline: "Every cycle, an outcome",
    },
  },

  deliverable: {
    lead: "We don't hand over recommendations for someone else to implement.",
    emphasis: "We design the solution and leave it working.",
  },

  engagement: {
    eyebrow: "Starting point",
    title: "How we start working together.",
    entryTitle: "Assessment",
    entrySubtitle: "Technology & AI Assessment",
    includesLabel: "Includes",
    includes: [
      "Diagnosis of technology, processes and information",
      "Map of savings, improvement and AI opportunities",
      "A view of how your technology should evolve",
      "AI initiatives prioritized by return",
      "Investment plan with the cost and impact of each initiative",
      "Recommendation for the first execution cycle",
    ],
    note: "Scope and proposal agreed before we start. No billable hours, no open-ended budgets.",
    cta: "Request a conversation",
    asideTitle: "If you already know what you need",
    asideBody:
      "You don't have to start with the Assessment. If the problem is already clear, we go straight into a modernization or artificial intelligence cycle.",
    continuousEyebrow: "After the first cycle",
    continuousTitle: "Exciclo Continuous",
    continuousBody:
      "One cycle solves an opportunity. Several cycles execute the roadmap. Each month, the next priority, with no long contracts and no need to commit the whole budget up front.",
    continuousNote: "Monthly support, sized to the roadmap",
  },

  credentials: {
    eyebrow: "Built at enterprise scale",
    title: "Experience isn't improvised. It accumulates.",
    stats: [
      { value: "20+", label: "years leading technology" },
      { value: "5", label: "continents with delivered projects" },
      { value: "6,500", label: "stores on a single platform" },
      { value: "2025", label: "Team of the Year, Valtech Global Awards" },
    ],
  },

  cases: {
    eyebrow: "Cases",
    title: "From complexity to results at scale.",
    lead: "Projects delivered at real scale, carrying the commercial and operational complexity a large business actually has.",
    cta: "See the cases",
  },

  idealClient: {
    eyebrow: "Who we work with",
    title: "Is Exciclo right for your business?",
    lead: "We work best with organizations that:",
    items: [
      "have significant technology investment",
      "have accumulated systems, integrations and vendors",
      "need to modernize without stopping operations",
      "want to take AI beyond pilots",
      "have processes where AI can save hours of work every week",
      "need to demonstrate return on their investments",
      "want to move forward without starting a multi-year transformation",
    ],
    closingLead: "You don't need to know which technology you need.",
    closingEmphasis: "You need to know which problem you want to solve.",
    cta: "Tell us the problem",
  },

  resultsBand: {
    image: "/img/resultados.jpg",
    alt: "Two executives celebrating a result in a meeting",
    caption:
      "Every cycle ends in a decision made or something working. Never in a filed-away report.",
  },

  about: {
    eyebrow: "Who is behind it",
    title: "Experience built at enterprise scale.",
    paragraphs: [
      "I'm Cristian Aguirre Montes, a solution architect and engineering leader with more than 20 years working with global organizations and brands.",
      "I've led teams and transformations across Europe, Latin America and other markets, from building technology centers to digital platforms used by thousands of stores. Today I apply that same judgment to artificial intelligence.",
      "At Exciclo I bring that experience directly to businesses in the region. No unnecessary layers. No interchangeable teams. Straight to the experience the problem calls for.",
    ],
    imageAlt: "Cristian Aguirre Montes, founder of Exciclo",
    cta: "See my background",
  },

  signature: {
    lead: "We don't sell technology.",
    emphasis: "We solve business problems with it.",
  },

  cta: {
    title: "Where should your business start?",
    lead: "Tell us about the problem. In 30 minutes, we'll tell you whether to start with an Assessment or go straight into a cycle, and what the next step should be.",
    note: "No commitment. No generic proposal. Just a conversation about a real business problem.",
  },
};

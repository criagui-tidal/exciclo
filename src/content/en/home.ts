// The English homepage, in render order. Mirrors src/content/es/home.ts.

export const home = {
  meta: {
    title:
      "Exciclo | Technology & AI Assessment, modernization and AI agents",
    description:
      "We assess your technology, modernize what holds the business back and take AI and agents into production. Enterprise-grade architecture for businesses in Colombia and Latin America. 20+ years of experience.",
  },

  hero: {
    eyebrow: "Assessment · Modernization · AI & agents",
    titleLead: "Enterprise architecture and judgment to",
    titleAccent: "take your technology and AI into production.",
    paragraphs: [
      "First we understand where your technology stands and where AI can create value. Then we modernize what holds the business back and put agents to work on real processes.",
      "No reports left in a drawer: every stage ends in a clear decision or in something working.",
    ],
    note: "20+ years of enterprise experience · 4-week cycles · Fixed scope",
    ctaPrimary: "Book a conversation",
    ctaSecondary: "How we work",
  },

  brands: {
    label: "Experience built alongside brands like",
    items: ["Ray-Ban", "Versace", "Persol", "Sunglass Hut", "Kering", "Comex"],
  },

  problem: {
    eyebrow: "The starting point",
    title: "More systems, more vendors, more AI. Not always more value.",
    paragraphs: [
      "Businesses have accumulated systems, integrations, vendors and, now, AI tools. Each decision made sense on its own.",
      "The result is often technology that is expensive to run, hard to change, and AI pilots that never reach operations.",
      "Exciclo brings order to that starting point and turns it into a plan you can execute.",
    ],
    cards: [
      {
        title: "No clear map",
        body: "Nobody has a complete view of the architecture, the costs and where to invest first.",
        color: "#1AA0AB",
      },
      {
        title: "Technology that slows you down",
        body: "Legacy systems, fragile integrations and scattered data make every change slow.",
        color: "#58BD8C",
      },
      {
        title: "AI with no path to production",
        body: "Promising pilots with no business case, no prepared data and no rules to operate safely.",
        color: "#FBBD0C",
      },
    ],
    closing: "We don't start with the technology. We start with the problem.",
  },

  pillars: {
    eyebrow: "Services",
    title: "Three service lines. One architectural standard.",
    outcomeLabel: "Outcome",
    items: [
      {
        index: "01",
        color: "#1AA0AB",
        title: "Technology & AI Assessment",
        subtitle: "Diagnosis, opportunities, architecture and roadmap",
        body: "We assess your technology, processes and data to find where value is lost, what is worth modernizing and where AI can produce a measurable result.",
        outcome:
          "A value map, a target architecture and a prioritized roadmap to decide with data.",
        routeKey: "assessment" as const,
      },
      {
        index: "02",
        color: "#58BD8C",
        title: "Modernization & Integration",
        subtitle: "Modernization, integrations, cloud, data and automation",
        body: "We modernize platforms and integrations, move to the cloud what makes sense to move, organize the data and automate the work that is passed from hand to hand today.",
        outcome:
          "Simpler technology, cheaper to run and ready to grow and to support AI.",
        routeKey: "modernization" as const,
      },
      {
        index: "03",
        color: "#FBBD0C",
        title: "AI & Agentic Solutions",
        subtitle: "Processes, agents, RAG, integrations, guardrails and deployment",
        body: "We identify the processes where an agent adds value, design it, connect it to your systems and internal knowledge, and deploy it with rules and human oversight.",
        outcome:
          "AI agents working in production, with clear metrics. Not isolated pilots.",
        routeKey: "aiValue" as const,
      },
    ],
    linkLabel: "See the service",
    cta: "See all services",
  },

  differentiator: {
    title: "Enterprise experience. Without the machinery of a large consultancy.",
    lead: "For more than 20 years, we've designed architectures and led technology transformations for global brands and organizations. Exciclo brings that experience directly to your business.",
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
          "We analyze the business, the processes, the data and the technology involved. We identify where the greatest opportunity for impact sits.",
        highlight: false,
      },
      {
        index: "02",
        color: "#58BD8C",
        week: "WEEK 2",
        title: "Prioritize",
        description:
          "We assess options by impact, investment, feasibility and risk. We design the architecture and agree on what deserves to be built.",
        highlight: false,
      },
      {
        index: "03",
        color: "#FBBD0C",
        week: "WEEKS 3 AND 4",
        title: "Solve",
        description:
          "We build and implement: an integration, a modernization or an agent. Your team tests it, gets trained and starts using it.",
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
    emphasis: "We design the architecture and leave it working.",
  },

  engagement: {
    eyebrow: "Starting point",
    title: "How we start working together.",
    entryTitle: "Assessment",
    entrySubtitle: "Technology & AI Assessment",
    includesLabel: "Includes",
    includes: [
      "Diagnosis of technology, processes and data",
      "Map of modernization and AI opportunities",
      "Target architecture",
      "Prioritized AI and agent use cases",
      "Roadmap with the investment for each initiative",
      "Recommendation for the first execution cycle",
    ],
    note: "Scope and proposal agreed before we start. No billable hours, no open-ended budgets.",
    cta: "Book a conversation",
    asideTitle: "If you already know what you need",
    asideBody:
      "You don't have to start with the Assessment. If the problem is already clear, we go straight into a Modernization or an AI & Agentic Solutions cycle.",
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
    title: "From technology complexity to enterprise platform.",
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
      "have processes where an AI agent can save hours every week",
      "need to demonstrate return on their investments",
      "want to move forward without starting a multi-year transformation",
    ],
    closingLead: "You don't need to know which technology you need.",
    closingEmphasis: "You need to know which problem you want to solve.",
    cta: "Tell us the problem",
  },

  about: {
    eyebrow: "Who is behind it",
    title: "Experience built at enterprise scale.",
    paragraphs: [
      "I'm Cristian Aguirre Montes, a solution architect and engineering leader with more than 20 years working with global organizations and brands.",
      "I've designed architectures and led teams across Europe, Latin America and other markets, from building technology centers to digital platforms used by thousands of stores. Today I apply that same judgment to AI and agents.",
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

// The English inner pages. Mirrors src/content/es/pages.ts.

export const pages = {
  // ────────────────────────────────────────────────────────── What We Solve
  solve: {
    meta: {
      title: "Services · Assessment, modernization and AI agents",
      description:
        "Three service lines: Technology & AI Assessment (diagnosis, architecture and roadmap), Modernization & Integration (integrations, cloud, data and automation) and AI & Agentic Solutions (agents, RAG, guardrails and deployment).",
    },
    hero: {
      eyebrow: "Services",
      titleLead: "Three service lines.",
      titleAccent: "One architectural standard.",
      paragraphs: [
        "Assess, modernize and put AI to work. You can start with any of the three, but they all begin the same way: understanding the business problem before choosing the technology.",
      ],
      ctaPrimary: "Book a conversation",
      ctaSecondary: "How we work",
    },
    pillars: {
      outcomeLabel: "Outcome",
      signalsLabel: "Signs you need it",
      linkLabel: "See the service",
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
          signals: [
            "Technology investment decisions made without the full picture",
            "Vendors and licenses nobody has reviewed in years",
            "Leadership asks for an AI strategy and nobody knows where to start",
          ],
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
          signals: [
            "Integrations only one person understands",
            "Simple changes that take weeks to ship",
            "Information someone consolidates by hand every week",
          ],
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
          signals: [
            "AI pilots that never reached production",
            "Teams answering the same questions every day",
            "Nobody can say how much value AI has created so far",
          ],
        },
      ],
    },
    catalog: {
      eyebrow: "Concretely",
      title: "What fits into a 4-week cycle.",
      lead: "The service lines explain the level we work at. This is the concrete list of problems we see most often, and what we solve them with. If yours resembles one of them, we've solved it before.",
      problemLabel: "The problem",
      solutionLabel: "In one cycle",
      featuredEyebrow: "Where our experience makes the most difference",
      closingTitle: "Your problem isn't on the list?",
      closingBody:
        "It almost always resembles one. And if it doesn't, that's what the Assessment is for: we diagnose your technology and tell you with data what can be solved, before building anything.",
    },
  },

  // ────────────────────────────────────── Technology & AI Value Assessment
  assessment: {
    media: {
      alt: "Server racks and network cabling in a technical room",
      caption:
        "Architecture, integrations, vendors and cost: what accumulates when nobody reviews the whole picture.",
    },
    meta: {
      title: "Technology & AI Assessment · Diagnosis, architecture and roadmap",
      description:
        "An executive technology and AI diagnosis: where to invest, what to modernize and where to apply AI and agents. Includes a value map, a target architecture and a prioritized 12-24 month roadmap.",
    },
    hero: {
      eyebrow: "Technology & AI Assessment",
      titleLead: "How much value is your technology creating,",
      titleAccent: "and where could AI create more?",
      paragraphs: [
        "A diagnosis for businesses that need to decide where to invest, what to modernize and where to apply AI before adding more tools to their stack.",
        "It ends with a target architecture and a prioritized roadmap, not a list of good intentions.",
      ],
      note: "For CEOs, CIOs, CTOs, CFOs and COOs",
      ctaPrimary: "Request an Assessment",
      ctaSecondary: "Talk to Exciclo first",
    },
    dimensions: {
      eyebrow: "What we assess",
      title: "Four dimensions. One reading of the business.",
      items: [
        {
          title: "Technology",
          items: [
            "Architecture",
            "Applications",
            "Integrations",
            "Cloud",
            "Vendors",
          ],
          color: "#1AA0AB",
        },
        {
          title: "Operations",
          items: ["Processes", "Productivity", "Friction", "Automation"],
          color: "#58BD8C",
        },
        {
          title: "Economics",
          items: [
            "Cost",
            "Licensing",
            "Capacity",
            "Investment",
            "Run vs. change",
          ],
          color: "#FBBD0C",
        },
        {
          title: "AI",
          items: ["Data", "Use cases", "Readiness", "Agents", "Governance"],
          color: "#102A50",
        },
      ],
    },
    deliverable: {
      eyebrow: "You receive",
      title: "Technology & AI Value Map",
      lead: "An executive view of:",
      items: [
        "where complexity exists",
        "where value is being lost",
        "what should be optimized",
        "what should be modernized",
        "where AI and agents make business sense",
        "what the target architecture looks like",
        "which initiatives should come first",
      ],
      closing:
        "Plus a prioritized 12-24 month roadmap, with the investment decision each initiative calls for.",
    },
    next: {
      title: "The Assessment doesn't end in a report.",
      body: "Every roadmap initiative worth solving goes straight into a Modernization or AI & Agentic Solutions cycle, and comes out working.",
      cta: "How we work",
    },
  },

  // ───────────────────────────────────────────────────────────────AI Value
  aiValue: {
    meta: {
      title: "AI & Agentic Solutions · AI agents in production",
      description:
        "We identify the processes where AI adds value, then design, integrate and deploy agents with RAG over your internal knowledge, connections to your systems, guardrails and human oversight.",
    },
    hero: {
      eyebrow: "AI & Agentic Solutions",
      titleLead: "The question isn't what AI can do.",
      titleAccent: "It's what work an agent can do in your business.",
      paragraphs: [
        "AI is moving from experiments into operations. But a pilot that works in a demo is not an agent that works in production.",
        "Exciclo identifies the right processes, designs the agents, connects them to your systems and data, and deploys them with clear rules on what they can and cannot do.",
      ],
      ctaPrimary: "Assess a process",
      ctaSecondary: "See the Assessment",
    },
    columns: {
      eyebrow: "How we take AI into production",
      title: "Identify. Build. Operate.",
      items: [
        {
          title: "We identify",
          color: "#1AA0AB",
          items: [
            "Candidate processes",
            "Available data and knowledge",
            "Agent use cases",
            "The right level of autonomy",
            "Risks and dependencies",
            "Success metrics",
          ],
        },
        {
          title: "We build",
          color: "#58BD8C",
          items: [
            "AI agents",
            "RAG over your documents",
            "Integrations with your systems (APIs, MCP)",
            "Guardrails and human oversight",
            "Quality evaluation",
            "Deployment in your cloud",
          ],
        },
        {
          title: "We operate and measure",
          color: "#FBBD0C",
          items: [
            "Time saved",
            "Cost per task",
            "Capacity",
            "Answer quality",
            "Traceability",
            "Revenue",
          ],
        },
      ],
    },
    statement: {
      lead: "We don't do AI for the sake of AI.",
      emphasis: "We put it to work where it solves a problem that matters.",
    },
  },

  // ──────────────────────────────────────────────────────── Modernization
  modernization: {
    meta: {
      title: "Modernization & Integration · Modernization, cloud and data",
      description:
        "We modernize platforms and integrations, move to the cloud what makes sense, organize data and automate processes, without stopping operations. Architecture with enterprise experience.",
    },
    hero: {
      eyebrow: "Modernization & Integration",
      titleLead: "Technology that moves with the business,",
      titleAccent: "instead of holding it back.",
      paragraphs: [
        "Legacy systems, fragile integrations and scattered data make every change slow and expensive, and leave AI with nothing to work on.",
        "Exciclo modernizes piece by piece, with a clear target architecture and without stopping operations: every cycle leaves one piece working.",
      ],
      ctaPrimary: "Talk about your platform",
      ctaSecondary: "See the Assessment",
    },
    columns: {
      eyebrow: "What we modernize",
      title: "Platforms. Integrations. Data.",
      items: [
        {
          title: "Platforms and cloud",
          color: "#1AA0AB",
          items: [
            "Target architecture",
            "Composable digital commerce",
            "Cloud migration",
            "Lower running costs",
            "Decoupling legacy systems",
          ],
        },
        {
          title: "Integrations",
          color: "#58BD8C",
          items: [
            "ERP, CRM and ecommerce connected",
            "APIs and events",
            "SAP and in-house systems",
            "Pricing, inventory and orders",
            "Integration monitoring",
          ],
        },
        {
          title: "Data and automation",
          color: "#FBBD0C",
          items: [
            "Organized, accessible data",
            "Automated dashboards",
            "Workflows across systems",
            "No more manual data entry",
            "A foundation ready for AI",
          ],
        },
      ],
    },
    statement: {
      lead: "Modernizing doesn't mean changing everything.",
      emphasis: "It means changing first what holds the business back most.",
    },
  },

  // ───────────────────────────────────────────────────────── For Enterprise
  enterprise: {
    media: {
      alt: "Glass facade of a corporate office building at dusk",
      caption:
        "Enterprise experience, without the machinery of a large consultancy.",
    },
    meta: {
      title: "For Enterprise · Technology and AI at executive level",
      description:
        "The experience you expect from a large consultancy, with the speed a large consultancy can't always offer. Exciclo works directly with CEOs, CFOs, COOs, CIOs and CTOs on concrete problems.",
    },
    hero: {
      eyebrow: "For enterprise",
      titleLead: "The experience you expect from a large consultancy.",
      titleAccent: "The speed a large consultancy can't always offer.",
      paragraphs: [
        "Exciclo works directly with business leaders on three fronts: assessing their technology, modernizing it and taking AI into production. No intermediate layers and no teams that change along the way.",
      ],
      ctaPrimary: "Talk to Exciclo",
      ctaSecondary: "See the Assessment",
    },
    roles: {
      eyebrow: "Depending on where the problem sits",
      title: "A different conversation for every seat.",
      items: [
        {
          role: "For CEOs",
          body: "Turn technology and operational complexity into capacity for growth.",
          color: "#1AA0AB",
        },
        {
          role: "For CFOs",
          body: "Understand where technology budget is being consumed and where optimization opportunity exists.",
          color: "#58BD8C",
        },
        {
          role: "For COOs",
          body: "Redesign operations to increase capacity without growing the structure proportionally.",
          color: "#FBBD0C",
        },
        {
          role: "For CIOs",
          body: "Simplify the technology landscape and connect technology investment to business results.",
          color: "#102A50",
        },
        {
          role: "For CTOs",
          body: "Modernize architecture, integration and platforms without losing sight of the business.",
          color: "#1AA0AB",
        },
        {
          role: "For AI leaders",
          body: "Turn AI experiments into agents working in production, with metrics and guardrails.",
          color: "#58BD8C",
        },
      ],
    },
    closing: {
      title: "One conversation. One concrete problem. One first cycle.",
      body: "You don't need the diagnosis settled before calling us. You need to know what is costing you more than it should.",
      cta: "Talk to Exciclo",
    },
  },

  // ─────────────────────────────────────────────────────────────────  Cases
  cases: {
    media: {
      alt: "Warehouse aisle lined with industrial racking full of stock",
      caption:
        "Large-scale operations: thousands of SKUs, thousands of points of sale, never stopping.",
    },
    meta: {
      title: "Cases · Technology delivered at enterprise scale",
      description:
        "Architecture, digital commerce and technology transformation projects delivered for global brands and organizations, carrying the commercial and operational complexity of a large business.",
    },
    hero: {
      eyebrow: "Cases",
      titleLead: "Technology delivered",
      titleAccent: "at enterprise scale.",
      paragraphs: [
        "These are projects I've worked on over the past twenty years, in architecture, technical leadership and transformation roles. Scale matters: what you learn holding up a large operation is exactly what prevents expensive mistakes in a mid-sized one.",
      ],
      ctaPrimary: "Book a conversation",
    },
    readMore: "Read the case",
    scaleLabel: "The scale",
    items: [
      {
        slug: "comex" as const,
        client: "Comex — PPG",
        title: "Modernizing commerce at enterprise scale.",
        summary:
          "A large-scale operation needed to evolve its digital platform while keeping the commercial and operational complexity of the business.",
        scale: [
          { value: "8M+", label: "prices managed" },
          { value: "6,500", label: "stores" },
          { value: "MACH", label: "architecture" },
          { value: "Mexico", label: "market" },
        ],
        tech: ["Architecture", "Commerce", "Cloud", "Integration", "Delivery"],
        hasPage: true,
      },
      {
        slug: "retail-global" as const,
        client: "Global fashion and eyewear retail",
        title: "A technology center serving global brands.",
        summary:
          "Leading a technology center in Málaga serving brands with worldwide reach, with distributed teams and continuous operation.",
        scale: [
          { value: "5", label: "continents" },
          { value: "20+", label: "years of track record" },
          { value: "2025", label: "Team of the Year, Valtech" },
        ],
        tech: ["Ray-Ban", "Versace", "Persol", "Sunglass Hut", "Kering"],
        hasPage: false,
      },
    ],
  },

  comex: {
    media: {
      alt: "Warehouse aisle lined with industrial racking full of stock",
      caption: "",
    },
    meta: {
      title: "Comex — PPG · From technology complexity to enterprise platform",
      description:
        "Architecture, integration model and technology platform to support a large-scale commerce operation in Mexico: 8M+ prices and 6,500 stores on MACH architecture.",
    },
    eyebrow: "Case · Comex — PPG",
    title: "From technology complexity to enterprise platform.",
    sections: [
      {
        label: "The challenge",
        body: "A large-scale operation needed to evolve its digital platform while keeping the commercial and operational complexity of the business: thousands of points of sale, extensive pricing structures and processes that could not stop during the transition.",
      },
      {
        label: "The intervention",
        body: "We designed the architecture, the integration model and the technology platform needed to support the operation at scale, on MACH principles: decoupled services, APIs as the contract and independent deployment per domain.",
      },
      {
        label: "The result",
        body: "A platform ready to support the digital evolution of the business and new commercial capabilities, without rebuilding the existing operation to get there.",
      },
    ],
    scaleLabel: "The scale",
    scale: [
      { value: "8M+", label: "prices managed" },
      { value: "6,500", label: "stores" },
      { value: "MACH", label: "architecture" },
      { value: "Mexico", label: "market" },
    ],
    techLabel: "Disciplines",
    tech: ["Architecture", "Commerce", "Cloud", "Integration", "Delivery"],
    closing: {
      title: "Your operation doesn't need this size to need this judgment.",
      body: "The decisions that hold up a 6,500-store platform are the same ones that keep a mid-sized operation from getting stuck three years from now.",
      cta: "Book a conversation",
    },
    backLabel: "All cases",
  },

  // ──────────────────────────────────────────────────────────────── Colombia
  colombia: {
    media: {
      alt: "View over Medellín: El Poblado high-rises with the Aburrá valley mountains behind",
      caption:
        "From Medellín, we work with businesses across Colombia and Latin America.",
    },
    meta: {
      title: "Colombia · Enterprise technology for the next stage of growth",
      description:
        "Colombian businesses are accelerating their adoption of technology, automation and AI. Exciclo helps them assess their technology, modernize their platforms and put AI agents to work in production.",
    },
    hero: {
      eyebrow: "Colombia",
      titleLead: "Enterprise technology for the",
      titleAccent: "next stage of Colombia's growth.",
      paragraphs: [
        "Colombian businesses are accelerating their adoption of technology, automation and AI.",
        "The challenge is no longer only to digitize. It is to make the investments already made produce more productivity, capacity and growth.",
      ],
      ctaPrimary: "Talk to Exciclo",
      ctaSecondary: "See the Assessment",
    },
    help: {
      eyebrow: "Where we help",
      title: "Exciclo helps Colombian businesses to:",
      items: [
        { title: "Assess their technology and AI", color: "#1AA0AB" },
        { title: "Prioritize investment with a roadmap", color: "#58BD8C" },
        { title: "Modernize platforms and integrations", color: "#FBBD0C" },
        { title: "Put AI agents into production", color: "#102A50" },
      ],
    },
    closing: {
      title: "From Medellín, we work with businesses across Colombia and Latin America.",
      body: "The conversation starts the same way in any city: what the problem is, what it is costing, and what can be solved in four weeks.",
      cta: "Talk to Exciclo",
    },
  },

  // ─────────────────────────────────────────────────────────────────  About
  about: {
    meta: {
      title: "About Exciclo · Experience built at enterprise scale",
      description:
        "Cristian Aguirre Montes, architect and technology transformation leader with more than 20 years working with global organizations and brands. Exciclo brings that experience directly to businesses in the region.",
    },
    hero: {
      eyebrow: "About Exciclo",
      titleLead: "Experience built",
      titleAccent: "at enterprise scale.",
      paragraphs: [
        "I'm Cristian Aguirre Montes, an architect and technology transformation leader with more than 20 years working with global organizations and brands.",
        "I've led teams, architectures and transformations across Europe, Latin America and other markets, from building technology centers to digital platforms used by thousands of stores.",
      ],
      ctaPrimary: "Book a conversation",
      ctaSecondary: "See the cases",
    },
    imageAlt: "Cristian Aguirre Montes, founder of Exciclo",
    story: {
      eyebrow: "The track record",
      title: "From a technology center in Málaga to businesses across the region.",
      paragraphs: [
        "I led a technology center in Málaga serving brands such as Ray-Ban and Versace. At Valtech I led the first 100% Latin American MACH platform, for Comex in Mexico.",
        "Projects I've worked on include Ray-Ban, Versace, Persol, Sunglass Hut and Comex.",
        "I founded Exciclo so businesses in the region could reach that same level of experience without waiting months or paying large-consultancy rates. No unnecessary layers. No interchangeable teams. Straight to the experience the problem calls for.",
      ],
    },
    statsLabel: "Built at enterprise scale",
    stats: [
      { value: "20+", label: "years leading technology" },
      { value: "5", label: "continents with delivered projects" },
      { value: "6,500", label: "stores on a single platform" },
      { value: "2025", label: "Team of the Year, Valtech Global Awards" },
    ],
  },
};

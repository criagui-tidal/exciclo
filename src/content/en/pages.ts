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
      ctaPrimary: "Request a conversation",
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
      title: "Cases · Exciclo projects and the founder's track record",
      description:
        "Exciclo's AI prototypes and proofs of concept, and twenty years of the founder's projects for Comex — PPG, Luxottica, Kering, Unit4 and iVcardo: architecture, digital commerce, AI agents and engineering teams.",
    },
    hero: {
      eyebrow: "Cases",
      titleLead: "Technology delivered",
      titleAccent: "at enterprise scale.",
      paragraphs: [
        "We keep two things apart that are best not mixed: what Exciclo has built since 2025, and the projects its founder led before, as an employee or consultant of other companies. Each case names the organisation, the dates and the role held.",
        "Scale matters: what you learn sustaining a large operation is exactly what prevents costly mistakes in a mid-sized one.",
      ],
      ctaPrimary: "Request a conversation",
    },
    readMore: "Read the case",
    scaleLabel: "The scale",
    roleLabel: "Role",
    kindLabels: {
      exciclo: "Exciclo project",
      prior: "Founder's track record",
    },
    groups: {
      exciclo: {
        title: "Exciclo projects",
        lead: "Prototypes, proofs of concept and in-house products built by Exciclo since 2025. We state the real status of each one.",
      },
      prior: {
        title: "Founder's track record",
        lead: "Projects led by Cristian Aguirre Montes before Exciclo, inside other organisations. They are not Exciclo contracts; they are the experience Exciclo applies today.",
      },
    },
    items: [
      // ── Exciclo projects
      {
        slug: "agentsforce" as const,
        kind: "exciclo" as const,
        status: "Proof of concept with a client",
        client: "AgentsForce · in-house product",
        org: "Exciclo",
        period: "2025 – present",
        role: "Architecture and development",
        title: "AI agents run by the business, on its own infrastructure.",
        summary:
          "A console that lets business teams put AI agents to work without depending on a third-party platform: data and execution stay on the client's infrastructure. The proof of concept is live with a real client, serving customers over WhatsApp Business.",
        scale: [
          { value: "1", label: "real client in pilot" },
          { value: "WhatsApp", label: "service channel" },
          { value: "Own", label: "client infrastructure" },
        ],
        tech: ["Claude API", "MCP", "Python", "FastAPI", "Supabase", "Twilio"],
        hasPage: false,
      },
      {
        slug: "asistente-rag" as const,
        kind: "exciclo" as const,
        status: "Prototype",
        client: "Assistant over company content",
        org: "Exciclo",
        period: "2025 – present",
        role: "Architecture and development",
        title: "Sourced answers over the company's own documents.",
        summary:
          "An assistant that reads SharePoint content and answers by citing the document each answer comes from. It covers the whole path: ingestion, embeddings, vector retrieval and answers with references the user can check.",
        scale: [
          { value: "SharePoint", label: "content source" },
          { value: "RAG", label: "architecture" },
          { value: "Cited", label: "answers with their source" },
        ],
        tech: ["Claude API", "Embeddings", "Vector retrieval", "Python"],
        hasPage: false,
      },
      {
        slug: "promociones" as const,
        kind: "exciclo" as const,
        status: "Proof of concept",
        client: "Digital commerce client",
        org: "Exciclo",
        period: "2025",
        role: "Solution architect",
        title: "Promotions applied in real time, with no manual step.",
        summary:
          "A headless Shopify storefront that evaluates the cart and customer context against an external rules engine (Talon.One) and applies the right promotion on the spot, via API.",
        scale: [
          { value: "Real time", label: "rule evaluation" },
          { value: "Headless", label: "storefront" },
          { value: "0", label: "manual steps" },
        ],
        tech: ["Shopify", "Talon.One", "Next.js", "APIs"],
        hasPage: false,
      },
      {
        slug: "agentos" as const,
        kind: "exciclo" as const,
        status: "In design · open source",
        client: "AgentOS · in-house product",
        org: "Exciclo",
        period: "2025 – present",
        role: "Architecture",
        title: "An open platform to orchestrate agents in the enterprise.",
        summary:
          "An open-source agent orchestration platform, organised around capabilities. Every architecture decision is documented and justified before it is built.",
        scale: [
          { value: "14", label: "architecture decisions (ADRs)" },
          { value: "Open", label: "source" },
        ],
        tech: ["Python", "FastAPI", "Multi-agent", "MCP"],
        hasPage: false,
      },

      // ── Founder's track record
      {
        slug: "comex" as const,
        kind: "prior" as const,
        client: "Comex — PPG",
        org: "Valtech",
        period: "2023 – 2026",
        role: "Solution architect",
        title: "Modernising commerce at enterprise scale.",
        summary:
          "The first MACH platform built 100% in Latin America. After discovery with the business, the recommendation was commercetools and event-driven pricing instead of batch processing. MVP in six months and Valtech's global Team of the Year in 2025.",
        scale: [
          { value: "8M+", label: "prices managed" },
          { value: "6,500", label: "stores" },
          { value: "6 months", label: "to MVP" },
          { value: "2025", label: "Team of the Year, Valtech" },
        ],
        tech: ["commercetools", "AWS", "Event-driven", "GraphQL", "MACH"],
        hasPage: true,
      },
      {
        slug: "agente-despliegues" as const,
        kind: "prior" as const,
        client: "Global enterprise client",
        org: "Valtech",
        period: "2023 – 2026",
        role: "Design and production rollout",
        title: "An AI agent that prepares every release to production.",
        summary:
          "An agent on AWS Bedrock that supports production deployments: it checks the release, handles promotion between environments and drafts the go/no-go summary. No production action happens without human approval.",
        scale: [
          { value: "Bedrock", label: "in production" },
          { value: "Go/no-go", label: "summary per release" },
          { value: "Human", label: "approval before every release" },
        ],
        tech: ["AWS Bedrock", "Serverless", "CI/CD", "Human-in-the-loop"],
        hasPage: false,
      },
      {
        slug: "adopcion-ia" as const,
        kind: "prior" as const,
        client: "Global enterprise client",
        org: "Valtech",
        period: "2023 – 2026",
        role: "Programme creator and lead",
        title: "From curiosity to AI adoption across teams.",
        summary:
          "Valtech's first AI Day at a major global client, followed by mentoring engineers and architects on generative AI and coding agents, and by guidelines for using it safely: data handling, review of AI-generated code and approval flows.",
        scale: [
          { value: "1st", label: "Valtech AI Day at the client" },
          { value: "5", label: "countries mentored" },
          { value: "Guidelines", label: "for safe AI use" },
        ],
        tech: ["Generative AI", "Coding agents", "AI governance", "Mentoring"],
        hasPage: false,
      },
      {
        slug: "ivcardo" as const,
        kind: "prior" as const,
        client: "iVcardo · mobility",
        org: "iVcardo",
        period: "2022 – 2023",
        role: "Engineering manager and technical lead",
        title: "From fragile platform to acquired product in one year.",
        summary:
          "A fragmented, low-reliability mobility platform became acquisition-ready, and the acquisition closed successfully. An inherited team of 30 engineers was reorganised, with new agile processes and architecture standards, and ownership of planning, estimation and budget.",
        scale: [
          { value: "1 year", label: "to acquisition-ready" },
          { value: "30", label: "engineers" },
          { value: "20M", label: "trips a month" },
          { value: "5", label: "continents" },
        ],
        tech: ["C#", ".NET", "Azure", "Microservices", "GDS integration"],
        hasPage: false,
      },
      {
        slug: "unit4" as const,
        kind: "prior" as const,
        client: "Unit4 · enterprise software",
        org: "Unit4",
        period: "2020 – 2022",
        role: "Senior architect and team lead",
        title: "A global customer community on Azure.",
        summary:
          "Owner of the company's global community platform and its cloud-native Azure architecture. Salesforce and ServiceNow integration that cut customer-service operating costs. Full lifecycle: architecture, development, DevOps and Scrum.",
        scale: [
          { value: "20,000+", label: "users" },
          { value: "Azure", label: "cloud-native architecture" },
          { value: "2", label: "key integrations (Salesforce, ServiceNow)" },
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
        title: "Two technology centres serving global brands.",
        summary:
          "Co-founded and ran two delivery centres, in Málaga and Mauritius, providing continuous service to global fashion and eyewear brands with distributed teams.",
        scale: [
          { value: "2", label: "delivery centres" },
          { value: "12", label: "engineers in Spain" },
          { value: "10", label: "engineers in Mauritius" },
          { value: "5", label: "global brands" },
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
        role: "Architect",
        title: "A luxury group's product data, in a single flow.",
        summary:
          "Architecture of Kering's product-data integration layer on AWS: .NET Core services feeding Magento commerce with the brands' catalogue information.",
        scale: [
          { value: "AWS", label: "platform" },
          { value: "Magento", label: "commerce" },
        ],
        tech: [".NET Core", "AWS", "Magento", "Integration"],
        hasPage: false,
      },
      {
        slug: "mailicon" as const,
        kind: "prior" as const,
        client: "Mailicon",
        org: "Neticon",
        period: "2015 – 2020",
        role: "Design and architecture",
        title: "Personalised omnichannel messaging, at scale and GDPR-compliant.",
        summary:
          "An omnichannel engagement platform sending more than a hundred million personalised emails a year, GDPR-compliant. Twilio published it as a case study.",
        scale: [
          { value: "100M+", label: "emails a year" },
          { value: "GDPR", label: "compliant" },
          { value: "Twilio", label: "case study" },
        ],
        tech: ["SendGrid", "Twilio", ".NET", "AWS"],
        hasPage: false,
      },
      {
        slug: "rayban" as const,
        kind: "prior" as const,
        client: "Luxottica · Ray-Ban",
        org: "Neticon, consultant to Luxottica",
        period: "2011 – 2020",
        role: "Technical architect",
        title: "Personalised product, connected to the factory.",
        summary:
          "Architecture and development of the custom PIM, integrated with SAP factory data, behind Ray-Ban's product personalisation. It helped make digital the brand's primary sales channel.",
        scale: [
          { value: "SAP", label: "factory data integrated" },
          { value: "PIM", label: "custom-built" },
          { value: "9 years", label: "of engagement" },
        ],
        tech: ["C#", ".NET", "PIM", "SAP", "Product configurator"],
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
        "The first MACH platform built 100% in Latin America: commercetools, event-driven pricing, 8M+ prices and 6,500 stores, with an MVP in six months. Experience of Exciclo's founder as solution architect at Valtech.",
    },
    eyebrow: "Case · Comex — PPG",
    title: "From technology complexity to enterprise platform.",
    sections: [
      {
        label: "The context",
        body: "Comex, PPG's paint brand in Mexico, needed to evolve its digital commerce without stopping an operation of 6,500 stores, more than eight million prices and around 8,000 colour combinations. The transition could not interrupt sales.",
      },
      {
        label: "The role",
        body: "Solution architect on the project, at Valtech (2023 – 2026). I led discovery with the business owners, wrote the high-level design, took part in building the backend and reviewed code.",
      },
      {
        label: "The decisions",
        body: "We recommended commercetools as the commerce core and an event-driven pricing model instead of batch loads, so a price change reaches all 6,500 stores without waiting for the next load. The backend runs on AWS (Fargate and serverless) with GraphQL / Apollo as the API layer, following MACH principles: decoupled services, APIs as contracts and independent deployment per domain.",
      },
      {
        label: "The result",
        body: "The first MACH platform built 100% in Latin America, with an MVP in six months. The team received Valtech's global Team of the Year award in 2025.",
      },
    ],
    scaleLabel: "The scale",
    scale: [
      { value: "8M+", label: "prices managed" },
      { value: "6,500", label: "stores" },
      { value: "8,000", label: "colour combinations" },
      { value: "6 months", label: "to MVP" },
    ],
    techLabel: "Technology",
    tech: ["commercetools", "AWS Fargate", "Serverless", "Event-driven", "GraphQL · Apollo", "MACH"],
    closing: {
      title: "Your operation doesn't need this size to need this judgment.",
      body: "The decisions that hold up a 6,500-store platform are the same ones that keep a mid-sized operation from getting stuck three years from now.",
      cta: "Request a conversation",
    },
    backLabel: "All cases",
    provenance:
      "Founder's track record · Valtech · 2023 – 2026 · Solution architect. Delivered before Exciclo; not an Exciclo contract.",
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
    founderTitle: "Founder & Principal Architect",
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
      ctaPrimary: "Request a conversation",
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

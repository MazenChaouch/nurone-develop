export interface LabService {
  title: string;
  description: string;
  techStack: string[];
  highlight?: boolean;
}

export interface LabFAQ {
  question: string;
  answer: string;
}

export interface LabProcessStep {
  title: string;
  subtitle: string;
  bullets: string[];
  bottomNote: string;
  cta: string;
}

export interface LabProcess {
  headline: string;
  subline: string;
  steps: LabProcessStep[];
  calloutLabel: string;
  calloutText: string;
}

export interface LabWhoForCard {
  title: string;
  description: string;
}

export interface LabData {
  meta?: {
    nextLabPath: string | null;
  };
  id: string;
  entrance: string;
  name: string;
  hero: {
    eyebrow: string;
    headline: string;
    subline: string;
    cta: string;
    stats: { value: string; label: string }[];
  };
  whoFor: {
    pill: string;
    headline: string;
    subline: string;
    cards: LabWhoForCard[];
  };
  services: {
    pill: string;
    headline: string;
    subline: string;
    items: LabService[];
  };
  process: LabProcess;
  faq: {
    pill: string;
    headline: string;
    subline: string;
    items: LabFAQ[];
  };
  finalCTA: {
    headline: string;
    rightText: string;
    cta: string;
    microline: string;
  };
}

export const FOUNDATION: LabData = {
  meta: {
    nextLabPath: "/labs/scale",
  },
  id: "foundation",
  entrance: "Entrance 01",
  name: "Foundation Lab",
  hero: {
    eyebrow: "Entrance 01",
    headline: "Foundation Lab",
    subline:
      "For founders with an idea, deep expertise, a rough prototype, or a fragile MVP.\nWe turn early ambition into the first serious version of the product: clear scope, clean architecture, real user flows, and a foundation ready for users, clients, or investors.",
    cta: "Request Foundation Access",
    stats: [
      { value: "72h", label: "Prototype Sprint" },
      { value: "Free", label: "MVP Code Review" },
      { value: "100%", label: "Code Ownership" },
    ],
  },
  whoFor: {
    pill: "Founder Signal",
    headline: "You're not too early. You're just missing the first real version.",
    subline:
      "Foundation is for ambitious founders who already see the opportunity — but need the product clarity, technical foundation, and execution team to make it real.",
    cards: [
      {
        title: "You have the insight, but not the product.",
        description: "You know the problem, the market, or the workflow better than anyone. What's missing is the first version people can actually see, use, and believe in.",
      },
      {
        title: "Your prototype works, but you don't trust it.",
        description: "Lovable, Cursor, Claude, Bubble, or a freelancer got you moving. Now the product needs real foundations before users, clients, or investors expose every shortcut.",
      },
      {
        title: "You're tired of almost launching.",
        description: 'Too many ideas die in decks, messy demos, unfinished builds, or "80% done" products. Foundation is where we turn the noise into something real enough to ship.',
      },
    ],
  },
  services: {
    pill: "Services",
    headline: "What we build at the Foundation stage",
    subline:
      "We take the idea, prototype, or fragile MVP and turn it into the first serious version of the business — clear enough to sell, strong enough to launch, and clean enough to scale.",
    items: [
      {
        title: "Product Blueprint",
        description:
          "We turn the idea into a product that can actually be built. Users, core flows, must-have features, monetization logic, technical scope, and the shortest path to a first version that makes sense.",
        techStack: ["Figma", "Notion", "Miro", "Linear"],
      },
      {
        title: "72h Prototype Sprint",
        description:
          "We make the opportunity visible before you invest deeper. In 72h, we turn your idea or expertise into a clickable prototype that shows the product, the flow, and the business potential.",
        techStack: ["Figma", "Framer", "Spline", "Lovable"],
      },
      {
        title: "MVP Build",
        description:
          "We build the first serious version of your product. Real screens, real data, authentication, dashboards, core workflows, and launch-ready logic — not a fragile demo pretending to be a business.",
        techStack: ["Next.js", "React", "Node.js", "Supabase"],
        highlight: true,
      },
      {
        title: "Backend & Data Foundation",
        description:
          "This is where early products usually break. We structure the database, APIs, permissions, storage, user roles, and business logic so the product can handle real users without collapsing.",
        techStack: ["PostgreSQL", "Supabase", "Prisma", "Firebase"],
      },
      {
        title: "Vibe-Code Rescue",
        description:
          "If your MVP was built with AI, no-code, freelancers, or fast prototype tools, we separate what is useful from what is dangerous. Then we rebuild the parts that need real foundations.",
        techStack: ["Lovable", "Cursor", "Bubble", "Claude"],
      },
      {
        title: "Launch Readiness",
        description:
          "Before you show the product to users, clients, or investors, we secure the essentials: onboarding, payments, emails, analytics, error tracking, deployment, security basics, and ownership documentation.",
        techStack: ["Stripe", "Resend", "PostHog", "Sentry", "Vercel"],
      },
      {
        title: "Product Experience & Launch Design",
        description:
          "We make the first version feel real, credible, and worth believing in. Premium UI, clean onboarding, landing page direction, clickable flows, and product screens that don't feel like AI slop or a cheap MVP.",
        techStack: ["Figma", "Framer", "Spline", "Rive"],
      },
    ],
  },
  process: {
    headline: "How Foundation works",
    subline: "We remove the risk first. Then you choose the way to build.",
    steps: [
      {
        title: "Free Start",
        subtitle: "Before we build, we show you the right path.",
        bullets: [
          "Idea or expertise → 72h prototype sprint",
          "Existing MVP → free code review",
          "You get a clear build plan before committing",
        ],
        bottomNote:
          "No pressure. No vague proposal. Just the truth about what should happen next.",
        cta: "Request Foundation Access",
      },
      {
        title: "Scoped Build",
        subtitle: "Best when the first version can be clearly defined.",
        bullets: [
          "Fixed scope",
          "Fixed timeline",
          "Fixed price",
          "We deliver until the agreed scope is done",
        ],
        bottomNote:
          "If we underestimate the work, we don't make it your problem. We finish what we agreed to build.",
        cta: "Build The First Version",
      },
      {
        title: "Fractional Team",
        subtitle: "Best when the product needs flexible execution.",
        bullets: [
          "Team selected around your project",
          "Starts at €25/hour for junior build support",
          "Scale into senior dev, AI, UX/UI, or product talent",
          "Tracked hours and weekly task logs",
        ],
        bottomNote:
          "Start lean. Add firepower only when the product needs it. Replace talent in 72h if the fit is not right.",
        cta: "Start With A Team",
      },
    ],
    calloutLabel: "Free Prototype Sprint / MVP Code Review",
    calloutText:
      "Idea stage? We prototype the first signal. Already built something? We review it and tell you what to keep, fix, rebuild, or ignore.",
  },
  faq: {
    pill: "FAQ",
    headline: "Questions before Foundation.",
    subline:
      "Everything you need to know before turning an idea, prototype, or fragile MVP into the first serious version of the product.",
    items: [
      {
        question: "I only have an idea. Can I still request access?",
        answer:
          "Yes. Foundation is built for founders who see the opportunity before the product exists. If the idea has a real market, strong expertise, or a clear business angle behind it, we can help you turn it into a prototype, scope, and build plan.",
      },
      {
        question: "Is the 72h prototype really free?",
        answer:
          "Yes, for selected projects. The goal is simple: make the idea visible before you overinvest. You get a first product direction, clickable flow, and a clearer decision on what deserves to be built next.",
      },
      {
        question: "What if I already built something with Lovable, Cursor, Bubble, no-code, or freelancers?",
        answer:
          "That is exactly why Foundation exists. We review what you have, identify what is useful, what is fragile, and what should be rebuilt before real users, clients, or investors expose the shortcuts.",
      },
      {
        question: "Do you rebuild everything from scratch?",
        answer:
          "No. We don't rebuild for the sake of rebuilding. We keep what is worth keeping, fix what can be fixed, and rebuild only what creates risk for launch, security, scalability, or user experience.",
      },
      {
        question: "What do I get after the free review or prototype?",
        answer:
          "You get a clear recommendation: what to build, what to fix, what to ignore, and which engagement model makes sense. Sometimes that means a scoped build. Sometimes it means a fractional team. Sometimes it means waiting before building more.",
      },
      {
        question: "What is the difference between Scoped Build and Fractional Team?",
        answer:
          "Scoped Build is best when the first version can be clearly defined: fixed scope, fixed timeline, fixed price. Fractional Team is best when the product needs flexible execution, evolving scope, or different talents over time.",
      },
      {
        question: "How does the hourly team model work?",
        answer:
          "We select the team based on the project need. It can start lean with junior build support from €25/hour, then scale into senior engineering, AI, UX/UI, product, or DevOps talent when needed. Hours are tracked and you receive weekly task logs.",
      },
      {
        question: "Do I own the code?",
        answer:
          "Yes. You own the code, designs, assets, documentation, workflows, and product foundation we build. No lock-in. No hostage situation. No dependency by design.",
      },
      {
        question: "What happens if the scope was underestimated?",
        answer:
          "For a scoped build, we finish the agreed scope. We don't make our estimation mistake your problem. The goal is to remove risk, not create another agency nightmare.",
      },
      {
        question: "Do you accept every Foundation project?",
        answer:
          "No. Foundation is selective because early builds need focus, founder commitment, and a real opportunity behind them. If we don't believe we can create serious leverage, we'll tell you directly.",
      },
    ],
  },
  finalCTA: {
    headline: "Your idea deserves more than a demo.\nBuild the foundation behind it.",
    rightText:
      "Whether you have a raw idea, a rough prototype, or a fragile MVP, we'll show you what to build, what to fix, and how to move toward launch.",
    cta: "Request Foundation Access",
    microline: "We work where we believe we can create serious leverage.",
  },
};

export const SCALE: LabData = {
  meta: {
    nextLabPath: "/labs/operations",
  },
  id: "scale",
  entrance: "Entrance 02",
  name: "Scale Lab",
  hero: {
    eyebrow: "Entrance 02",
    headline: "Scale Lab",
    subline:
      "For founders and teams with users, revenue, traction, or a product already in motion.\nWe turn validated products into scalable systems: stronger architecture, cleaner execution, AI-native workflows, and the technical control needed to grow without breaking what already works.",
    cta: "Request Scale Access",
    stats: [
      { value: "Free", label: "Scale Diagnosis" },
      { value: "Weekly", label: "Execution Logs" },
      { value: "100%", label: "System Ownership" },
    ],
  },
  whoFor: {
    pill: "Scale Signal",
    headline: "Your product works. Now it needs to survive growth.",
    subline:
      "Scale is for founders and teams who already proved there is demand — but now need the infrastructure, AI leverage, and execution system to move faster without losing control.",
    cards: [
      {
        title: "The product is growing, but the system feels fragile.",
        description: "Users are active. Revenue may already be there. But every new feature, bug, integration, or spike in usage feels heavier than it should. Growth is exposing what the early build was never designed to carry.",
      },
      {
        title: "You want AI leverage, not AI chaos.",
        description: "You don't need a random chatbot added on top of your product. You need AI agents, automations, data flows, and workflows designed around your real business logic, so the system becomes smarter without becoming messy.",
      },
      {
        title: "Your team is shipping, but not at the speed the market demands.",
        description: "Roadmaps slow down. Refactors never end. Developers lose time inside legacy decisions. Scale is where we bring architecture, senior execution, and AI-augmented delivery back into one controlled system.",
      },
    ],
  },
  services: {
    pill: "Services",
    headline: "What we build at the Scale stage",
    subline:
      "We strengthen what already works, remove what slows you down, and build the technical and AI layer your product needs to scale with speed, control, and revenue pressure.",
    items: [
      {
        title: "Architecture & Codebase Diagnosis",
        description:
          "We inspect the product like operators, not spectators. Architecture, database, APIs, frontend, backend, security, DevOps, cost, and delivery bottlenecks — then we show what to fix first, what to ignore, and what could break under growth.",
        techStack: ["GitHub", "SonarQube", "Sentry", "PostHog"],
      },
      {
        title: "Refactor & Technical Hardening",
        description:
          "We clean the parts of the system that slow delivery or create risk. Code structure, critical flows, permissions, APIs, backend logic, testing, and stability — without rebuilding everything just to look busy.",
        techStack: ["TypeScript", "Node.js", "PostgreSQL", "Jest"],
      },
      {
        title: "Cloud, DevOps & Observability",
        description:
          "Scaling is not just code. We set up the deployment, environments, monitoring, logging, CI/CD, infrastructure, backups, and alerts so the team can ship faster and know what is happening when the product is under pressure.",
        techStack: ["AWS", "Docker", "GitHub Actions", "Terraform"],
        highlight: true,
      },
      {
        title: "AI & Agentic Workflows",
        description:
          "We design AI features that actually belong inside the product. Agents, LLM workflows, automation loops, data context, prompts, memory, actions, and guardrails — built to create leverage, not AI slop.",
        techStack: ["OpenAI", "Anthropic", "LangChain", "Pinecone"],
      },
      {
        title: "Performance & Cost Optimization",
        description:
          "We reduce the hidden drag inside the system: slow pages, expensive queries, wasteful AI calls, cloud costs, database pressure, and workflows that burn time. The goal is simple: more speed, less waste, better margins.",
        techStack: ["Redis", "PostgreSQL", "Vercel", "Datadog"],
      },
      {
        title: "Feature Delivery System",
        description:
          "We help you keep building while the system improves. New features, integrations, dashboards, AI modules, internal tools, migrations, and product upgrades — shipped with weekly visibility instead of endless roadmap fog.",
        techStack: ["Linear", "Jira", "Figma", "GitHub"],
      },
      {
        title: "SaaS UX/UI Rebuild",
        description:
          "We redesign the parts of the product that slow adoption, confuse users, or make the business look smaller than it is. Dashboards, onboarding, product flows, pricing pages, and conversion screens rebuilt with premium clarity.",
        techStack: ["Figma", "Framer", "Spline", "PostHog"],
      },
    ],
  },
  process: {
    headline: "How Scale works",
    subline: "We diagnose the system first. Then you choose the way to scale.",
    steps: [
      {
        title: "Scale Diagnosis",
        subtitle: "Before we touch the system, we find the real bottleneck.",
        bullets: [
          "We review your product, codebase, stack, and architecture",
          "We identify technical debt, delivery friction, AI opportunities, and scaling risks",
          "You get a clear scale plan before committing",
        ],
        bottomNote:
          'No vague audit. No "rebuild everything". Just the highest-leverage moves first.',
        cta: "Request Scale Access",
      },
      {
        title: "Scoped Scale Sprint",
        subtitle: "Best when the bottleneck is clear and needs focused execution.",
        bullets: [
          "Fixed scope",
          "Fixed timeline",
          "Fixed price",
          "We deliver until the agreed scope is done",
        ],
        bottomNote:
          "For refactors, migrations, AI features, performance fixes, DevOps hardening, or critical product upgrades.",
        cta: "Start A Scale Sprint",
      },
      {
        title: "Fractional CTO Team",
        subtitle: "Best when scaling needs continuous technical leadership and execution.",
        bullets: [
          "Team selected around your product and roadmap",
          "Starts at €25/hour for build support",
          "Scale into senior dev, DevOps, AI, UX/UI, or product talent",
          "Tracked hours, weekly task logs, and technical leadership",
        ],
        bottomNote:
          "Start with the capacity you need. Add senior firepower only when the system demands it. Replace talent in 72h if the fit is not right.",
        cta: "Scale With A Team",
      },
    ],
    calloutLabel: "Free Scale Diagnosis",
    calloutText:
      "We review your product, architecture, delivery flow, AI opportunities, and growth bottlenecks — then show you what to fix, optimize, automate, or rebuild first.",
  },
  faq: {
    pill: "FAQ",
    headline: "Questions before Scale.",
    subline:
      "Everything you need to know before turning a working product into a scalable technical and AI-powered system.",
    items: [
      {
        question: "When should we enter the Scale Lab?",
        answer:
          "Scale is for products that already have users, revenue, traction, or serious usage pressure. If your product works but delivery is slowing, bugs are increasing, AI features feel unclear, or the system feels risky to grow, this is the right Lab.",
      },
      {
        question: "What is included in the free Scale Diagnosis?",
        answer:
          "We review your product, architecture, codebase, infrastructure, delivery flow, and AI opportunities. Then we tell you what should be fixed, optimized, automated, migrated, or ignored before you invest in more development.",
      },
      {
        question: "Do you always refactor everything?",
        answer:
          "No. Refactoring without business logic is waste. We only refactor what blocks speed, creates risk, increases cost, weakens security, or makes future growth harder.",
      },
      {
        question: "Can you help us add AI features to an existing product?",
        answer:
          "Yes. We design AI features around your real product logic: agents, workflows, prompts, data context, memory, automations, and guardrails. The goal is useful AI leverage, not a generic AI layer added for decoration.",
      },
      {
        question: "Can you migrate us from a weak stack to a scalable one?",
        answer:
          "Yes. We can plan and execute migrations across backend, database, cloud, frontend, authentication, infrastructure, or AI workflows. The priority is to reduce risk while keeping the business moving.",
      },
      {
        question: "What is the difference between a Scoped Scale Sprint and a Fractional CTO Team?",
        answer:
          "A Scoped Scale Sprint is best when the bottleneck is clear: refactor, AI module, migration, DevOps, performance, or a specific product upgrade. A Fractional CTO Team is better when the roadmap is ongoing and you need continuous architecture, execution, and technical leadership.",
      },
      {
        question: "Can you work with our existing developers?",
        answer:
          "Yes. We can lead, support, review, or plug into your existing team. We can also bring additional engineers, AI talent, DevOps, UX/UI, or product support when the team needs more execution capacity.",
      },
      {
        question: "How does the hourly team model work?",
        answer:
          "We select the team based on your current product needs. It can start with build support from €25/hour, then scale into senior engineering, DevOps, AI, UX/UI, or product talent. Every hour is tracked and you receive weekly task logs.",
      },
      {
        question: "Do we keep ownership of the code and infrastructure?",
        answer:
          "Yes. You keep ownership of the code, architecture, documentation, workflows, infrastructure setup, and systems we build or improve. No lock-in. No dependency by design.",
      },
      {
        question: "Do you accept every Scale project?",
        answer:
          "No. Scale requires real traction, a serious business, or a product with clear potential. If we don't believe we can create technical or revenue leverage, we'll tell you directly.",
      },
    ],
  },
  finalCTA: {
    headline: "Your product already proved demand.\nNow build the system that can carry growth.",
    rightText:
      "Whether your codebase is slowing down, AI feels unclear, or your team needs senior execution, we'll show you what to fix, automate, optimize, or scale first.",
    cta: "Request Scale Access",
    microline: "We work where we believe we can create serious leverage.",
  },
};

export const OPERATIONS: LabData = {
  meta: {
    nextLabPath: "/labs/foundation",
  },
  id: "operations",
  entrance: "Entrance 03",
  name: "Operations Lab",
  hero: {
    eyebrow: "Entrance 03",
    headline: "Operations Lab",
    subline:
      "For companies running on too many tools, manual workflows, scattered data, or systems that no longer match how the business actually works.\nWe turn operational chaos into custom internal systems: AI agents, automations, dashboards, integrations, and workflows built around your real process.",
    cta: "Request Operations Access",
    stats: [
      { value: "Free", label: "Workflow Prototype" },
      { value: "Weekly", label: "Execution Logs" },
      { value: "100%", label: "System Ownership" },
    ],
  },
  whoFor: {
    pill: "Operations Signal",
    headline: "Your business runs. But the system behind it is too heavy.",
    subline:
      "Operations is for companies that already have activity, clients, teams, and revenue — but lose speed because their internal workflows are scattered across tools that were never built for them.",
    cards: [
      {
        title: "Your team became the system.",
        description: "People copy data between tools, chase updates, fix mistakes manually, and repeat the same tasks every week. The business works because humans are holding the process together.",
      },
      {
        title: "You pay for tools that still don't fit.",
        description: "CRMs, spreadsheets, dashboards, forms, documents, automations, project tools, AI subscriptions — everything exists, but nothing feels like one clean operating system designed for your company.",
      },
      {
        title: "You want AI leverage, but your workflows are not ready.",
        description: "AI cannot create serious leverage on top of messy data, unclear processes, and disconnected tools. Operations is where we clean the workflow, connect the systems, and build the agentic layer properly.",
      },
    ],
  },
  services: {
    pill: "Services",
    headline: "What we build at the Operations stage",
    subline:
      "We remove the operational drag, connect what should work together, and build internal systems that help your team move faster with less manual work, less tool waste, and more AI leverage.",
    items: [
      {
        title: "Workflow Intelligence Map",
        description:
          "We map how work actually moves inside your company: tools, approvals, handoffs, data, repetitive tasks, bottlenecks, and hidden manual work. Then we show what to automate, rebuild, connect, or remove first.",
        techStack: ["Miro", "Notion", "Airtable", "Linear"],
      },
      {
        title: "Custom Internal Tools",
        description:
          "We build the tools your team wished existed: portals, dashboards, CRMs, admin panels, approval systems, task flows, client spaces, and internal apps designed around your real workflow, not generic SaaS logic.",
        techStack: ["Retool", "Appsmith", "Next.js", "Supabase"],
      },
      {
        title: "AI Agents & Automations",
        description:
          "We design AI agents and automations that execute real work: lead routing, document processing, reporting, follow-ups, enrichment, task creation, data cleanup, alerts, and workflow decisions with human control where needed.",
        techStack: ["OpenAI", "Anthropic", "n8n", "Make"],
        highlight: true,
      },
      {
        title: "Tool Stack Replacement",
        description:
          "If you are paying for tools that overlap, slow the team down, or still require manual work, we rebuild the useful parts into a cleaner internal system that fits your company and reduces operational waste.",
        techStack: ["Airtable", "HubSpot", "Notion", "PostgreSQL"],
      },
      {
        title: "Integrations & Data Sync",
        description:
          "We connect your systems so information stops living in isolated tools. CRM, finance, documents, forms, email, calendar, databases, dashboards, and AI workflows finally speak the same operational language.",
        techStack: ["Zapier", "n8n", "APIs", "Webhooks"],
      },
      {
        title: "Operating Dashboards",
        description:
          "We give leadership visibility without asking teams to prepare reports manually. Live dashboards, KPIs, pipeline views, workload tracking, alerts, and decision screens built from the real data of the business.",
        techStack: ["Metabase", "Power BI", "BigQuery", "PostHog"],
      },
      {
        title: "Internal UX & Workflow Design",
        description:
          "We design internal tools your team can actually use. Admin panels, dashboards, approval flows, portals, and operational screens built with clarity, speed, and adoption in mind — not another ugly back-office system.",
        techStack: ["Figma", "Retool", "Appsmith", "Metabase"],
      },
    ],
  },
  process: {
    headline: "How Operations works",
    subline: "We expose the operational waste first. Then we build the system that removes it.",
    steps: [
      {
        title: "Workflow Prototype",
        subtitle: "Before we rebuild the system, we show you the leverage point.",
        bullets: [
          "We map your current tools, workflows, and manual tasks",
          "We identify what should be automated, connected, or replaced",
          "You get a prototype or automation plan before committing",
        ],
        bottomNote:
          "No abstract consulting. We show the operational move that can save time, reduce waste, or unlock AI leverage first.",
        cta: "Request Operations Access",
      },
      {
        title: "Scoped Ops Build",
        subtitle: "Best when the workflow problem is clear and needs a real system.",
        bullets: [
          "Fixed scope",
          "Fixed timeline",
          "Fixed price",
          "We deliver until the agreed system is done",
        ],
        bottomNote:
          "For internal tools, dashboards, automations, integrations, approval flows, reporting systems, or SaaS stack replacement.",
        cta: "Build The System",
      },
      {
        title: "Fractional Ops Team",
        subtitle: "Best when operations need continuous automation and improvement.",
        bullets: [
          "Team selected around your workflows",
          "Starts at €25/hour for automation support",
          "Scale into AI, data, backend, UX/UI, or product talent",
          "Tracked hours, weekly task logs, and full visibility",
        ],
        bottomNote:
          "Start with one workflow. Add firepower only when the system proves leverage. Replace talent in 72h if the fit is not right.",
        cta: "Start With A Team",
      },
    ],
    calloutLabel: "Free Workflow Prototype",
    calloutText:
      "We review your workflows, tools, repetitive tasks, and AI opportunities — then prototype the internal system or automation that would create the fastest leverage.",
  },
  faq: {
    pill: "FAQ",
    headline: "Questions before Operations.",
    subline:
      "Everything you need to know before turning scattered tools, manual workflows, and disconnected AI experiments into a real internal operating system.",
    items: [
      {
        question: "When should we enter the Operations Lab?",
        answer:
          "Operations is for companies that already run, sell, deliver, or manage teams — but lose time because the workflow is too manual, too fragmented, or too dependent on disconnected tools. If your team is doing the same work twice, copying data manually, or building workarounds every week, this is the right Lab.",
      },
      {
        question: "What is included in the free Workflow Prototype?",
        answer:
          "We review your current tools, processes, repetitive tasks, reporting, data flows, and AI opportunities. Then we show you the internal tool, automation, dashboard, or agentic workflow that could create the fastest operational leverage.",
      },
      {
        question: "Can you replace tools we already pay for?",
        answer:
          "Yes, when it makes sense. We don't replace tools just to rebuild everything. We identify which tools are useful, which ones overlap, and which workflows would be better handled by a custom internal system.",
      },
      {
        question: "Can you connect our existing tools instead of rebuilding?",
        answer:
          "Yes. Sometimes the best move is not a new tool. It is connecting the tools you already use with APIs, automations, data syncs, dashboards, and AI workflows so the business runs with less manual work.",
      },
      {
        question: "Can you build AI agents for our operations?",
        answer:
          "Yes. But we don't drop AI agents into chaos. We first understand the workflow, data, rules, exceptions, and control points. Then we build agents that help execute real tasks with the right level of human approval.",
      },
      {
        question: "What kind of internal tools can you build?",
        answer:
          "Client portals, admin panels, dashboards, CRM-like systems, approval workflows, reporting systems, document automation, lead routing, operational command centers, task management flows, and custom tools designed around your exact process.",
      },
      {
        question: "What is the difference between a Scoped Ops Build and a Fractional Ops Team?",
        answer:
          "A Scoped Ops Build is best when the system is clearly defined: one dashboard, one automation, one internal tool, one integration flow. A Fractional Ops Team is better when you want continuous improvement across multiple workflows, tools, and departments.",
      },
      {
        question: "Can you work with our internal team?",
        answer:
          "Yes. We can work with founders, operations leaders, sales teams, finance teams, HR teams, developers, or existing vendors. Our job is to reduce operational friction, not create another layer to manage.",
      },
      {
        question: "Who owns the tools and automations you build?",
        answer:
          "You do. You own the internal tools, automations, workflows, documentation, and systems we build. No lock-in. No dependency by design.",
      },
      {
        question: "Do you accept every Operations project?",
        answer:
          "No. Operations work only makes sense when there is real friction, real volume, or real cost behind the workflow. If the leverage is not strong enough, we'll tell you directly.",
      },
    ],
  },
  finalCTA: {
    headline: "Stop forcing your team to work around the tools.\nBuild the system your business actually needs.",
    rightText:
      "Whether your workflows are manual, your tools are scattered, or your AI layer feels disconnected, we'll show you what to automate, connect, rebuild, or remove first.",
    cta: "Request Operations Access",
    microline: "We work where we believe we can create serious leverage.",
  },
};

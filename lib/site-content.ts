export const SITE_URL = "https://syberspacesolutions.live";

export type Service = {
  slug: string;
  number: string;
  name: string;
  navName: string;
  eyebrow: string;
  description: string;
  hero: string;
  problems: string[];
  deliverables: string[];
  capabilities: string[];
  process: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  tone: "navy" | "teal" | "stone" | "blue" | "ink";
};

export const services: Service[] = [
  {
    slug: "it-consulting",
    number: "01",
    name: "IT Consulting & Digital Transformation",
    navName: "IT Consulting",
    eyebrow: "Clarity before complexity",
    description: "Make better technology decisions with a practical roadmap grounded in your operations, budget, and growth priorities.",
    hero: "Turn technology decisions into a clear business plan.",
    problems: ["Unclear technology priorities", "Manual and fragmented operations", "Legacy systems slowing the business", "Technology spend without a coherent roadmap"],
    deliverables: ["Technology and workflow assessment", "Digital transformation roadmap", "Solution and vendor evaluation", "Architecture and implementation planning", "Change and adoption guidance"],
    capabilities: ["Technology strategy", "Process mapping", "Systems architecture", "Vendor selection", "Digital operations"],
    process: [
      { title: "Understand", text: "We learn how the business works, where friction sits, and what success needs to look like." },
      { title: "Prioritise", text: "We separate urgent fixes from longer-term opportunities and assess effort, risk, and value." },
      { title: "Roadmap", text: "You receive a practical sequence of decisions, projects, and measurable checkpoints." },
      { title: "Deliver", text: "We can guide your team, coordinate partners, or implement the agreed solution directly." },
    ],
    faqs: [
      { question: "Do we need to know which technology we want?", answer: "No. The engagement begins with the business problem. We evaluate appropriate options only after understanding your goals, constraints, and current systems." },
      { question: "Can you work with our existing team or vendors?", answer: "Yes. We can act as an independent adviser, collaborate with your internal team, or take responsibility for delivery where that is the better fit." },
    ],
    tone: "navy",
  },
  {
    slug: "software-development",
    number: "02",
    name: "Custom Software Development",
    navName: "Software Development",
    eyebrow: "Built around the way you work",
    description: "Design and build dependable websites, platforms, internal tools, and integrations that support real operating needs.",
    hero: "Software designed for the work your business actually does.",
    problems: ["Off-the-shelf tools do not fit", "Disconnected platforms create duplicate work", "A digital product needs experienced delivery", "An existing application is difficult to maintain or scale"],
    deliverables: ["Product discovery and technical specification", "Web and mobile product development", "Internal business tools and portals", "API and third-party integrations", "Modernisation and ongoing engineering support"],
    capabilities: ["Product strategy", "UX and interface design", "Web applications", "API development", "Quality assurance"],
    process: [
      { title: "Define", text: "We turn the business case into a focused product scope, user journeys, and delivery plan." },
      { title: "Design", text: "Flows and interfaces are tested before engineering effort is committed." },
      { title: "Build", text: "We deliver in reviewable increments with clear technical decisions and quality checks." },
      { title: "Evolve", text: "After launch, we monitor, maintain, and improve the product as needs change." },
    ],
    faqs: [
      { question: "Can you improve an existing product?", answer: "Yes. We can assess an existing codebase, stabilise it, modernise selected areas, or plan a phased rebuild without disrupting essential operations." },
      { question: "How do you estimate a custom build?", answer: "We first clarify the users, workflows, integrations, and risks. We then provide a scoped delivery approach rather than a price based on assumptions." },
    ],
    tone: "teal",
  },
  {
    slug: "ai-automation",
    number: "03",
    name: "AI Consulting & Automation",
    navName: "AI & Automation",
    eyebrow: "Useful automation, responsibly applied",
    description: "Find and implement sensible opportunities for AI, customer support automation, data workflows, and operational efficiency.",
    hero: "Apply AI where it can create practical, measurable value.",
    problems: ["Repetitive work consumes team capacity", "Customer enquiries are slow or inconsistent", "Data is difficult to clean or use", "AI opportunities are unclear or surrounded by hype"],
    deliverables: ["AI readiness and opportunity assessment", "Customer support and lead-capture assistants", "Workflow and reporting automation", "Data extraction, cleaning, and analysis", "Governance, monitoring, and human handoff design"],
    capabilities: ["AI strategy", "Workflow automation", "Conversational systems", "Data engineering", "Human-in-the-loop operations"],
    process: [
      { title: "Assess", text: "We identify repetitive, decision-heavy, or customer-facing work that may benefit from automation." },
      { title: "Validate", text: "A focused prototype tests usefulness, data readiness, and operational risk." },
      { title: "Integrate", text: "The solution connects to the tools and channels your team already uses." },
      { title: "Monitor", text: "We establish oversight, escalation paths, and improvements based on real usage." },
    ],
    faqs: [
      { question: "Do we have to replace our current software?", answer: "Usually not. We prioritise integrations with your website, CRM, spreadsheets, messaging channels, and internal tools where that is reliable and cost-effective." },
      { question: "Can a human take over from an automated assistant?", answer: "Yes. We design clear handoff paths to your team through supported chat, email, phone, CRM, or messaging workflows." },
    ],
    tone: "stone",
  },
  {
    slug: "cloud-infrastructure",
    number: "04",
    name: "Cloud & IT Infrastructure",
    navName: "Cloud & Infrastructure",
    eyebrow: "A dependable foundation for growth",
    description: "Plan, improve, and operate secure cloud environments and business technology infrastructure without unnecessary complexity.",
    hero: "Infrastructure that stays reliable as the business grows.",
    problems: ["Systems are unreliable or difficult to recover", "Cloud costs and responsibilities are unclear", "A growing product needs a stronger foundation", "Deployments and environments are inconsistent"],
    deliverables: ["Infrastructure and cloud assessment", "Cloud architecture and migration planning", "Deployment and environment automation", "Monitoring, backup, and recovery design", "Performance and cost optimisation"],
    capabilities: ["Cloud architecture", "DevOps", "Reliability", "Observability", "Business continuity"],
    process: [
      { title: "Audit", text: "We document the current environment, dependencies, costs, and operational risks." },
      { title: "Architect", text: "The target design balances reliability, security, performance, and maintainability." },
      { title: "Migrate", text: "Changes are phased, tested, and documented to reduce disruption." },
      { title: "Operate", text: "Monitoring, recovery procedures, and ownership are made clear for day-to-day use." },
    ],
    faqs: [
      { question: "Can you work with our current hosting provider?", answer: "Yes. We begin with your present environment and recommend a change only when it provides a clear operational or commercial benefit." },
      { question: "Do you provide ongoing infrastructure support?", answer: "Yes. Ongoing monitoring and support can be scoped after the initial assessment or implementation." },
    ],
    tone: "blue",
  },
  {
    slug: "technical-support",
    number: "05",
    name: "Technical Support & Maintenance",
    navName: "Support & Maintenance",
    eyebrow: "Steady support after launch",
    description: "Keep websites, applications, integrations, and essential business systems healthy with responsive technical support.",
    hero: "Reliable technical support for the systems your business depends on.",
    problems: ["Small issues repeatedly interrupt operations", "A website or application lacks clear ownership", "Updates create avoidable risk", "The business needs technical help without a full internal team"],
    deliverables: ["Application and website maintenance", "Incident triage and issue resolution", "Updates, testing, and release support", "Performance and uptime monitoring", "Technical documentation and advisory support"],
    capabilities: ["Application support", "Preventive maintenance", "Incident response", "Release management", "Technical advisory"],
    process: [
      { title: "Onboard", text: "We review the systems, access, known issues, and business-critical dependencies." },
      { title: "Stabilise", text: "Immediate risks and recurring problems are documented and prioritised." },
      { title: "Maintain", text: "Routine updates, monitoring, and requests follow an agreed support process." },
      { title: "Improve", text: "We recommend focused changes that reduce incidents and make the system easier to own." },
    ],
    faqs: [
      { question: "Can you maintain software built by another team?", answer: "Yes, subject to an initial technical review. We first establish the condition of the system, access requirements, and any immediate risks." },
      { question: "Is support available as a one-off service?", answer: "We can scope a defined repair or improvement project. Recurring maintenance is recommended where a system needs ongoing monitoring and updates." },
    ],
    tone: "ink",
  },
];

export const products = [
  { slug: "launchpad", name: "Launchpad", label: "Small-business initiative", description: "A focused route to a credible first online presence for selected early-stage businesses.", href: "/products/launchpad", accent: "#D77A2A" },
  { slug: "website-sprint", name: "Website Sprint", label: "Campaign offer", description: "A structured website package for businesses ready to improve how they show up and convert online.", href: "/products/website-sprint", accent: "#008E85" },
  { slug: "tailors", name: "Tailors", label: "Industry campaign", description: "A practical digital growth offer created specifically for fashion designers and tailoring businesses.", href: "/products/tailors", accent: "#6852A8" },
] as const;

export const work = [
  { title: "Customer support operations", type: "AI & automation", summary: "A website assistant and human handoff workflow built to answer common questions and capture serious enquiries.", href: "/services/ai-automation" },
  { title: "Instagram-to-orders workflow", type: "Campaign system", summary: "A focused enquiry funnel designed around the way social-first businesses receive and qualify customer interest.", href: "/instagram-to-orders" },
  { title: "Business Launchpad", type: "Digital presence", summary: "A defined one-page website initiative for selected small businesses that are ready to establish a credible online presence.", href: "/products/launchpad" },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

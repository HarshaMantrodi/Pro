export const SITE = {
  name: "PROVARD",
  tagline: "Strategize. Create. Connect.",
  url: "https://provard.com",
  description:
    "PROVARD helps brands scale using Digital Marketing, Media Production, AI Automation, Cloud Solutions and Software Development.",
  phone: "+91 99801 87738",
  phone2: "+91 78291 49794",
  whatsapp: "https://wa.me/919980187738",
  email: "hello@provard.com",
  address: "Hubli, Karnataka - 580020, India",
  socials: {
    facebook: "https://facebook.com/provard",
    instagram: "https://instagram.com/provard",
    linkedin: "https://linkedin.com/company/provard",
    twitter: "https://x.com/provard",
    youtube: "https://youtube.com/@provard",
  },
};

export const BUILDER = {
  name: "Harsha S Mantrodi",
  role: "GenAI / LLM Engineer · MLOps Engineer",
  bio: "AI/ML engineer specialising in Generative AI, LLM engineering and RAG pipelines — building production-grade AI systems with LangChain, Qdrant, FastAPI and GPT-4o, deployed on Docker, Kubernetes and AWS.",
  email: "harshamantrodi2515@gmail.com",
  phone: "+91 78291 49794",
  website: "https://harshamantrodi.vercel.app",
  github: "https://github.com/HarshaMantrodi",
  linkedin: "https://www.linkedin.com/in/harsha-mantrodi-ml-do",
  skills: ["LangChain", "RAG", "Qdrant", "GPT-4o", "FastAPI", "SDXL LoRA", "Docker", "Kubernetes", "AWS", "CI/CD"],
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services", dropdown: true },
  { label: "Projects", href: "#projects" },
  { label: "Case Studies", href: "#results" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES = [
  {
    id: "media-production",
    title: "Media Production",
    description:
      "Cinematic photography, videography and post-production that tell your brand story and captivate your audience.",
    items: ["Photography", "Videography", "Editing"],
    icon: "camera",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description:
      "Data-driven campaigns across search and social that boost visibility, engagement and conversions.",
    items: ["SEO", "Google Ads", "Social Media"],
    icon: "megaphone",
  },
  {
    id: "ai-automation-cloud",
    title: "AI Automation & Cloud",
    description:
      "Intelligent automation and cloud infrastructure that save time, cut costs and streamline operations.",
    items: ["Machine Learning", "Cloud", "AI Agents", "Automation"],
    icon: "bot",
  },
  {
    id: "technology-development",
    title: "Technology & Development",
    description:
      "High-performance websites, mobile apps and software with pixel-perfect UI/UX that converts.",
    items: ["Web Development", "App Development", "Software", "UI/UX"],
    icon: "code",
  },
  {
    id: "brand-strategy",
    title: "Brand Strategy",
    description:
      "Distinctive branding, content systems and market positioning that make your business unforgettable.",
    items: ["Branding", "Content", "Positioning"],
    icon: "pentool",
  },
  {
    id: "research-strategy",
    title: "Research & Strategy",
    description:
      "Deep analytics, market research and business strategy that turn insight into competitive advantage.",
    items: ["Analytics", "Business Strategy", "Market Research"],
    icon: "trending",
  },
  {
    id: "data-visualisation",
    title: "Data Visualisation & Dashboards",
    description:
      "Interactive dashboards and visual analytics that turn raw data into decisions you can act on at a glance.",
    items: ["Dashboard Building", "Power BI", "Reporting", "Data Storytelling"],
    icon: "dashboard",
  },
];

export const STATS = [
  { value: 300, suffix: "+", label: "Projects Completed" },
  { value: 150, suffix: "+", label: "Happy Clients" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 7, suffix: "+", label: "Years of Experience" },
];

export const CLIENTS = [
  "Hexaware",
  "Enix",
  "Wave",
  "Zootout",
  "Peppy",
  "POSH",
  "Nexora",
  "Bluepeak",
  "Orbitix",
  "Craftly",
];

export const RESULTS = [
  { value: 300, prefix: "+", suffix: "%", label: "Increase in Lead Generation", trend: [12, 18, 16, 28, 34, 46, 62, 80] },
  { value: 250, prefix: "+", suffix: "%", label: "Growth in Website Traffic", trend: [10, 14, 22, 20, 32, 44, 58, 72] },
  { value: 180, prefix: "+", suffix: "%", label: "Boost in ROI", trend: [8, 16, 14, 26, 30, 42, 50, 66] },
  { value: 70, prefix: "-", suffix: "%", label: "Reduction in Manual Work", trend: [80, 72, 66, 54, 44, 36, 28, 22] },
];

export const PROJECTS = [
  {
    name: "MycoZen",
    category: "E-Commerce",
    description:
      "E-commerce website for a premium wellness brand offering mushroom-based products. Modern, fast and conversion-first.",
    tech: ["Next.js", "WooCommerce", "Stripe"],
    gradient: "from-emerald-500 via-teal-600 to-cyan-700",
    href: "#",
  },
  {
    name: "Skytoz",
    category: "Travel Platform",
    description:
      "Travel and tour booking platform with dynamic packages, secure booking and effortless navigation for travelers.",
    tech: ["React", "Node.js", "MongoDB"],
    gradient: "from-blue-600 via-indigo-600 to-violet-700",
    href: "#",
  },
  {
    name: "Healthcare CRM",
    category: "SaaS Product",
    description:
      "Patient-relationship platform with appointment automation, smart reminders and HIPAA-grade data handling.",
    tech: ["Next.js", "PostgreSQL", "AWS"],
    gradient: "from-sky-500 via-blue-600 to-indigo-700",
    href: "#",
  },
  {
    name: "School ERP",
    category: "EdTech System",
    description:
      "End-to-end school management suite — admissions, attendance, fees and parent communication in one dashboard.",
    tech: ["React", "Python", "Docker"],
    gradient: "from-amber-500 via-orange-600 to-rose-600",
    href: "#",
  },
  {
    name: "AI Support Chatbot",
    category: "AI Automation",
    description:
      "LLM-powered support agent resolving 80% of tickets automatically with seamless human handoff.",
    tech: ["Claude", "n8n", "OpenAI"],
    gradient: "from-violet-600 via-purple-600 to-fuchsia-700",
    href: "#",
  },
  {
    name: "StyleKart",
    category: "E-Commerce App",
    description:
      "Fashion commerce app with AI-driven recommendations, one-tap checkout and real-time order tracking.",
    tech: ["React Native", "Shopify", "Firebase"],
    gradient: "from-rose-500 via-pink-600 to-purple-700",
    href: "#",
  },
];

export const PROCESS = [
  { step: "01", title: "Discover", description: "We immerse ourselves in your business, goals and challenges.", icon: "search" },
  { step: "02", title: "Research", description: "Market, audience and competitor analysis to ground every decision.", icon: "lightbulb" },
  { step: "03", title: "Strategy", description: "A custom roadmap engineered around your growth targets.", icon: "target" },
  { step: "04", title: "Design", description: "Engaging UI/UX and brand visuals that align with your identity.", icon: "pentool" },
  { step: "05", title: "Development", description: "Scalable, high-performance builds with clean, tested code.", icon: "code" },
  { step: "06", title: "Launch", description: "Rigorous QA, deployment and continuous optimization for growth.", icon: "rocket" },
];

export const TECH_STACK = [
  "React", "Next.js", "Node.js", "Python", "TensorFlow", "Docker", "AWS",
  "Google Cloud", "OpenAI", "Claude", "n8n", "Meta Ads", "Google Ads",
  "WordPress", "Shopify",
];

export const TESTIMONIALS = [
  {
    quote:
      "PROVARD delivered an outstanding website that increased our leads by over 60%. Highly professional and result-oriented team!",
    name: "Rohan Mehta",
    role: "CEO, Enix Solutions",
    initials: "RM",
  },
  {
    quote:
      "Their digital marketing strategy took our brand to the next level. We saw incredible growth in traffic and conversions.",
    name: "Priya Sharma",
    role: "Marketing Head, Wave",
    initials: "PS",
  },
  {
    quote:
      "AI automation by PROVARD reduced our manual work by 70%. Amazing work and a great support team!",
    name: "Amit Verma",
    role: "COO, Hexaware",
    initials: "AV",
  },
  {
    quote:
      "From strategy to launch, the team moved fast without compromising quality. Our new platform outperforms every benchmark we set.",
    name: "Sneha Kulkarni",
    role: "Founder, Zootout",
    initials: "SK",
  },
];

export const FAQS = [
  {
    q: "What services does PROVARD offer?",
    a: "We are a full-stack digital agency covering media production, digital marketing, AI automation & cloud, web & app development, brand strategy, and market research — everything a brand needs to scale under one roof.",
  },
  {
    q: "How long does a typical project take?",
    a: "A marketing campaign can launch within 1–2 weeks, a website typically takes 3–6 weeks, and larger products like CRMs or mobile apps run 8–16 weeks. We share a detailed timeline before any work begins.",
  },
  {
    q: "Do you work with startups or only established brands?",
    a: "Both. We have packages tailored for early-stage startups as well as enterprise engagements — over 150 clients ranging from local businesses in Karnataka to national brands.",
  },
  {
    q: "How does AI automation actually help my business?",
    a: "We build automations that handle repetitive work — lead follow-ups, support tickets, reporting, data entry — using tools like Claude, OpenAI and n8n. Our clients see up to 70% reduction in manual work.",
  },
  {
    q: "What does pricing look like?",
    a: "Every engagement is scoped to your goals. After a free consultation we provide a transparent, fixed-scope proposal — no hidden costs, no surprise invoices.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. Every project includes a post-launch support window, and we offer ongoing retainers for maintenance, optimization and growth marketing.",
  },
];

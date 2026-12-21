import type { Project, ProjectCategory } from "@/types/portfolio";

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Full Stack & ERP",
  "AI & Tools",
  "E-Commerce",
  "Automation & Integrations",
] as const;

/**
 * Portfolio Projects Registry
 * ---------------------------------------------------------------------------
 * To add a new project in the future, append a new object to `projectsData`.
 * It will automatically appear in:
 *   - The homepage Projects showcase & category/tech filters
 *   - The Cmd+K Command Palette search
 *   - Its own dedicated route at `/projects/<slug>`
 *   - `sitemap.xml`
 *
 * Template:
 * {
 *   slug: "my-new-project",
 *   title: "My New Project",
 *   subtitle: "Short tagline",
 *   category: "Full Stack & ERP", // "Full Stack & ERP" | "AI & Tools" | "E-Commerce" | "Automation & Integrations"
 *   status: "Completed",          // "Completed" | "In Progress"
 *   featured: true,
 *   year: "2026",
 *   role: "Full Stack Developer",
 *   summary: "One-line card summary.",
 *   description: "Longer overview shown on the detail modal & /projects/[slug] page.",
 *   highlights: ["Key engineering contribution 1", "Key engineering contribution 2"],
 *   techStack: ["Next.js", "TypeScript", "PostgreSQL"],
 *   image: "/images/my_new_project.png", // Optional — falls back to a styled card preview
 *   liveUrl: "https://example.com",       // Optional
 *   githubUrl: "https://github.com/...",  // Optional
 * }
 */
export const projectsData: Project[] = [
  {
    slug: "enterprise-erp-platform",
    title: "Enterprise ERP Platform",
    subtitle: "Enterprise Resource Planning Application",
    category: "Full Stack & ERP",
    status: "In Progress",
    featured: true,
    year: "2026",
    role: "Full Stack Web Developer",
    summary:
    "Multi-module ERP spanning Sales, CRM, Procurement, Service, Support, Inventory, Warehouse, Accounting, and Settings.",
    description:
      "Contributed to a comprehensive enterprise ERP platform covering end-to-end business operations across Sales, CRM, Procurement, Service, Support, Inventory, Warehouse, Accounting, and system settings. Designed reusable business workflow interfaces including complex forms, filterable data tables, validation pipelines, and multi-step approval workflows.",
    highlights: [
      "Contributed to core enterprise modules covering Sales, CRM, Procurement, Service, Support, Inventory, Warehouse, Accounting, and Settings.",
      "Built high-density business workflow interfaces including dynamic forms, server-filtered data tables, validation, and approval flows.",
      "Implemented scalable REST API integrations with NestJS, Node.js, and PostgreSQL.",
    ],
    techStack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "REST APIs",
    ],
    image: "/images/enterprise_erp.svg",
    liveUrl: "",
    githubUrl: "",
  },
  {
    slug: "chatterfox",
    title: "ChatterFox",
    subtitle: "Shopify App & WhatsApp Campaign Platform",
    category: "Full Stack & ERP",
    status: "In Progress",
    featured: true,
    year: "2025-2026",
    role: "Full Stack Web Developer",
    summary:
      "Shopify application and standalone WhatsApp campaign management platform with Make, n8n, and WooCommerce integrations.",
    description:
      "A modern web application for enhanced communication and collaboration, powering a Shopify app and standalone WhatsApp campaign management platform. Built bulk WhatsApp campaign creation, team management, responsive layouts, and ecosystem integrations including a Make app, an n8n community node, and a WooCommerce plugin to automate WhatsApp messaging.",
    highlights: [
      "Developed frontend features for a Shopify application and standalone WhatsApp campaign management platform, including bulk campaign creation and team management.",
      "Built reusable components, responsive layouts, and interactive interfaces connecting the UI with real-time platform capabilities.",
      "Developed ChatterFox integrations — including a Make app, an n8n community node, and a WooCommerce plugin — to automate WhatsApp messaging.",
    ],
    techStack: [
      "React",
      "Next.js",
      "NestJS",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Redis",
    ],
    image: "/images/chatterfox_dashboard.png",
    liveUrl: "https://app.chatterfox.co/",
    githubUrl: "",
  },
  {
    slug: "educloud-systems",
    title: "EduCloud Systems",
    subtitle: "Multi-Tenant School ERP SaaS Platform",
    category: "Full Stack & ERP",
    status: "In Progress",
    featured: true,
    year: "2026",
    role: "Full Stack Developer",
    summary:
      "Multi-tenant School ERP SaaS with NestJS backend, Next.js portals, tenant isolation, RBAC, Prisma, Redis, and BullMQ.",
    description:
      "Developed a multi-tenant School ERP SaaS platform architected with a NestJS backend and Next.js portals using React.js, TypeScript, PostgreSQL, Prisma, Redis, and BullMQ. Enforced strict tenant isolation, authentication, and role-based access control across academics, examinations, fee management, school operations, and audit monitoring.",
    highlights: [
      "Engineered a multi-tenant School ERP architecture with NestJS, PostgreSQL, Prisma ORM, Redis, and BullMQ background queues.",
      "Implemented tenant isolation, authentication, and granular role-based access control (RBAC) across Next.js portals.",
      "Built core operational modules covering academics, examinations, fee management, school operations, and audit monitoring.",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "NestJS",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
    ],
    image: "/images/educloud_systems.svg",
    liveUrl: "https://educloud-school-web.vercel.app",
    githubUrl: "",
  },
  {
    slug: "component-builder",
    title: "Component Builder",
    subtitle: "AI-Powered React.js UI Playground",
    category: "AI & Tools",
    status: "Completed",
    featured: true,
    year: "2026",
    role: "Creator & Full Stack Developer",
    summary:
      "AI-powered React.js TSX component generator using Next.js 16, React 19, shadcn/ui, Gemini API, CodeMirror, and live preview.",
    description:
      "Built an AI-powered React.js component generator using Next.js 16, React.js 19, TypeScript, Tailwind CSS, and shadcn/ui, integrating the Gemini API to generate and refine TSX components from natural-language prompts. Features an interactive workspace with a CodeMirror editor, live sandboxed preview, iterative chat-based refinement, and localStorage component history.",
    highlights: [
      "Integrated the Gemini API to generate and iteratively refine production-style TSX components from natural-language prompts.",
      "Built an interactive coding workspace combining a CodeMirror editor, live sandboxed preview, and chat-based refinement loop.",
      "Implemented localStorage-backed component history for saving, inspecting, and reusing generated UI components.",
    ],
    techStack: [
      "Next.js 16",
      "React.js 19",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Gemini API",
      "CodeMirror",
    ],
    image: "/images/component_builder.png",
    liveUrl: "https://component-builder-app.netlify.app",
    githubUrl: "https://github.com/Dhruvin-3/component-builder",
  },
  {
    slug: "design-radiator",
    title: "Design Radiator",
    subtitle: "Custom Shopify Storefront Experience",
    category: "E-Commerce",
    status: "Completed",
    featured: true,
    year: "2024",
    role: "Web Developer",
    summary:
      "Customized Shopify storefront layouts, modular sections, and UI enhancements tailored for responsive shopping UX.",
    description:
      "Customized Shopify storefront layouts and pages to align with project design requirements, emphasizing responsive design and a consistent user experience. Built modular storefront sections, UI enhancements, and content customization to improve store usability and the overall shopping journey.",
    highlights: [
      "Customized Shopify storefront layouts and pages to match design specifications across desktop and mobile viewports.",
      "Built reusable storefront sections, UI enhancements, and flexible content customization blocks to elevate shopping usability.",
    ],
    techStack: ["React.js", "Next.js", "Shopify", "Tailwind CSS"],
    image: "/images/design_radiator.svg",
    liveUrl: "https://www.design-radiator.eu",
    githubUrl: "",
  },
  {
    slug: "crawford-packaging",
    title: "Crawford Packaging",
    subtitle: "B2B BigCommerce Stencil Storefront",
    category: "E-Commerce",
    status: "Completed",
    featured: true,
    year: "2024",
    role: "Junior Web Developer",
    summary:
      "Custom theme development and functionality enhancements for B2B BigCommerce e-commerce storefronts.",
    description:
      "Custom theme development and functionality enhancements for Shopify and WordPress/BigCommerce e-commerce stores. Improved user experience, storefront responsiveness, and conversion flows on BigCommerce Stencil.",
    highlights: [
      "Delivered custom BigCommerce Stencil theme templates and B2B storefront UI enhancements.",
      "Improved navigation clarity, responsive layout consistency, and conversion-focused product pages.",
    ],
    techStack: ["BigCommerce", "Stencil", "JavaScript", "HTML5", "CSS3"],
    image: "/images/crawford_packaging.png",
    liveUrl: "https://crawford-packaging-b2b-sandbox-1.mybigcommerce.com/",
    githubUrl: "",
  },
  {
    slug: "prostar-industries",
    title: "ProStar Industries",
    subtitle: "Modular BigCommerce Widget Storefront",
    category: "E-Commerce",
    status: "Completed",
    featured: true,
    year: "2024",
    role: "Junior Web Developer",
    summary:
      "Flexible BigCommerce Widget Builder home and CMS pages designed for effortless non-technical content updates.",
    description:
      "Used BigCommerce Widget Builder to set up flexible sections that can be updated or customized easily without needing to touch code every time. Built the Home Page and several CMS pages, focusing on an attractive, future-proof design that adapts to new requirements without major rework.",
    highlights: [
      "Implemented flexible, merchant-editable sections using BigCommerce Widget Builder.",
      "Built the Home Page and multiple CMS pages optimized for maintainability and future scalability.",
    ],
    techStack: ["BigCommerce", "Stencil", "JavaScript", "HTML5", "CSS3"],
    image: "/images/prostar_industries.png",
    liveUrl: "https://prostar-industries-sandbox.mybigcommerce.com/",
    githubUrl: "",
  },
  {
    slug: "laudpulse",
    title: "Laudpulse",
    subtitle: "BigCommerce Storefront & CMS Pages",
    category: "E-Commerce",
    status: "Completed",
    featured: true,
    year: "2024",
    role: "Junior Web Developer",
    summary:
      "Designed and developed the Home Page and CMS pages with dynamic BigCommerce Widget Builder sections.",
    description:
      "Designed and developed the Home Page and several CMS Pages, enhancing the website's visual appeal and usability. Implemented dynamic and customizable sections using the BigCommerce Widget Builder, simplifying content management for the client while focusing on functionality, scalability, and ease of maintenance.",
    highlights: [
      "Designed and built the Home Page and CMS pages to improve visual polish and browsing usability.",
      "Delivered dynamic Widget Builder components simplifying ongoing client content management.",
    ],
    techStack: ["BigCommerce", "Stencil", "JavaScript", "HTML5", "CSS3"],
    image: "/images/laudpulse.png",
    liveUrl: "https://laudpulse.com/",
    githubUrl: "",
  },
  {
    slug: "palomino-planters",
    title: "Palomino Planters",
    subtitle: "Custom Shopify Liquid Storefront",
    category: "E-Commerce",
    status: "Completed",
    featured: true,
    year: "2024",
    role: "Junior Web Developer",
    summary:
      "Custom Shopify Liquid sections, Home & CMS page enhancements, and QA bug resolution for smooth shopping UX.",
    description:
      "Developed and enhanced the Home Page and CMS Pages, along with creating custom Shopify sections, enabling the client to easily update and manage content across the website. Resolved bugs and addressed QA issues to ensure a smooth and error-free user experience.",
    highlights: [
      "Created custom Shopify Liquid sections enabling easy content updates across the storefront.",
      "Enhanced Home and CMS pages and resolved cross-browser QA issues for a seamless UX.",
    ],
    techStack: ["Shopify", "Liquid", "JavaScript", "HTML5", "CSS3"],
    image: "/images/palamino_planters.png",
    liveUrl:
      "https://palominoplanters.com/?_ab=0&_fd=0&_sc=1&preview_theme_id=169754689815",
    githubUrl: "",
  },
  {
    slug: "de-meubel-importeur",
    title: "De Meubel Importeur",
    subtitle: "Shopify E-Commerce Storefront",
    category: "E-Commerce",
    status: "Completed",
    featured: false,
    archived: true,
    year: "2024",
    role: "Junior Web Developer",
    summary:
      "Responsive Shopify storefront customization and layout implementation.",
    description:
      "Customized responsive Shopify storefront templates and front-end interactions for furniture retail.",
    highlights: [
      "Implemented responsive storefront styling and product browsing enhancements.",
    ],
    techStack: ["Shopify", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
    image: "/images/de_meubel_importeur.png",
    liveUrl: "https://www.demeubelimporteur.nl/",
    githubUrl: "",
  },
];

export function getVisibleProjects(): Project[] {
  return projectsData.filter((project) => !project.archived);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((project) => project.slug === slug);
}

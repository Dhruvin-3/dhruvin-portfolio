import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    description: "Core type-safe application languages across client and server.",
    items: ["JavaScript", "TypeScript"],
  },
  {
    id: "frontend",
    label: "Frontend",
    description: "Component architecture, responsive design systems, and state management.",
    items: ["React.js", "Next.js", "Tailwind CSS", "Zustand", "Shadcn/UI"],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    description: "Modular server services, business workflows, and third-party API bridges.",
    items: ["Node.js", "NestJS", "REST API Development", "API Integration"],
  },
  {
    id: "databases",
    label: "Databases & Cache",
    description: "Relational schemas, document stores, and high-speed caching/queues.",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Oracle", "Redis"],
  },
  {
    id: "ecommerce",
    label: "E-Commerce Platforms",
    description: "Custom storefronts, themes, widget builders, and platform apps.",
    items: ["Shopify", "BigCommerce", "WordPress", "Magento"],
  },
  {
    id: "automation",
    label: "Automation & Plugins",
    description: "Low-code workflow orchestration, custom nodes, and CMS extensions.",
    items: [
      "n8n",
      "Make",
      "Zapier",
      "Pabbly Connect",
      "WordPress Plugin Development",
    ],
  },
  {
    id: "devops",
    label: "Cloud & DevOps",
    description: "Containerized deployments, cloud infrastructure, and CI/CD pipelines.",
    items: [
      "AWS",
      "Google Cloud Platform (GCP)",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Jenkins",
    ],
  },
  {
    id: "vcs-testing",
    label: "Version Control & Testing",
    description: "Collaborative source control and API verification workflows.",
    items: ["Git", "GitHub", "GitLab", "Postman", "Echo API"],
  },
];

import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
} from "@/types/portfolio";

export const experiences: ExperienceItem[] = [
  {
    id: "evolution-infosystem",
    role: "Full Stack Web Developer",
    company: "Evolution Infosystem",
    period: "Apr 2025 – Present",
    location: "Rajkot, Gujarat, India",
    current: true,
    summary:
      "Architecting full-stack ERP modules, reusable frontend systems, REST APIs, and cross-platform workflow automations.",
    highlights: [
      "Develop and maintain web application features using React.js, Next.js, TypeScript, and Tailwind CSS, building reusable components, forms, data tables, and responsive interfaces.",
      "Contribute to ERP workflows across procurement, vendor management, inventory, and invoice processing, implementing backend functionality with Node.js, NestJS, and REST APIs backed by MySQL.",
      "Built automated workflows using n8n, Make, Zapier, and Pabbly Connect, and worked with WordPress plugins to connect applications and reduce manual steps.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "NestJS",
      "MySQL",
      "n8n",
      "Make",
      "Zapier",
      "Pabbly Connect",
    ],
  },
  {
    id: "techtic-technolabs",
    role: "Junior Web Developer",
    company: "Techtic Technolabs Pvt. Ltd.",
    period: "Feb 2024 – Mar 2025",
    location: "Ahmedabad, Gujarat, India",
    current: false,
    summary:
      "Delivered responsive, client-customized Shopify and BigCommerce storefronts with reusable dynamic theme sections.",
    highlights: [
      "Developed and customized Shopify and BigCommerce storefronts, creating responsive pages, reusable sections, and dynamic content components based on client requirements.",
      "Delivered three BigCommerce projects, resolving UI issues and supporting client-specific customization; gained practical exposure to Magento and BigCommerce development environments.",
    ],
    technologies: [
      "Shopify",
      "BigCommerce",
      "Stencil",
      "Liquid",
      "Magento",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],
  },
];

export const education: EducationItem[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    institution: "Marwadi University",
    period: "Aug 2022 – Apr 2024",
    score: "CGPA 8.64",
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Shipra College – Saurashtra University",
    period: "Jun 2019 – Apr 2022",
    score: "CGPA 8.72",
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "ibm-react",
    title: "Developing Frontend Apps with React",
    issuer: "IBM",
  },
  {
    id: "ec-council-mean",
    title: "Secure Full Stack MEAN Developer",
    issuer: "EC-Council",
  },
  {
    id: "aws-cloud-essentials",
    title: "AWS Cloud Technical Essentials",
    issuer: "AWS",
  },
];

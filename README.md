# Dhruvin Mehta — Developer Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, **Framer Motion**, and **React Hook Form + Zod**.

---

## Features

- **Modern Responsive UI**: Dark/light theme support via `next-themes`, subtle architectural grid backdrop, and motion-safe reveal animations.
- **Command Palette (`⌘K` / `Ctrl+K`)**: Instant navigation across sections, project search, email copy, resume download, and theme switching.
- **About, Education & Certifications**: Professional summary, MCA & BCA academic records, hackathon/quiz recognitions, and direct LinkedIn certifications link.
- **Interactive Skills Matrix**: Filterable across Languages, Frontend, Backend & APIs, Databases, E-Commerce Platforms, Automation & Plugins, Cloud & DevOps, and Testing. 
- **Extensible Projects Showcase**: Filter by category, status, or tech stack, open quick-view modals, or navigate to statically generated `/projects/[slug]` case-study pages.
- **Validated Contact Form**: Powered by `/api/contact` with Zod validation, honeypot spam protection, Resend email delivery, and `mailto:` fallback when `RESEND_API_KEY` is unset.
- **Quality & CI**: ESLint (`eslint-config-next`), TypeScript (`tsc --noEmit`), optional Git pre-commit hook (`.githooks/pre-commit`), and GitHub Actions CI (`.github/workflows/ci.yml`).

---

## How to Add More Projects in the Future

All projects live in a single typed file:

- [`src/data/projects.ts`](src/data/projects.ts)

### Steps
1. *(Optional)* Place your screenshot inside `public/images/` (e.g., `public/images/my_project.png`). If you omit `image`, a styled preview card is rendered automatically.
2. Open `src/data/projects.ts` and add a new object to `projectsData`:

```ts
{
  slug: "my-new-project",
  title: "My New Project",
  subtitle: "Short subtitle",
  category: "Full Stack & ERP", // "Full Stack & ERP" | "AI & Tools" | "E-Commerce" | "Automation & Integrations"
  status: "Completed",          // "Completed" | "In Progress"
  featured: true,
  year: "2026",
  role: "Full Stack Web Developer",
  summary: "Concise one-line card summary.",
  description: "Detailed overview displayed in the Quick View modal and case-study page.",
  highlights: [
    "Key contribution or metric 1",
    "Key contribution or metric 2",
  ],
  techStack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL"],
  image: "/images/my_project.png",
  liveUrl: "https://your-project-url.com",
  githubUrl: "https://github.com/Dhruvin-3/your-repo",
}
```

Adding this single entry automatically updates:
- The homepage **Featured Projects** grid and category/tech filters
- The **`⌘K` / `Ctrl+K`** Command Palette search
- A dedicated static case-study page at `/projects/my-new-project`
- `/sitemap.xml`

---

## Updating Profile, Skills, Experience & Resume

- **Profile, Social & LinkedIn Certifications Links**: `src/data/profile.ts`
- **Skills Categories**: `src/data/skills.ts`
- **Work Experience, Education & Certifications**: `src/data/experience.ts`
- **Resume PDF**: Replace `public/Resume_DhruvinMehta.pdf` with your latest PDF (keep the same filename or update `resumeUrl` in `src/data/profile.ts`).

---

## Contact Form & Environment Setup

Copy `.env.example` to `.env.local` and configure:

```env
RESEND_API_KEY=re_your_api_key
CONTACT_FROM_EMAIL="Portfolio Contact <onboarding@resend.dev>"
CONTACT_TO_EMAIL=dhruvinmehta003@gmail.com
NEXT_PUBLIC_SITE_URL=https://dhruvin-dev.vercel.app
```

- When `RESEND_API_KEY` is configured (locally in `.env.local` and in **Vercel → Settings → Environment Variables**), messages are sent directly via Resend.
- If `RESEND_API_KEY` is omitted, `/api/contact` validates the input and falls back to opening the visitor's email client (`mailto:`).

---

## Local Development & Verification

```bash
npm install        # Install dependencies (also configures Git hooks path)
npm run dev        # Start local Next.js dev server
npm run lint       # Run ESLint checks
npm run typecheck  # Run TypeScript compiler check
npm run build      # Create production Next.js build
npm run start      # Serve production build
```

To enable the pre-commit lint + typecheck hook manually if needed:

```bash
git config core.hooksPath .githooks
```

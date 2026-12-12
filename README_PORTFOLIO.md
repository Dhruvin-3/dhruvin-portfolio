# Dhruvin Mehta Portfolio — Maintenance & Extension Guide

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**.

---

## How to Add More Projects in the Future

All projects are managed from a single typed file:

- `src/data/projects.ts`

### Steps to Add a Project
1. *(Optional)* Place your project screenshot inside `public/images/` (e.g., `public/images/my_project.png`). If you omit `image`, the portfolio automatically renders a styled gradient card preview.
2. Open `src/data/projects.ts` and add a new object inside `projectsData`:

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

Adding that single object automatically updates:
- The homepage **Featured Projects** grid & category/tech search filters
- The **⌘K / Ctrl+K** Command Palette search
- A dedicated static page at `/projects/my-new-project`
- `sitemap.xml`

---

## Updating Profile, Skills, Experience & Resume

- **Profile & Contact Links**: `src/data/profile.ts`
- **Skills Categories**: `src/data/skills.ts`
- **Work Experience, Education & Certifications**: `src/data/experience.ts`
- **Resume PDF**: Replace `public/Resume_DhruvinMehta.pdf` with your latest PDF file (keep the exact filename or update `resumeUrl` in `src/data/profile.ts`).

---

## Live Contact Form Setup (Optional)

By default, `/api/contact` validates all submissions with Zod and falls back to opening the visitor's email client (`mailto:`) if no email API key is set.

To enable direct server-side email delivery via **Resend**:
1. Copy `.env.example` to `.env.local`
2. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL`

---

## Local Commands

```bash
npm run dev        # Start local Next.js dev server
npm run typecheck  # Verify TypeScript types
npm run build      # Create production Next.js build
npm run start      # Serve production build
```

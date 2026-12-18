import type { Metadata } from "next";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteShell } from "@/components/layout/site-shell";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || profile.website
  ),
  title: {
    default: `${profile.fullName} | ${profile.role}`,
    template: `%s | ${profile.fullName}`,
  },
  description: profile.summary,
  keywords: [
    "Dhruvin Mehta",
    "Full Stack Web Developer",
    "Next.js Developer",
    "React.js Developer",
    "NestJS",
    "TypeScript",
    "Shopify Developer",
    "BigCommerce",
    "ERP Developer",
  ],
  authors: [{ name: profile.fullName, url: profile.website }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profile.website,
    siteName: `${profile.fullName} Portfolio`,
    title: `${profile.fullName} — ${profile.role}`,
    description: profile.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} — ${profile.role}`,
    description: profile.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SiteShell>{children}</SiteShell>
          <Toaster
            richColors
            position="top-right"
            offset={{ top: 76, right: 20 }}
            mobileOffset={{ top: 72, right: 16 }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}

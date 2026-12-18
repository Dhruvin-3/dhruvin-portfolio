"use client";

import * as React from "react";
import { Navbar } from "@/components/layout/navbar";
import { CommandMenu } from "@/components/layout/command-menu";
import { Footer } from "@/components/layout/footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = React.useState(false);

  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

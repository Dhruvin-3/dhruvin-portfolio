"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Briefcase,
  Copy,
  FileDown,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  Moon,
  Sparkles,
  Sun,
  User,
} from "lucide-react";
import { toast } from "sonner";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { profile } from "@/data/profile";
import { getVisibleProjects } from "@/data/projects";

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandMenu({ open, onOpenChange }: CommandMenuProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const projects = React.useMemo(() => getVisibleProjects(), []);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const runAndClose = (fn: () => void) => {
    onOpenChange(false);
    fn();
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search sections, projects, or actions..." />
      <CommandList>
        <CommandEmpty>No matching results found.</CommandEmpty>

        <CommandGroup heading="Navigation">
          <CommandItem
            onSelect={() => runAndClose(() => router.push("/#about"))}
          >
            <User className="h-4 w-4 text-muted-foreground" />
            <span>About & Education</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runAndClose(() => router.push("/#skills"))}
          >
            <Sparkles className="h-4 w-4 text-muted-foreground" />
            <span>Skills & Stack</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runAndClose(() => router.push("/#experience"))}
          >
            <Briefcase className="h-4 w-4 text-muted-foreground" />
            <span>Work Experience</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runAndClose(() => router.push("/#projects"))}
          >
            <FolderGit2 className="h-4 w-4 text-muted-foreground" />
            <span>All Projects</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runAndClose(() => router.push("/#contact"))}
          >
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span>Contact Me</span>
          </CommandItem>
        </CommandGroup>

        <CommandGroup heading="Projects">
          {projects.map((project) => (
            <CommandItem
              key={project.slug}
              value={`${project.title} ${project.category} ${project.techStack.join(" ")}`}
              onSelect={() =>
                runAndClose(() => router.push(`/projects/${project.slug}`))
              }
            >
              <FolderGit2 className="h-4 w-4 text-primary" />
              <div className="flex flex-1 items-center justify-between gap-2">
                <span>{project.title}</span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {project.category}
                </span>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Quick Actions">
          <CommandItem
            onSelect={() =>
              runAndClose(() => {
                navigator.clipboard.writeText(profile.email);
                toast.success("Email copied to clipboard");
              })
            }
          >
            <Copy className="h-4 w-4 text-muted-foreground" />
            <span>Copy Email ({profile.email})</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAndClose(() => {
                const link = document.createElement("a");
                link.href = profile.resumeUrl;
                link.download = "Dhruvin_Mehta_Resume.pdf";
                link.click();
              })
            }
          >
            <FileDown className="h-4 w-4 text-muted-foreground" />
            <span>Download Resume PDF</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAndClose(() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              )
            }
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Moon className="h-4 w-4 text-muted-foreground" />
            )}
            <span>
              Switch to {resolvedTheme === "dark" ? "Light" : "Dark"} Theme
            </span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAndClose(() => window.open(profile.github, "_blank"))
            }
          >
            <Github className="h-4 w-4 text-muted-foreground" />
            <span>Open GitHub Profile</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAndClose(() => window.open(profile.linkedin, "_blank"))
            }
          >
            <Linkedin className="h-4 w-4 text-muted-foreground" />
            <span>Open LinkedIn Profile</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

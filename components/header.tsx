"use client";

import { CircleDot, GitBranch } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { Separator } from "@/components/ui/separator";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        {/* Logo + title */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center rounded-lg bg-primary p-1.5">
            <CircleDot className="size-4 text-primary-foreground" />
          </div>
          <div className="flex items-center gap-2">
            <h1 className="text-base font-semibold tracking-tight">
              Issue Triage
            </h1>
            <span className="hidden sm:inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
              v1.0
            </span>
          </div>
        </div>

        {/* Right side: github link + theme toggle */}
        <div className="flex items-center gap-1">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="GitHub"
          >
            <GitBranch className="size-4" />
          </a>
          <Separator orientation="vertical" className="mx-1 h-5" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

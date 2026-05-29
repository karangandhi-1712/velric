"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { IssueForm } from "@/components/issue-form";
import { ResultsPanel } from "@/components/results-panel";
import { classifyIssue } from "@/lib/classification";
import { calculatePriority } from "@/lib/priorityEngine";
import { generateResponse } from "@/lib/responseGenerator";
import { TriageResult } from "@/lib/types";

export default function Home() {
  const [result, setResult] = useState<TriageResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async (issueText: string) => {
    setIsAnalyzing(true);
    setResult(null);

    // Small delay so the loading animation feels natural
    // (in a real app this would be an API call)
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Run the triage pipeline
    const { category, confidence } = classifyIssue(issueText);
    const { score, reasoning } = calculatePriority(issueText);
    const draftResponse = generateResponse(category, score);

    setResult({
      category,
      priorityScore: score,
      priorityReasoning: reasoning,
      draftResponse,
      confidence,
    });

    setIsAnalyzing(false);
  };

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 space-y-8 px-4 py-8 sm:px-6">
        {/* Hero section */}
        <div className="space-y-2 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            GitHub Issue Triage
          </h2>
          <p className="mx-auto max-w-xl text-sm text-muted-foreground sm:text-base">
            Paste an issue description to automatically classify it, calculate
            priority, and generate a draft response.
          </p>
        </div>

        {/* Issue input form */}
        <IssueForm onAnalyze={handleAnalyze} isLoading={isAnalyzing} />

        {/* Results — only shown after analysis completes */}
        {result && <ResultsPanel result={result} />}
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-4">
        <p className="text-center text-xs text-muted-foreground">
          Built with Next.js, Tailwind CSS, and shadcn/ui — Deterministic
          issue analysis, no AI required.
        </p>
      </footer>
    </>
  );
}

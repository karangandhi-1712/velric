"use client";

import { TriageResult } from "@/lib/types";
import { CategoryCard } from "./category-card";
import { PriorityCard } from "./priority-card";
import { ConfidenceCard } from "./confidence-card";
import { ReasoningCard } from "./reasoning-card";
import { ResponseCard } from "./response-card";
import { ExportButton } from "./export-button";
import { Separator } from "@/components/ui/separator";
import { BarChart3 } from "lucide-react";

interface ResultsPanelProps {
  result: TriageResult;
}

export function ResultsPanel({ result }: ResultsPanelProps) {
  return (
    <div className="animate-fade-in-up space-y-4">
      {/* Panel header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BarChart3 className="size-4 text-primary" />
          <h2 className="text-lg font-semibold">Analysis Results</h2>
        </div>
        <ExportButton result={result} />
      </div>

      <Separator />

      {/* Results grid — cards animate in with staggered delays (see globals.css) */}
      <div className="results-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <CategoryCard category={result.category} />
        <PriorityCard score={result.priorityScore} />
        <ConfidenceCard confidence={result.confidence} />
      </div>

      {/* Full-width cards below */}
      <div className="results-grid grid gap-4 md:grid-cols-2">
        <ReasoningCard reasoning={result.priorityReasoning} />
        <ResponseCard response={result.draftResponse} />
      </div>
    </div>
  );
}

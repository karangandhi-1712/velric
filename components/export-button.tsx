"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TriageResult } from "@/lib/types";

interface ExportButtonProps {
  result: TriageResult;
}

export function ExportButton({ result }: ExportButtonProps) {
  const handleExport = () => {
    // Format the result as a clean JSON object
    const exportData = {
      category: result.category,
      priorityScore: result.priorityScore,
      priorityReasoning: result.priorityReasoning,
      draftResponse: result.draftResponse,
      confidence: `${result.confidence}%`,
      exportedAt: new Date().toISOString(),
    };

    const jsonString = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    // Trigger a download
    const link = document.createElement("a");
    link.href = url;
    link.download = `triage-result-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <Button variant="outline" size="sm" onClick={handleExport} className="cursor-pointer">
      <Download className="size-3.5" data-icon="inline-start" />
      Export JSON
    </Button>
  );
}

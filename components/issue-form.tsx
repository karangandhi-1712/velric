"use client";

import { useState } from "react";
import { Loader2, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { sampleIssues } from "@/lib/sampleIssues";

interface IssueFormProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

const MIN_LENGTH = 20;

export function IssueForm({ onAnalyze, isLoading }: IssueFormProps) {
  const [issueText, setIssueText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    // Basic validation
    if (issueText.trim().length < MIN_LENGTH) {
      setError(`Please enter at least ${MIN_LENGTH} characters to analyze.`);
      return;
    }
    setError("");
    onAnalyze(issueText.trim());
  };

  const loadSample = (index: number) => {
    const sample = sampleIssues[index];
    setIssueText(sample.description);
    setError("");
  };

  const charCount = issueText.length;
  const isValid = charCount >= MIN_LENGTH;

  return (
    <Card className="border-border">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Search className="size-4 text-primary" />
          Analyze Issue
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Paste a GitHub issue description below to get an automated triage
          analysis.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Text input */}
        <div className="space-y-2">
          <Textarea
            id="issue-input"
            placeholder="Paste your GitHub issue description here...&#10;&#10;Example: Our application crashes with a white screen when users attempt to log in using OAuth..."
            value={issueText}
            onChange={(e) => {
              setIssueText(e.target.value);
              if (error) setError("");
            }}
            className="min-h-[180px] resize-y font-mono text-sm leading-relaxed"
          />
          <div className="flex items-center justify-between">
            <span
              className={`text-xs ${
                charCount > 0 && !isValid
                  ? "text-destructive"
                  : "text-muted-foreground"
              }`}
            >
              {charCount} characters
              {charCount > 0 && !isValid && ` (minimum ${MIN_LENGTH})`}
            </span>
            {error && (
              <span className="text-xs text-destructive">{error}</span>
            )}
          </div>
        </div>

        {/* Analyze button */}
        <Button
          onClick={handleSubmit}
          disabled={isLoading || !issueText.trim()}
          className="w-full cursor-pointer"
          size="lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="size-4 animate-spin" data-icon="inline-start" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="size-4" data-icon="inline-start" />
              Analyze Issue
            </>
          )}
        </Button>

        {/* Sample issue buttons */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">
            Or try a sample issue:
          </p>
          <div className="flex flex-wrap gap-2">
            {sampleIssues.map((sample, i) => (
              <button
                key={i}
                onClick={() => loadSample(i)}
                disabled={isLoading}
                className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-foreground disabled:opacity-50 cursor-pointer"
              >
                {sample.title}
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

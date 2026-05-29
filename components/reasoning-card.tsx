"use client";

import { MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// Known dimension names from the priority breakdown
const dimensionNames = [
  "Severity",
  "User Impact",
  "Security Risk",
  "Workaround",
  "Business Criticality",
];

function isDimensionLine(line: string) {
  return dimensionNames.some((d) => line.trim().startsWith(d));
}

function isOverallLine(line: string) {
  return line.trim().toLowerCase().startsWith("overall priority");
}

export function ReasoningCard({ reasoning }: { reasoning: string }) {
  const lines = reasoning.split("\n").filter((l) => l.trim());

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <MessageSquare className="h-4 w-4" />
          Priority Reasoning
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <ul className="space-y-1.5">
          {lines.map((line, i) => {
            if (isOverallLine(line)) {
              // "Overall Priority" gets special treatment
              const [label, ...rest] = line.split(":");
              return (
                <li key={i} className="pt-1">
                  <Separator className="mb-2" />
                  <p className="text-base font-semibold">
                    {label}
                    {rest.length > 0 && (
                      <span className="font-normal">:{rest.join(":")}</span>
                    )}
                  </p>
                </li>
              );
            }

            if (isDimensionLine(line)) {
              const [label, ...rest] = line.split(":");
              return (
                <li key={i} className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {label}:
                  </span>
                  {rest.join(":")}
                </li>
              );
            }

            // Fallback: plain text
            return (
              <li key={i} className="text-sm text-muted-foreground">
                {line}
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function getConfidenceColor(confidence: number) {
  if (confidence >= 70) return "bg-green-500";
  if (confidence >= 40) return "bg-amber-500";
  return "bg-red-500";
}

function getConfidenceTextColor(confidence: number) {
  if (confidence >= 70) return "text-green-600 dark:text-green-400";
  if (confidence >= 40) return "text-amber-600 dark:text-amber-400";
  return "text-red-600 dark:text-red-400";
}

function getConfidenceLabel(confidence: number) {
  if (confidence >= 70) return "High Confidence";
  if (confidence >= 40) return "Moderate Confidence";
  return "Low Confidence";
}

export function ConfidenceCard({ confidence }: { confidence: number }) {
  const barColor = getConfidenceColor(confidence);
  const textColor = getConfidenceTextColor(confidence);
  const label = getConfidenceLabel(confidence);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground">
          Confidence
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-3 pt-2">
        <p className={`text-3xl font-bold ${textColor}`}>{confidence}%</p>
        {/* Progress bar */}
        <div className="h-2.5 w-full rounded-full bg-muted">
          <div
            className={`h-full rounded-full ${barColor}`}
            style={{
              width: `${confidence}%`,
              transition: "width 0.5s ease",
            }}
          />
        </div>
        <p className={`text-sm font-medium ${textColor}`}>{label}</p>
      </CardContent>
    </Card>
  );
}

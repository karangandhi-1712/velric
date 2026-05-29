"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function getScoreColor(score: number) {
  if (score <= 3) return "text-green-500 stroke-green-500";
  if (score <= 6) return "text-amber-500 stroke-amber-500";
  return "text-red-500 stroke-red-500";
}

function getTrailColor(score: number) {
  if (score <= 3) return "stroke-green-500/20";
  if (score <= 6) return "stroke-amber-500/20";
  return "stroke-red-500/20";
}

function getPriorityLabel(score: number) {
  if (score <= 3) return "Low Priority";
  if (score <= 6) return "Medium Priority";
  if (score <= 7) return "High Priority";
  return "Critical";
}

export function PriorityCard({ score }: { score: number }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const filled = (score / 10) * circumference;
  const offset = circumference - filled;

  const colorClass = getScoreColor(score);
  const trailClass = getTrailColor(score);
  const label = getPriorityLabel(score);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground">
          Priority Score
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-3 pt-2">
        <div className="relative h-28 w-28">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            {/* Background track */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              strokeWidth={6}
              className={trailClass}
            />
            {/* Filled arc */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className={colorClass}
              style={{ transition: "stroke-dashoffset 0.5s ease" }}
            />
          </svg>
          {/* Score number in center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-3xl font-bold ${colorClass}`}>{score}</span>
          </div>
        </div>
        <p className={`text-sm font-medium ${colorClass}`}>{label}</p>
      </CardContent>
    </Card>
  );
}

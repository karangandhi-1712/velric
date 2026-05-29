"use client";

import {
  Bug,
  Lightbulb,
  FileText,
  HelpCircle,
  Gauge,
  Shield,
  CircleDot,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { IssueCategory } from "@/lib/types";

const categoryConfig: Record<
  IssueCategory,
  { icon: typeof Bug; color: string }
> = {
  Bug: { icon: Bug, color: "bg-red-500/15 text-red-600 dark:text-red-400" },
  "Feature Request": {
    icon: Lightbulb,
    color: "bg-purple-500/15 text-purple-600 dark:text-purple-400",
  },
  Documentation: {
    icon: FileText,
    color: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  },
  Question: {
    icon: HelpCircle,
    color: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400",
  },
  Performance: {
    icon: Gauge,
    color: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
  },
  Security: {
    icon: Shield,
    color: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
  },
  Other: {
    icon: CircleDot,
    color: "bg-gray-500/15 text-gray-600 dark:text-gray-400",
  },
};

export function CategoryCard({ category }: { category: IssueCategory }) {
  const { icon: Icon, color } = categoryConfig[category];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground">
          Category
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-3 pt-2">
        <div className={`rounded-full p-3 ${color}`}>
          <Icon className="h-6 w-6" />
        </div>
        <p className="text-lg font-semibold">{category}</p>
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${color}`}
        >
          {category}
        </span>
      </CardContent>
    </Card>
  );
}

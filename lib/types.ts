// All the categories our triage system can assign to an issue
export type IssueCategory =
  | "Bug"
  | "Feature Request"
  | "Documentation"
  | "Question"
  | "Performance"
  | "Security"
  | "Other";

// The full output after analyzing an issue
export interface TriageResult {
  category: IssueCategory;
  priorityScore: number; // 1-10 scale
  priorityReasoning: string;
  draftResponse: string;
  confidence: number; // 0-100 percentage
}

// Used internally by the priority engine to break down scoring
export interface PriorityBreakdown {
  severity: number; // 0-2
  userImpact: number; // 0-2
  securityRisk: number; // 0-2
  workaroundAvailability: number; // 0-2
  businessCriticality: number; // 0-2
}

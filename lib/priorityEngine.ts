import { PriorityBreakdown } from "./types";

// Keywords that signal different severity levels
// Each dimension is scored 0 (low), 1 (medium), or 2 (high)
const severityKeywords = {
  high: ["crash", "data loss", "broken", "fatal", "critical", "down", "outage", "corrupt", "unrecoverable", "white screen"],
  medium: ["error", "failing", "slow", "degraded", "intermittent", "inconsistent", "incorrect"],
  low: ["typo", "minor", "cosmetic", "visual", "formatting", "alignment", "style"],
};

const userImpactKeywords = {
  high: ["all users", "everyone", "production", "blocking", "cannot use", "affects all", "widespread", "complete failure"],
  medium: ["some users", "certain cases", "workaround", "difficult", "frequently", "many users", "often"],
  low: ["edge case", "rare", "one user", "specific scenario", "uncommon", "niche", "rarely"],
};

const securityKeywords = {
  high: ["vulnerability", "exploit", "injection", "xss", "csrf", "breach", "malicious", "cve", "unauthorized access", "remote code"],
  medium: ["auth", "authentication", "permission", "token", "password", "session", "ssl", "exposure"],
  low: [], // no security signal = 0
};

const workaroundKeywords = {
  high: ["no workaround", "blocker", "stuck", "cannot proceed", "showstopper", "blocking"],
  medium: ["partial workaround", "difficult workaround", "temporary fix", "hacky"],
  low: ["easy workaround", "workaround available", "can use alternative", "minor inconvenience"],
};

const businessKeywords = {
  high: ["revenue", "sla", "deadline", "launch", "customer-facing", "contract", "legal", "compliance", "production down"],
  medium: ["important", "priority", "client", "stakeholder", "demo", "release"],
  low: ["nice to have", "low priority", "when possible", "backlog", "future", "eventually"],
};

// Helper to score a single dimension based on keyword matches
function scoreDimension(
  text: string,
  keywords: { high: string[]; medium: string[]; low: string[] }
): number {
  // Check high keywords first — if any match, that's a 2
  for (const kw of keywords.high) {
    if (text.includes(kw)) return 2;
  }
  // Then medium
  for (const kw of keywords.medium) {
    if (text.includes(kw)) return 1;
  }
  // Check for low — still a signal, but minimal
  for (const kw of keywords.low) {
    if (text.includes(kw)) return 0;
  }
  // No keywords matched at all — default to low-medium
  return 0;
}

/**
 * Calculates a priority score (1-10) for an issue based on 5 dimensions:
 * - Severity: How bad is the problem?
 * - User Impact: How many users are affected?
 * - Security Risk: Any security implications?
 * - Workaround: Can users work around it?
 * - Business Criticality: Business impact level
 *
 * Each dimension scores 0-2, giving a max total of 10.
 * We clamp the final score to 1-10 range.
 */
export function calculatePriority(issueText: string): {
  score: number;
  breakdown: PriorityBreakdown;
  reasoning: string;
} {
  const text = issueText.toLowerCase();

  const breakdown: PriorityBreakdown = {
    severity: scoreDimension(text, severityKeywords),
    userImpact: scoreDimension(text, userImpactKeywords),
    securityRisk: scoreDimension(text, securityKeywords),
    workaroundAvailability: scoreDimension(text, workaroundKeywords),
    businessCriticality: scoreDimension(text, businessKeywords),
  };

  // Total points out of 10
  const totalPoints =
    breakdown.severity +
    breakdown.userImpact +
    breakdown.securityRisk +
    breakdown.workaroundAvailability +
    breakdown.businessCriticality;

  // Ensure score is at least 1 (even a trivial issue gets a 1)
  const score = Math.max(1, Math.min(10, totalPoints));

  // Build a human-readable explanation
  const reasoning = buildReasoning(breakdown, score);

  return { score, breakdown, reasoning };
}

// Translates numeric scores into readable labels
const levelLabels = ["Low", "Medium", "High"];

function buildReasoning(breakdown: PriorityBreakdown, score: number): string {
  const parts: string[] = [];

  parts.push(`Severity: ${levelLabels[breakdown.severity]} — ${getSeverityExplanation(breakdown.severity)}`);
  parts.push(`User Impact: ${levelLabels[breakdown.userImpact]} — ${getImpactExplanation(breakdown.userImpact)}`);
  parts.push(`Security Risk: ${levelLabels[breakdown.securityRisk]} — ${getSecurityExplanation(breakdown.securityRisk)}`);
  parts.push(`Workaround: ${levelLabels[breakdown.workaroundAvailability]} — ${getWorkaroundExplanation(breakdown.workaroundAvailability)}`);
  parts.push(`Business Criticality: ${levelLabels[breakdown.businessCriticality]} — ${getBusinessExplanation(breakdown.businessCriticality)}`);

  const overallLabel = score >= 8 ? "Critical" : score >= 5 ? "Moderate" : "Low";
  parts.push(`\nOverall Priority: ${overallLabel} (${score}/10)`);

  return parts.join("\n");
}

function getSeverityExplanation(level: number): string {
  if (level === 2) return "Issue causes crashes, data loss, or complete feature breakdown.";
  if (level === 1) return "Issue causes errors or degraded functionality.";
  return "Issue is cosmetic or has minimal functional impact.";
}

function getImpactExplanation(level: number): string {
  if (level === 2) return "Affects all or most users in production.";
  if (level === 1) return "Affects a subset of users or specific workflows.";
  return "Limited to edge cases or rare scenarios.";
}

function getSecurityExplanation(level: number): string {
  if (level === 2) return "Active security vulnerability detected.";
  if (level === 1) return "Potential security concerns related to authentication or data handling.";
  return "No significant security implications identified.";
}

function getWorkaroundExplanation(level: number): string {
  if (level === 2) return "No workaround available — users are completely blocked.";
  if (level === 1) return "Partial or difficult workaround exists.";
  return "Reasonable workaround is available.";
}

function getBusinessExplanation(level: number): string {
  if (level === 2) return "Directly impacts revenue, SLAs, or critical business operations.";
  if (level === 1) return "Affects important business processes or upcoming releases.";
  return "Low business impact — can be scheduled for future work.";
}

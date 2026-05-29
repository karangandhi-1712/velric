import { IssueCategory } from "./types";

// Each category has a list of keywords with associated weights.
// Higher weight = stronger signal that the issue belongs to that category.
const categoryKeywords: Record<IssueCategory, Record<string, number>> = {
  Bug: {
    bug: 3,
    crash: 3,
    error: 2,
    broken: 3,
    "doesn't work": 3,
    "does not work": 3,
    failing: 2,
    failure: 2,
    exception: 2,
    unexpected: 2,
    incorrect: 2,
    wrong: 1,
    issue: 1,
    regression: 3,
    "not working": 3,
    freeze: 2,
    hang: 2,
    "stack trace": 3,
    undefined: 1,
    null: 1,
    "white screen": 3,
    "blank page": 2,
    unresponsive: 2,
  },
  "Feature Request": {
    feature: 3,
    request: 2,
    enhancement: 3,
    "would be nice": 2,
    suggestion: 2,
    propose: 2,
    proposal: 2,
    "add support": 3,
    implement: 2,
    "new feature": 3,
    wishlist: 2,
    improvement: 2,
    "it would be great": 2,
    "could we have": 2,
    "can we add": 2,
    ability: 1,
    option: 1,
    integrate: 2,
  },
  Documentation: {
    documentation: 3,
    docs: 3,
    readme: 3,
    typo: 2,
    "missing docs": 3,
    example: 2,
    tutorial: 2,
    guide: 2,
    clarify: 2,
    unclear: 2,
    "api reference": 3,
    outdated: 2,
    "broken link": 2,
    misleading: 2,
    instructions: 2,
    "how to": 1,
  },
  Question: {
    question: 3,
    how: 1,
    "how do i": 3,
    "how can i": 3,
    "is it possible": 2,
    help: 2,
    confused: 2,
    clarification: 2,
    explain: 2,
    wondering: 2,
    understand: 1,
    "what is": 2,
    "why does": 2,
    support: 1,
    guidance: 2,
  },
  Performance: {
    slow: 3,
    performance: 3,
    speed: 2,
    latency: 3,
    timeout: 2,
    memory: 2,
    "memory leak": 3,
    optimization: 2,
    optimize: 2,
    lag: 2,
    bottleneck: 3,
    "high cpu": 3,
    "high memory": 3,
    "load time": 3,
    caching: 2,
    efficient: 1,
    profiling: 2,
    benchmark: 2,
  },
  Security: {
    security: 3,
    vulnerability: 3,
    exploit: 3,
    injection: 3,
    xss: 3,
    csrf: 3,
    "cross-site": 3,
    authentication: 2,
    authorization: 2,
    auth: 1,
    token: 1,
    password: 2,
    encryption: 2,
    ssl: 2,
    tls: 2,
    "data breach": 3,
    "sql injection": 3,
    sanitize: 2,
    privilege: 2,
    exposure: 2,
    leak: 1,
    malicious: 3,
    cve: 3,
  },
  Other: {},
};

/**
 * Classifies an issue into one of our predefined categories based on keyword matching.
 *
 * How it works:
 * 1. Normalize the input text to lowercase
 * 2. Check each category's keywords against the text
 * 3. Sum up the weights of all matching keywords per category
 * 4. The category with the highest score wins
 * 5. Confidence is based on how far ahead the winner is from second place
 */
export function classifyIssue(issueText: string): {
  category: IssueCategory;
  confidence: number;
} {
  const text = issueText.toLowerCase();

  // Score each category
  const scores: Record<string, number> = {};
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    let score = 0;
    for (const [keyword, weight] of Object.entries(keywords)) {
      if (text.includes(keyword)) {
        score += weight;
      }
    }
    scores[category] = score;
  }

  // Sort categories by score, descending
  const sorted = Object.entries(scores).sort(([, a], [, b]) => b - a);
  const topScore = sorted[0][1];
  const secondScore = sorted[1]?.[1] ?? 0;

  // If nothing matched, fall back to "Other" with low confidence
  if (topScore === 0) {
    return { category: "Other", confidence: 25 };
  }

  // Confidence = how much the top category stands out from the rest
  // A big gap between #1 and #2 means we're more sure about the classification
  const gap = topScore - secondScore;
  const rawConfidence = Math.min((gap / topScore) * 100 + 50, 98);
  const confidence = Math.round(Math.max(rawConfidence, 30));

  return {
    category: sorted[0][0] as IssueCategory,
    confidence,
  };
}

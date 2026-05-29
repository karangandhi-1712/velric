import { IssueCategory } from "./types";

// Response templates for each category.
// Each template has an opening line, some follow-up questions, and a closing.
// This keeps responses consistent and professional.
const responseTemplates: Record<
  IssueCategory,
  { opening: string; questions: string[]; closing: string }
> = {
  Bug: {
    opening:
      "Thank you for reporting this bug. We take stability issues seriously and want to get this resolved as quickly as possible.",
    questions: [
      "Could you share the exact steps to reproduce this issue?",
      "What browser/OS/environment are you using?",
      "Are there any error messages or stack traces you can share?",
      "When did you first notice this behavior?",
    ],
    closing:
      "We'll investigate this and provide an update once we've identified the root cause.",
  },
  "Feature Request": {
    opening:
      "Thanks for this feature suggestion! We appreciate the community helping shape the direction of the project.",
    questions: [
      "Could you describe your use case in more detail?",
      "How would this feature fit into your current workflow?",
      "Are there any existing alternatives you've tried?",
    ],
    closing:
      "We'll review this with the team and update the priority based on community interest and roadmap alignment.",
  },
  Documentation: {
    opening:
      "Thanks for flagging this documentation issue. Clear documentation is essential for a good developer experience.",
    questions: [
      "Which specific section or page is affected?",
      "What information were you looking for that was missing or unclear?",
    ],
    closing:
      "We'll update the documentation to address this. A PR with the fix should be up shortly.",
  },
  Question: {
    opening:
      "Great question! Happy to help clarify this.",
    questions: [
      "Could you share a bit more context about what you're trying to accomplish?",
      "Have you checked our documentation or FAQ section?",
    ],
    closing:
      "Feel free to follow up if you have additional questions. We're here to help!",
  },
  Performance: {
    opening:
      "Thank you for reporting this performance issue. We take application performance seriously.",
    questions: [
      "Can you share performance metrics or profiling data (e.g., load times, memory usage)?",
      "What dataset size or usage pattern triggers the slowdown?",
      "Is this a recent regression, or has it always been slow?",
    ],
    closing:
      "We'll run profiling on our end and work on optimizations. We'll keep you posted on progress.",
  },
  Security: {
    opening:
      "Thank you for responsibly disclosing this security concern. We treat security issues with the highest priority.",
    questions: [
      "Can you provide details on how this vulnerability can be reproduced?",
      "Has this been disclosed elsewhere?",
      "What is the potential impact if exploited?",
    ],
    closing:
      "Our security team will review this immediately. We'll follow up with a security advisory once a fix is in place. Please avoid sharing exploit details publicly until the fix is released.",
  },
  Other: {
    opening:
      "Thanks for reaching out! We've received your issue and will take a look.",
    questions: [
      "Could you provide more details about what you're experiencing?",
      "Any additional context that might help us understand the issue better?",
    ],
    closing:
      "We'll review this and follow up soon. Thanks for your patience!",
  },
};

/**
 * Generates a draft response for a triaged issue.
 * The response is assembled from templates based on the category,
 * with priority-appropriate urgency language mixed in.
 */
export function generateResponse(
  category: IssueCategory,
  priorityScore: number
): string {
  const template = responseTemplates[category];

  // Add urgency language based on priority level
  const urgencyNote = getUrgencyNote(priorityScore);

  // Pick 2-3 relevant questions (don't overwhelm with all of them)
  const questionCount = Math.min(template.questions.length, 3);
  const selectedQuestions = template.questions.slice(0, questionCount);

  // Assemble the response
  const parts: string[] = [
    template.opening,
    "", // blank line
    urgencyNote,
    "", // blank line
    "To help us investigate further, could you provide the following information:",
    ...selectedQuestions.map((q, i) => `${i + 1}. ${q}`),
    "", // blank line
    template.closing,
  ];

  return parts.filter((line) => line !== undefined).join("\n");
}

function getUrgencyNote(score: number): string {
  if (score >= 8) {
    return "⚠️ This has been flagged as a **high-priority** issue. Our team will begin investigating immediately.";
  }
  if (score >= 5) {
    return "This has been marked as a **moderate-priority** issue and has been added to our current sprint for review.";
  }
  return "This has been logged as a **lower-priority** item. We'll address it in an upcoming maintenance cycle.";
}

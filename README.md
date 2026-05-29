# Issue Triage — GitHub Issue Analysis Tool

A web-based tool that automatically classifies GitHub issues, calculates priority scores, and generates draft technical responses. Built as an internship assessment project.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)

## What It Does

Paste a GitHub issue description and get:

1. **Category** — Bug, Feature Request, Security, Performance, Documentation, Question, or Other
2. **Priority Score** (1–10) — Based on severity, user impact, security risk, workaround availability, and business criticality
3. **Priority Reasoning** — Breakdown of why the score was assigned
4. **Draft Response** — A professional template response tailored to the issue category
5. **Confidence Score** — How confident the classifier is about the category

All analysis is **deterministic** — no AI/ML APIs, no randomness. The same input always produces the same output.

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Theming**: [next-themes](https://github.com/pacocoursey/next-themes) (dark/light mode)

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout, theme provider, fonts
│   ├── page.tsx            # Main dashboard (state + triage pipeline)
│   └── globals.css         # Theme variables, animations
├── components/
│   ├── ui/                 # shadcn primitives (button, card, etc.)
│   ├── header.tsx          # App header with theme toggle
│   ├── issue-form.tsx      # Issue input + sample buttons
│   ├── results-panel.tsx   # Results grid layout
│   ├── category-card.tsx   # Category badge with icon
│   ├── priority-card.tsx   # Circular score ring
│   ├── confidence-card.tsx # Confidence progress bar
│   ├── reasoning-card.tsx  # Priority breakdown
│   ├── response-card.tsx   # Draft response + copy button
│   ├── export-button.tsx   # JSON export
│   └── theme-toggle.tsx    # Dark/light mode switch
├── lib/
│   ├── types.ts            # TypeScript interfaces
│   ├── classification.ts   # Keyword-based issue classifier
│   ├── priorityEngine.ts   # 5-dimension priority scoring
│   ├── responseGenerator.ts# Template-based response builder
│   ├── sampleIssues.ts     # Pre-built test issues
│   └── utils.ts            # Utility helpers (cn)
```

## How the Triage Algorithm Works

### Classification

Each category has a list of weighted keywords. The classifier:
1. Normalizes the input to lowercase
2. Checks each keyword against the text
3. Sums weights per category
4. Picks the highest-scoring category
5. Calculates confidence from the gap between the top two scores

### Priority Scoring

Five dimensions are scored independently (0 = Low, 1 = Medium, 2 = High):

| Dimension | What it measures |
|---|---|
| Severity | How bad is the problem? (crash vs cosmetic) |
| User Impact | How many users are affected? |
| Security Risk | Any security implications? |
| Workaround | Can users work around it? |
| Business Criticality | Business/revenue impact? |

Total = sum of all dimensions, clamped to 1–10.

### Response Generation

Templates are selected by category and filled with:
- Category-specific acknowledgment
- Relevant follow-up questions
- Priority-appropriate urgency language

## Features

- ✅ Dark/light mode toggle
- ✅ 6 pre-built sample issues for quick testing
- ✅ Copy response to clipboard
- ✅ Export results as JSON
- ✅ Input validation (minimum 20 characters)
- ✅ Loading animation
- ✅ Responsive design
- ✅ Staggered card animations

## Future Improvements

- [ ] Batch analysis for multiple issues
- [ ] History/session persistence
- [ ] GitHub API integration for real-time issue fetching
- [ ] Customizable keyword weights
- [ ] Analytics dashboard for triage trends

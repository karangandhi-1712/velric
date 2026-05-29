// Pre-built sample issues for quick testing.
// These cover the main categories so you can verify the classifier works correctly.

export interface SampleIssue {
  title: string;
  description: string;
}

export const sampleIssues: SampleIssue[] = [
  {
    title: "🐛 App crash on OAuth login",
    description: `Our application crashes with a white screen when users attempt to log in using OAuth (Google provider). This is affecting all users in production and there's no workaround — users simply cannot access the app.

Steps to reproduce:
1. Go to the login page
2. Click "Sign in with Google"
3. Complete the Google auth flow
4. App shows a white screen with "TypeError: Cannot read properties of undefined"

This started happening after the last deployment (v2.4.1). The error appears in the auth callback handler. Stack trace shows the issue is in the session token parsing logic.

This is a critical blocker for our launch next week.`,
  },
  {
    title: "✨ Add dark mode to the dashboard",
    description: `It would be great if we could add dark mode support to the main dashboard. Many of our users work late hours and have requested a darker theme to reduce eye strain.

The feature should include:
- A toggle switch in the header to switch between light and dark mode
- Persistent preference (saved in localStorage)
- Smooth transition animation between themes
- All components should have proper dark mode variants

This would be a nice improvement for user experience and accessibility. Several competing products already have this feature.`,
  },
  {
    title: "🔒 SQL injection in search endpoint",
    description: `I've discovered a critical SQL injection vulnerability in the /api/search endpoint. The search query parameter is being directly interpolated into a raw SQL query without any sanitization or parameterized queries.

The vulnerable code is in src/api/search.ts line 45:
\`\`\`
const results = await db.query(\`SELECT * FROM products WHERE name LIKE '%\${query}%'\`);
\`\`\`

An attacker could exploit this to extract sensitive data from the database, modify records, or even drop tables. This is a serious security vulnerability that needs to be patched immediately.

I have not disclosed this elsewhere and am following responsible disclosure practices.`,
  },
  {
    title: "🐌 Dashboard takes 10+ seconds to load",
    description: `The main dashboard page is extremely slow to load, taking over 10 seconds on mobile devices and 5-6 seconds on desktop. This is causing users to abandon the page before it finishes loading.

Performance metrics:
- First Contentful Paint: 4.2s
- Largest Contentful Paint: 9.8s
- Total Blocking Time: 3200ms
- Bundle size: 2.4MB (uncompressed)

The slowdown seems related to loading all dashboard widgets simultaneously rather than lazy-loading them. The analytics widget alone makes 15 API calls on mount.

This is impacting our conversion rate — we've seen a 30% drop in user engagement since the last release.`,
  },
  {
    title: "📚 Missing API docs for /users endpoint",
    description: `The API documentation for the /users endpoint is completely missing from our developer docs. The endpoint was added in v2.3.0 but nobody updated the documentation.

Currently missing:
- No mention of the endpoint in the API reference
- No request/response examples
- No authentication requirements documented
- The Swagger/OpenAPI spec is outdated

Several developers in our community have asked about this endpoint on Discord. We should add comprehensive documentation including examples for all CRUD operations, query parameters, pagination, and error responses.`,
  },
  {
    title: "❓ How to configure rate limiting?",
    description: `I'm trying to set up rate limiting for our API endpoints but I can't figure out how to configure it properly. The documentation mentions rate limiting in passing but doesn't explain how to set it up.

Specifically, I'd like to know:
1. What rate limiting strategies are supported?
2. How do I configure per-endpoint limits?
3. Can I set different limits for authenticated vs unauthenticated users?
4. What happens when a user hits the rate limit — what error response is returned?

I've checked the FAQ and searched through existing issues but couldn't find a clear answer. Any guidance would be really helpful!`,
  },
];

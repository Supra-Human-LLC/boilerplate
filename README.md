# Frontend Interview Exercise

This is a small React, TypeScript, and Next.js app intended for frontend technical interviews. It starts with a working article search page, but several pieces are intentionally incomplete so candidates can demonstrate real React and TypeScript skill.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Candidate Assignment

Please spend no more than 90 minutes. You may use normal documentation, but be ready to explain your choices and tradeoffs.

Implement the following:

1. Search across article `title`, `summary`, and `tags`.
2. Filter by `category`.
3. Filter by `tag`.
4. Sort by `newest`, `oldest`, and `title`.
5. Preserve the current filters in the URL query string.
6. Add at least two meaningful tests.
7. Keep the UI accessible and keyboard usable.

The core logic starts in `lib/filterArticles.ts`. The page and components are intentionally small so you can improve them without needing a large app tour first.

## What We Evaluate

- Clear React component boundaries.
- Correct TypeScript types without using `any` as an escape hatch.
- Simple, readable filtering and sorting logic.
- URL state handling that works after refresh and direct linking.
- Accessible form labels, focus states, and result count announcements.
- Tests that cover behavior rather than implementation details.
- Ability to explain what changed and why.

## Useful Commands

```bash
npm run lint
npm run test
npm run build
```

## Interviewer Notes

Strong submissions usually keep filtering logic isolated, avoid duplicating derived state, handle empty filters carefully, and treat URL search params as part of the product behavior. Good candidates should be able to explain why their tests are meaningful and what accessibility gaps automated tests would not catch.

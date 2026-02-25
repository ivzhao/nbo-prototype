# NBO Prototype

A sales rep dashboard for Notion's Next Best Actions engine. Helps reps prioritize accounts, view AI-recommended actions, and manage outreach strategies.

## Stack

Next.js 14 · Tailwind CSS · shadcn/ui · TanStack Table

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

```
src/
  app/                  # Pages (accounts, workspaces, people)
  components/
    accounts/           # Accounts table + detail page
    workspaces/         # Workspaces table
    people/             # People table
    nbo/                # Strategy section + prompt editor
```

All data is mocked — edit `mock-data.ts` and `strategies-data.ts` in each feature folder to change it.

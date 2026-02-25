# Changes from Julia/Ivan meeting transcript

## Accounts List

- [ ] Remove **Segment** column (each rep only sees one segment, redundant)
- [ ] Move **Location** to end, hidden from default view
- [ ] Replace **Tier** column → **Priority Score** (unique numeric rank per account: 1, 2, 3... not grouped tiers)
- [ ] Default sort: by Priority Score descending
- [ ] Replace company size label with actual employee count
- [ ] **Strategy** dropdown options: Default, AI Play, Custom + a couple more made-up options
- [ ] Rename/replace **Next Best Outcome** column → **Next Best Action** (account-level, e.g. "15 AI messages to send") — placeholder text ok for now
- [ ] Add **Number of Opportunities** column
- [ ] Extra columns should exist but be hidden from default view
- [ ] Links: only show on hover (already done), not always visible

---

## Account Detail Page

- [ ] Add "last 90 changes" activity summary at top (inherit from Notion-on-Notion pattern)
- [ ] Add **"Open in Customer Hub"** button that links out to customer hub page
- [ ] Delete **"About their business"** section (reps know their book, deep context lives in Customer Hub)
- [ ] Rename **"Next Best Outcome"** → **"Next Best Actions"** everywhere visible to reps
- [ ] Keep editable prompt/strategy block with Customize → Save Changes → Last Saved flow (already built)
- [ ] Add **thumbs up / thumbs down** on both the strategy block AND individual message drafts
  - Thumbs down = dismiss + signal bad to system
  - Thumbs up = approve/send
- [ ] Make AI-drafted messages **editable** by rep (note for eng: capture edits vs original, sent vs not sent)
- [ ] Remove per-account "Next Messages" section → replace with a **banner/notification** like "You have X messages to send" that links to People view
- [ ] Layout order: metrics/insights at top → editable strategy below

---

## Workspaces List

- [ ] Rename score column to just **"Score"** (not Readiness, not Signal Score)
- [ ] Add **Priority** as leftmost column, sorted descending by default
- [ ] Consider showing score as two sub-columns:
  1. **Notion Activity** (logins, usage, email clicks, event attendance)
  2. **ICP Fit** (firmographics, funding, headcount growth, seniority)

---

## Workspace Detail Page

- [ ] Remove "Next Messages" → replace with **AI-generated insight summary** of workspace usage (e.g. "heating up", "churn risk")
- [ ] Add **"Contacts to interact with"** rolled-up list (e.g. Henry - Power User, Tina - AI Adopter) → clicking takes rep to People view
- [ ] Keep workspace-level NBO prompt (workspaces vary enough to warrant individual strategies)

---

## People List

- [ ] Add **Workspace(s)** column (list of workspaces the person belongs to)
- [ ] Add **Role** column: End User or Admin
- [ ] Remove Senior RE label (Title is sufficient)
- [ ] Rename score → **"Score"**
- [ ] Add **Priority** as leftmost column

---

## People Detail Page

- [ ] Do NOT generate fully individual strategy per person (not scalable)
- [ ] Person strategy **inherits** from Account → Workspace → Person
- [ ] Rep can add context or turn off inherited strategy (e.g. "this user quit")
- [ ] Per-person **tailored message drafts** live here (primary outreach surface)
- [ ] Messages editable + thumbs up/down feedback

---

## Global / All Pages

- [ ] Rename all rep-facing **"Next Best Outcome"** → **"Next Best Actions"**
- [ ] Score label = **"Score"** everywhere (not Readiness, not Signal Score)
- [ ] **Priority** = leftmost column on all list views, sorted descending
- [ ] Thumbs up/down feedback on strategy blocks AND message drafts across all detail pages
- [ ] V0 scope: Accounts list, Account detail, Workspaces list, Workspace detail, People list, People detail — no Home page yet

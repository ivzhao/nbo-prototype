# NBO Dashboard Design Updates

Extracted from design review transcript.

---

## Account List View (Table)

1. **Remove `Segment` column** — Each rep only works one segment, so it's redundant. Keep company size instead.
2. **Replace `Tier` column with a Priority Score** — Instead of Tier 1/2/3 groupings, show a single unique numeric rank per account (1 through N). This becomes the **first/leftmost column** and the **default sort**.
3. **Rename score column to `Score`** — Not "Readiness" (reps don't like "signal" or "readiness" branding; plain "Score" tests better).
4. **`NBO Strategy` column → Strategy dropdown** — Should be a dropdown picklist with options: `Default`, `AI Play`, `Custom` (plus a few more). Not free text.
5. **`Next Best Outcome` column → `Next Best Actions`** — Rename the label. At the account level this shows a high-level action like "15 AI messages to send," not a tailored message.
6. **Add `# of Opportunities` field** — Future-state column on account level showing how many open opportunities exist for an account.

---

## Account Detail Page

7. **Delete "About Their Business" section** — Reps already know their accounts; this adds noise.
8. **Add a "Link to Customer Hub" button** — Button that links out to the Notion customer hub page for that account.
9. **Keep account summary block** — Can inherit content from Notion-on-Notion (e.g., last 90 changes).
10. **Rename "Next Best Outcome" → "Next Best Actions"** everywhere on this page.
11. **Strategy section** — Stays editable with the dropdown + customize prompt flow you already built.
12. **Make messages editable** — Reps should be able to edit the AI-drafted message before sending.
13. **Thumbs up / Thumbs down on both strategy AND message**:
    - Thumbs down = dismiss + sends negative feedback to system
    - Thumbs up = sends the message (or approves the strategy)
14. **Page layout** — Put account overview/metrics at the top, editable strategy section below it.

---

## Workspace View

15. **Replace "Next Messages" with AI-generated workspace insights** — Instead of showing individual messages (those belong to the people level), show a generated AI summary like "Workspace A is heating up" or "Workspace B is churn risk."
16. **Show "Contacts to interact with" roll-up** — List key contacts (e.g., Henry - power user, Tina - AI adopter), clicking a contact takes the rep to the People view.
17. **Rename score to `Score`** — Consistent with account list change.

---

## People / Person View

18. **Add `Workspaces` column** — Show what workspaces that person belongs to.
19. **Add `Role` column** — `End User` or `Admin`.
20. **Remove `Senior RE` column** — Title is sufficient.
21. **Keep `AI Adoption` score**.
22. **Person strategy inherits from account + workspace** — Don't show a fully custom per-person prompt by default. Strategy is machine-written and inherited, but reps can add context or turn it off for a specific person.

---

## General / Scope

23. **v0 scope = 3 pages**: Accounts list, Workspace detail, People list. Home page is **not** v0.
24. **Manual sequences only for March 9th** — No automated outreach in v0; add that in v1/v2.
25. **"Next best outcome" is internal terminology** — Everywhere user-facing, use **"Next Best Actions"**.

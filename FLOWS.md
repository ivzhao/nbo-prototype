# NBO Dashboard — Flows & States

Planning doc for Figma swim lane diagrams. Each flow maps to a set of frames. Each frame captures one interaction/flow, with labeled states underneath showing what changes at each step.

---

## Swim Lane Structure

Every flow uses the same 4 lanes:

| Lane | What it covers |
|------|----------------|
| **Nav / Sidebar** | Left sidebar navigation, recents, search |
| **Main Content** | Primary page content area + tabs |
| **Right Panel** | Account/workspace details panel (open or closed) |
| **Sheet / Overlay** | Sheets, modals, dropdowns that float above everything |

---

## Flows (Priority Order)

---

### 1. Accounts List — Core View

**Description:** The entry point. Rep lands here and scans their book of business.

**Lane note:** Main Content only. No panel or sheet.

---

**Frame 1 — Default**
Base state. The "before anything" reference frame.

- State 1: Table loaded, all rows visible
- State 2: No sort applied — all column headers show `↕`
- State 3: No filters active — Filter button shows no badge
- State 4: Search empty — placeholder visible
- State 5: Pagination — showing 1–5 of 10, page 1 active

---

**Frame 2 — Sort**
Rep clicks a column header to sort the table.

- State 1: Column unsorted — header shows `↕`
- State 2: Click once → ascending `↑`, rows reorder
- State 3: Click again → descending `↓`, rows flip
- State 4: Click third time → sort cleared, back to `↕`, default order restored
- State 5: Click different column → previous resets to `↕`, new column shows `↑`

---

**Frame 3 — Filter**
Rep opens the filter popover and applies filters.

- State 1: Filter button default — no badge, no chips
- State 2: Popover open — NBO Strategy checkboxes + Readiness checkboxes visible
- State 3: Filter applied — badge count on button, filter chips appear below toolbar
- State 4: Table filtered — only matching rows shown
- State 5: Clear all → chips removed, button resets to default

---

**Frame 4 — Column Visibility**
Rep opens the Eye panel to show/hide and reorder columns.

- State 1: Panel closed — Eye button in toolbar
- State 2: Panel open — "Shown in table" list with grip handles + eye icons
- State 3: Column hidden — eye icon dims, row shifts to bottom of list, column disappears from table
- State 4: Column shown — row moves back up to shown list, column reappears
- State 5: Column dragged — grip handle active, row animates to new position, table column order updates

---

**Frame 5 — Search**
Rep types in the search box to find an account.

- State 1: Search empty — placeholder visible
- State 2: Typing — input has text, table filters live
- State 3: Results found — matched rows visible, unmatched hidden
- State 4: No results — "No accounts found." empty state in table body

---

**Frame 6 — Pagination**
Rep navigates between pages.

- State 1: Default — page 1 active, showing 1–5 of 10
- State 2: Next page — page 2 active, showing 6–10 of 10, prev button enabled
- State 3: Rows per page changed — dropdown shows 5 / 10 / 25 / 50, table re-renders
- State 4: Filter applied — page resets to 1, count updates to filtered total

---

**Frame 7 — Combined**
Filter + search + pagination all active simultaneously.

- State 1: Filter chips visible + search text in input + table shows intersection of both
- State 2: Pagination reflects filtered count

---

**Edge cases:**
- Very long account name → truncates in cell, hover underline still works
- Logo fails to load → fallback letter avatar shown
- Strategy changed inline → spinner "Regenerating…" in outcome cell → resolves with new outcome

---

### 2. Account Detail — Overview Tab

**Description:** Rep opens an account to see context, NBO, next message, and recent events.

**Lane note:** Main Content + Right Panel. No sheet (unless Customize is opened — that's Flow 4).

---

**Frame 1 — Entry**
Rep clicks an account from the list. Base state.

- State 1: Page loads — breadcrumb (`All Accounts > Linear`), account header with logo, name, readiness badge, social icons
- State 2: Right panel open — Segment, ARR, Location, Website, Last signal
- State 3: Account summary + About their business sections visible below header

---

**Frame 2 — NBO Section**
Rep views the Next Best Outcome section.

- State 1: Section visible — "Next Best Outcome" label, `via AI play ▾` strategy selector, Customize button
- State 2: Ranked outcomes list — top outcome, alternatives below
- State 3: Strategy dropdown open — "AI play" + "Custom play" options visible
- State 4: Strategy selected → dropdown closes, spinner "Regenerating…" in outcomes
- State 5: Regeneration complete → new outcomes populate for selected strategy

---

**Frame 3 — Next Message**
Rep reviews and copies the drafted outreach message.

- State 1: Message section visible — "Next Message" label, Copy button, personalized message card
- State 2: Copy clicked → button flashes "✓ Copied" in green for 2 seconds
- State 3: Copy resets → back to default Copy button

---

**Frame 4 — Recent Events**
Rep reviews account activity.

- State 1: Events timeline visible — vertical line, dot per event, label + workspace + timestamp
- State 2: Most recent event at top, oldest at bottom

---

**Frame 5 — Right Panel**
Rep explores the relationship sections in the panel.

- State 1: Properties visible — Segment, ARR, Location, Website, Last signal
- State 2: Workspaces section — top 3 workspaces with plan badge + readiness score
- State 3: Meetings section — upcoming meeting (green dot), past meeting (gray dot)
- State 4: People section — initials avatar, name, title per contact

---

**Frame 6 — Panel Toggle**
Rep opens and closes the right panel.

- State 1: Panel open — main content constrained to left side
- State 2: Panel closed — content expands full width, toggle button visible top-right
- State 3: Panel reopened — content constrained again, toggle hidden

---

**Edge cases:**
- Logo fails to load → fallback initial letter avatar
- Account not found → "Account not found." empty state, no content rendered
- No detail data → summary and events sections hidden gracefully
- 0 workspaces → Workspaces section shows empty state
- 0 meetings → Meetings section hidden
- 0 people → People section hidden
- Very long summary → natural line wrap, no truncation

---

### 3. NBO Strategy — Inline Change

**Description:** Rep changes the strategy directly from the overview without opening the sheet.

---

**Frame 1 — Strategy Selector**
Rep interacts with the strategy dropdown in the NBO section.

- State 1: Default — `via AI play ▾` label visible next to "Next Best Outcome" header
- State 2: Dropdown open — strategy options listed
- State 3: New strategy selected → dropdown closes

---

**Frame 2 — Regeneration**
Outcomes update after strategy change.

- State 1: Spinner + "Regenerating…" in outcomes area
- State 2: Resolved — new top outcome and alternatives populate

---

**Edge cases:**
- Only 1 strategy available — dropdown still renders, single option
- Strategy with 0 outcomes — empty outcomes area
- Very long outcome description — wraps cleanly inside card

---

### 4. NBO Strategy — Customize Sheet

**Description:** Rep opens the full prompt editor to customize the NBO system prompt.

---

**Frame 1 — Sheet Open**
Rep clicks "Customize" button in the NBO section.

- State 1: Sheet slides in from right — title = strategy name, model selector, System Prompt card expanded
- State 2: System Prompt card expanded — full textarea visible with current prompt

---

**Frame 2 — Title Dropdown**
Rep clicks the strategy title to manage the prompt.

- State 1: Title shows strategy name + `∨` chevron
- State 2: Dropdown open — Rename prompt, Save (disabled), Version history, divider, Make a copy, Delete (red)
- State 3: Dropdown closed — no change

---

**Frame 3 — Prompt Editing**
Rep edits the system prompt text.

- State 1: Textarea focused — cursor visible, text editable
- State 2: Text changed — prompt updated
- State 3: System Prompt card collapsed — shrinks to single preview row
- State 4: Card expanded again — full textarea returns

---

**Frame 4 — Model Selector**
Rep switches the AI model.

- State 1: Current model shown in selector row
- State 2: Dropdown open — all 3 models listed, selected one bold
- State 3: New model selected — selector updates

---

**Frame 5 — Run Prompt**
Rep runs the prompt to regenerate outcomes.

- State 1: "Run prompt" button idle
- State 2: Running — spinner + "Running…" label
- State 3: Complete — "Last run just now" timestamp updates

---

**Frame 6 — Sheet Close**
Rep closes the sheet and returns to the overview.

- State 1: Sheet open
- State 2: Close button clicked → sheet slides out
- State 3: Overview visible — strategy label updated if changed

---

**Edge cases:**
- Empty prompt textarea — placeholder visible
- Very long prompt — scrolls inside card, card doesn't overflow
- Delete — destructive red, confirm before acting
- Save — grayed out / disabled (not yet implemented)

---

### 5. Account Detail — Workspaces Tab

**Description:** Rep navigates to the Workspaces tab to see all workspaces for an account.

---

**Frame 1 — Tab Navigation**
Rep switches to the Workspaces tab.

- State 1: Overview tab active (default)
- State 2: Workspaces tab clicked → tab underline moves, workspace table loads

---

**Frame 2 — Workspace Table**
Rep scans the workspace list.

- State 1: Table loaded — name, plan badge, members, pages, last active, readiness, NBO outcome, alternatives
- State 2: Column sorted — e.g. Readiness descending
- State 3: "+N alternatives" clicked → navigates to workspace detail page

---

**Frame 3 — Workspace Navigation**
Rep drills into a workspace.

- State 1: Rep clicks workspace name → navigates to workspace detail

---

**Edge cases:**
- Account with 1 workspace only
- Account with 10+ workspaces — table scrolls
- Workspace with 0 alternatives — "+N alternatives" hidden
- Very long workspace name — truncates with link underline

---

### 6. Workspace Detail — Overview Tab

**Description:** Rep drills into a specific workspace to see its NBO and activity.

---

**Frame 1 — Entry**
Rep lands on a workspace detail page.

- State 1: Page loads — breadcrumb, workspace name + readiness badge, stats grid (members, pages, last active)
- State 2: Right panel open — plan, readiness, members, pages, strategy, NBO
- State 3: NBO section visible — workspace-level strategy + outcomes

---

**Frame 2 — Recent Events**
Rep reviews workspace-specific activity.

- State 1: Events feed visible — workspace events only
- State 2: No events — Recent Events section hidden

---

**Frame 3 — Strategy Change**
Rep changes strategy at workspace level (same flow as account-level, Flow 3).

- State 1: `via AI play ▾` visible
- State 2: Dropdown open
- State 3: Regenerating…
- State 4: Resolved

---

**Edge cases:**
- Workspace not found → "Workspace not found." empty state
- Pages in thousands → formatted with commas
- Panel open vs closed

---

### 7. Account Detail — People Tab *(stub)*

**Description:** Rep views contacts associated with an account.

---

**Frame 1 — Tab State**

- State 1: People tab active
- State 2: "People coming soon" placeholder visible

---

### 8. Workspace Detail — Notes Tab *(stub)*

**Description:** Rep views notes and call summaries for a workspace.

---

**Frame 1 — Tab State**

- State 1: Notes tab active
- State 2: "Notes coming soon" placeholder visible

---

## Planned Flows (Not Yet Built)

- **Message Preview** — clicking "View" on workspace row shows outreach message draft
- **Outreach Flow** — sending/copying a message, tracking sent state
- **Rename Prompt** — inline rename of strategy in the sheet
- **Version History** — viewing past versions of a prompt
- **Make a Copy** — duplicating a prompt/strategy
- **Search in Sidebar** — global account search from the sidebar
- **Dark Mode** — all states above in dark mode
- **Empty Book of Business** — rep with no assigned accounts

---

## Component States Glossary

Quick reference for states that repeat across flows:

| Component | States |
|-----------|--------|
| Readiness badge | Green (≥80), Amber (60–79), Red (<60) |
| Plan badge | Enterprise (default/black), Business (secondary/gray), Plus (outline), Free (outline) |
| Meeting row | Upcoming (green dot), Past (gray dot) |
| Right panel | Open, Closed (toggle button visible) |
| NBO Sheet | Closed, Open-expanded, Open-collapsed |
| System Prompt card | Expanded (full textarea), Collapsed (single preview row) |
| Run button | Idle ("Run prompt"), Loading ("Running…"), Done ("Last run just now") |
| Account logo | Loaded, Failed (initial fallback) |
| Table | Populated, Empty (no results), Filtered, Sorted, Paginated |
| Copy button | Default, Copied ✓ (2s flash) |
| Strategy selector | Idle, Dropdown open, Regenerating, Resolved |

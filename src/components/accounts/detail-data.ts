export type AccountEvent = {
  label: string
  workspace: string
  time: string
}

export type AccountPerson = {
  name: string
  title: string
  initials: string
}

export type AccountMeeting = {
  title: string
  time: string
  upcoming: boolean
}

export type AccountDetail = {
  owner: string
  industry: string
  summary: string
  about: string
  events: AccountEvent[]
  people: AccountPerson[]
  meetings: AccountMeeting[]
}

export const accountDetails: Record<string, AccountDetail> = {
  linear: {
    owner: "Sarah Chen",
    industry: "Developer Tools",
    summary: "Linear has been actively expanding their engineering team and consistently hitting Business plan limits. Recent feature requests signal strong interest in AI-powered workflows. High likelihood of upgrading to Enterprise this quarter.",
    about: "Linear builds project management software for high-performance software teams. Known for speed, keyboard-first UX, and opinionated workflow design. Primarily adopted by engineering and product teams at tech-forward companies.",
    events: [
      { label: "Feature request submitted", workspace: "Linear - Engineering", time: "2d ago" },
      { label: "5 new members added", workspace: "Linear - Engineering", time: "4d ago" },
      { label: "Page limit reached", workspace: "Linear - Design", time: "6d ago" },
      { label: "AI block used 40x", workspace: "Linear - Engineering", time: "1w ago" },
    ],
    people: [
      { name: "Alex Rivera", title: "VP of Engineering", initials: "AR" },
      { name: "Jamie Park", title: "Head of Product", initials: "JP" },
      { name: "Taylor Brooks", title: "Engineering Lead", initials: "TB" },
    ],
    meetings: [
      { title: "Linear — Champion Sync", time: "Today, 1:00 PM", upcoming: true },
      { title: "Linear — QBR Prep", time: "Thu, 10:00 AM", upcoming: true },
      { title: "Linear — Intro Call", time: "Last week", upcoming: false },
    ],
  },
  vercel: {
    owner: "Marcus Johnson",
    industry: "Cloud Infrastructure",
    summary: "Vercel's Engineering workspace has been highly active with 3 new engineers joining this month. Cross-functional usage across Product, Engineering, and Marketing suggests a strong candidate for an Enterprise consolidation play.",
    about: "Vercel is a cloud platform for frontend developers, enabling teams to deploy and scale web applications. Used extensively by engineering, product, and marketing teams for documentation, planning, and collaboration.",
    events: [
      { label: "New deployment docs created", workspace: "Vercel - Engineering", time: "1d ago" },
      { label: "3 new members added", workspace: "Vercel - Product", time: "2d ago" },
      { label: "Database linked to 12 pages", workspace: "Vercel - Product", time: "3d ago" },
      { label: "AI summary used on 8 pages", workspace: "Vercel - Engineering", time: "5d ago" },
    ],
    people: [
      { name: "Morgan Lee", title: "CTO", initials: "ML" },
      { name: "Casey Nguyen", title: "Head of Engineering", initials: "CN" },
      { name: "Riley Stone", title: "Product Manager", initials: "RS" },
    ],
    meetings: [
      { title: "Vercel — Expansion Discovery", time: "Today, 10:30 AM", upcoming: true },
      { title: "Vercel — Enterprise Pitch", time: "Fri, 2:00 PM", upcoming: true },
      { title: "Vercel — Kickoff", time: "2 weeks ago", upcoming: false },
    ],
  },
  anthropic: {
    owner: "Priya Patel",
    industry: "Artificial Intelligence",
    summary: "Anthropic is the highest-signal account in the book. API usage spiked 3x this week across their Research workspace. High monetization potential — they're actively scaling and have budget. Custom play recommended given their strategic profile.",
    about: "Anthropic is an AI safety company and the maker of Claude. Notion usage is concentrated in Research and Policy teams, with heavy documentation, meeting notes, and project tracking use cases.",
    events: [
      { label: "API usage spike 3x", workspace: "Anthropic - Research", time: "6h ago" },
      { label: "15 new pages created", workspace: "Anthropic - Policy", time: "1d ago" },
      { label: "10 new members added", workspace: "Anthropic - Research", time: "2d ago" },
      { label: "AI block used 120x", workspace: "Anthropic - Research", time: "3d ago" },
    ],
    people: [
      { name: "Jordan Hayes", title: "Head of Operations", initials: "JH" },
      { name: "Sam Okafor", title: "Research Lead", initials: "SO" },
      { name: "Dana Wei", title: "Policy Director", initials: "DW" },
    ],
    meetings: [
      { title: "Anthropic — QBR Prep", time: "Today, 9:00 AM", upcoming: true },
      { title: "Anthropic — Enterprise Review", time: "Wed, 11:00 AM", upcoming: true },
      { title: "Anthropic — Discovery", time: "Last month", upcoming: false },
    ],
  },
  cursor: {
    owner: "Sarah Chen",
    industry: "Developer Tools",
    summary: "Cursor is a small but high-signal account. 12 new teammates joined on free plans this week, indicating organic team growth. Right timing to introduce a team plan conversation.",
    about: "Cursor is an AI-first code editor built on top of VS Code. Small team, moving fast. Notion usage is primarily within their Core engineering team for internal docs and roadmap planning.",
    events: [
      { label: "12 new signups on free", workspace: "Cursor - Core", time: "1d ago" },
      { label: "Roadmap page updated", workspace: "Cursor - Core", time: "2d ago" },
      { label: "Database created", workspace: "Cursor - Growth", time: "4d ago" },
      { label: "AI block used 22x", workspace: "Cursor - Core", time: "5d ago" },
    ],
    people: [
      { name: "Priya Nair", title: "Co-founder", initials: "PN" },
      { name: "Ethan Walsh", title: "Head of Engineering", initials: "EW" },
    ],
    meetings: [
      { title: "Cursor — New Business Demo", time: "Today, 3:00 PM", upcoming: true },
      { title: "Cursor — Follow-up", time: "Next Mon, 10:00 AM", upcoming: true },
    ],
  },
  perplexity: {
    owner: "Marcus Johnson",
    industry: "Artificial Intelligence",
    summary: "Perplexity's search volume doubled last week, correlating with team growth. The Product workspace is the primary driver of NBO signal — they're evaluating deeper AI-powered workflows within Notion.",
    about: "Perplexity AI builds an AI-powered answer engine. Growing team with strong product and ops usage of Notion. Their Commercial-tier footprint has room to expand as headcount grows.",
    events: [
      { label: "Search volume doubled", workspace: "Perplexity - Product", time: "3d ago" },
      { label: "New team wiki created", workspace: "Perplexity - Product", time: "4d ago" },
      { label: "4 new members added", workspace: "Perplexity - Ops", time: "6d ago" },
      { label: "AI summary used on 15 pages", workspace: "Perplexity - Product", time: "1w ago" },
    ],
    people: [
      { name: "Aiden Cross", title: "VP Product", initials: "AC" },
      { name: "Zara Patel", title: "Ops Lead", initials: "ZP" },
    ],
    meetings: [
      { title: "Perplexity — Expansion Call", time: "Tomorrow, 2:00 PM", upcoming: true },
      { title: "Perplexity — Intro", time: "Last week", upcoming: false },
    ],
  },
  replit: {
    owner: "David Kim",
    industry: "Developer Tools",
    summary: "Replit has been expanding their Notion footprint across Platform and Education teams. Monthly-to-annual conversion is a near-term opportunity — they've been on a monthly Business plan for 6+ months.",
    about: "Replit is a browser-based IDE and collaborative coding platform. Notion usage spans engineering, education, and operations teams. Mid-Market account with room for workspace consolidation.",
    events: [
      { label: "New Education team onboarded", workspace: "Replit - Education", time: "5d ago" },
      { label: "8 new members added", workspace: "Replit - Platform", time: "6d ago" },
      { label: "Database linked across 5 pages", workspace: "Replit - Platform", time: "1w ago" },
      { label: "Monthly renewal upcoming", workspace: "Replit - Platform", time: "1w ago" },
    ],
    people: [
      { name: "Nadia Torres", title: "Head of Platform", initials: "NT" },
      { name: "Leo Chan", title: "Education Lead", initials: "LC" },
      { name: "Mia Reeves", title: "COO", initials: "MR" },
    ],
    meetings: [
      { title: "Replit — Annual Plan Discussion", time: "Wed, 11:00 AM", upcoming: true },
      { title: "Replit — Check-in", time: "2 weeks ago", upcoming: false },
    ],
  },
  mistral: {
    owner: "Priya Patel",
    industry: "Artificial Intelligence",
    summary: "Mistral ran a model evaluation cycle this week that generated significant internal documentation activity. High affinity for AI-powered Notion features — well positioned for the Be AI-powered play.",
    about: "Mistral AI is a French AI company building open-weight large language models. Research-heavy culture with strong documentation needs. Their Commercial footprint is growing alongside their team.",
    events: [
      { label: "Model eval docs created", workspace: "Mistral - Research", time: "2d ago" },
      { label: "AI block used 55x", workspace: "Mistral - Research", time: "3d ago" },
      { label: "3 new members added", workspace: "Mistral - GTM", time: "5d ago" },
      { label: "Research wiki expanded", workspace: "Mistral - Research", time: "1w ago" },
    ],
    people: [
      { name: "Isabelle Dumont", title: "Research Director", initials: "ID" },
      { name: "Hugo Mercier", title: "GTM Lead", initials: "HM" },
    ],
    meetings: [
      { title: "Mistral — AI Play Pitch", time: "Thu, 3:00 PM", upcoming: true },
      { title: "Mistral — Discovery", time: "Last week", upcoming: false },
    ],
  },
  lovable: {
    owner: "Sarah Chen",
    industry: "Developer Tools",
    summary: "Lovable's team built 4 new apps this week — high engagement signal. Small team but fast-growing, and their ARR trajectory suggests they'll cross into Commercial within the next quarter.",
    about: "Lovable is an AI-powered app builder that lets users create full-stack web apps through natural language. Small, high-growth team based in Stockholm. Notion used primarily for product and internal ops.",
    events: [
      { label: "4 new apps shipped", workspace: "Lovable - Product", time: "12h ago" },
      { label: "New signup flow documented", workspace: "Lovable - Product", time: "2d ago" },
      { label: "AI block used 30x", workspace: "Lovable - Product", time: "3d ago" },
      { label: "2 new members added", workspace: "Lovable - Product", time: "5d ago" },
    ],
    people: [
      { name: "Anton Björk", title: "CEO", initials: "AB" },
      { name: "Lena Holm", title: "Head of Product", initials: "LH" },
    ],
    meetings: [
      { title: "Lovable — Monetize Discussion", time: "Fri, 9:00 AM", upcoming: true },
      { title: "Lovable — Intro Call", time: "3 weeks ago", upcoming: false },
    ],
  },
  supabase: {
    owner: "David Kim",
    industry: "Cloud Infrastructure",
    summary: "Supabase's DB query volume hit a new high this week, driven by their Engineering workspace. Strong candidate for the Adopt databases outcome — they're power users of database tooling and would resonate with Notion's database features.",
    about: "Supabase is an open-source Firebase alternative offering a PostgreSQL-based backend. Engineering and DevRel teams are primary Notion users, primarily for internal docs, API references, and team planning.",
    events: [
      { label: "DB query volume record high", workspace: "Supabase - Engineering", time: "4h ago" },
      { label: "Database linked to 20 pages", workspace: "Supabase - Engineering", time: "1d ago" },
      { label: "DevRel team onboarded", workspace: "Supabase - DevRel", time: "3d ago" },
      { label: "AI block used 18x", workspace: "Supabase - Engineering", time: "5d ago" },
    ],
    people: [
      { name: "Paul Copplestone", title: "CEO", initials: "PC" },
      { name: "Div Arora", title: "Head of DevRel", initials: "DA" },
      { name: "Thor Schaeff", title: "Engineering Lead", initials: "TS" },
    ],
    meetings: [
      { title: "Supabase — Database Play", time: "Tomorrow, 1:00 PM", upcoming: true },
      { title: "Supabase — QBR", time: "Last month", upcoming: false },
    ],
  },
  loom: {
    owner: "Marcus Johnson",
    industry: "Productivity",
    summary: "Loom's Sales and Engineering teams are both active Notion workspaces. The team is sharing 40+ videos per week, suggesting strong async collaboration habits — a natural fit for Notion's collaboration play.",
    about: "Loom is a video messaging tool for async workplace communication, acquired by Atlassian in 2023. Notion usage spans Sales and Engineering, with Mid-Market footprint and room for Enterprise consolidation.",
    events: [
      { label: "40+ videos shared this week", workspace: "Loom - Sales", time: "1d ago" },
      { label: "6 new members added", workspace: "Loom - Engineering", time: "2d ago" },
      { label: "Sales playbook updated", workspace: "Loom - Sales", time: "3d ago" },
      { label: "AI block used 25x", workspace: "Loom - Engineering", time: "4d ago" },
    ],
    people: [
      { name: "Vinay Hiremath", title: "CTO", initials: "VH" },
      { name: "Steph Doerner", title: "Head of Sales", initials: "SD" },
    ],
    meetings: [
      { title: "Loom — Collab Play Review", time: "Wed, 2:00 PM", upcoming: true },
      { title: "Loom — Enterprise Discussion", time: "Last week", upcoming: false },
    ],
  },
}

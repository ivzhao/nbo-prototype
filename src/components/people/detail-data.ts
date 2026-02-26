export type PersonEvent = {
  label: string
  workspace: string
  time: string
}

export type PersonWorkspace = {
  name: string
  role: "Admin" | "Member" | "Guest"
  lastActive: string
}

export type PersonMeeting = {
  title: string
  time: string
  upcoming: boolean
}

export type Message = {
  id: string
  subject: string
  signal: string
  body: string
}

export type PersonDetail = {
  email: string
  phone: string | null
  linkedIn: string | null
  department: string
  manager: string | null
  summary: string
  events: PersonEvent[]
  workspaces: PersonWorkspace[]
  meetings: PersonMeeting[]
  nextMessages: Message[]
}

export const personDetails: Record<string, PersonDetail> = {
  // Linear
  "1": {
    email: "alex.nguyen@linear.app",
    phone: "+1 (415) 555-0101",
    linkedIn: "alexnguyen",
    department: "Engineering",
    manager: "Clara Moss",
    summary: "Alex is a highly engaged VP of Engineering at Linear with a strong AI adoption profile. He's been actively exploring Notion AI features and has the authority to drive an Enterprise expansion. Recent activity suggests he's evaluating tools for scaling their engineering documentation.",
    events: [
      { label: "Viewed AI features page", workspace: "Linear - Engineering", time: "1d ago" },
      { label: "Created 5 new pages", workspace: "Linear - Engineering", time: "2d ago" },
      { label: "Invited 3 team members", workspace: "Linear - Design", time: "4d ago" },
      { label: "Used AI block 12x", workspace: "Linear - Engineering", time: "5d ago" },
    ],
    workspaces: [
      { name: "Linear - Engineering", role: "Admin", lastActive: "2h ago" },
      { name: "Linear - Design", role: "Admin", lastActive: "1d ago" },
      { name: "Linear - Product", role: "Member", lastActive: "3d ago" },
      { name: "Linear - Ops", role: "Member", lastActive: "1w ago" },
    ],
    meetings: [
      { title: "Linear — Champion Sync", time: "Today, 1:00 PM", upcoming: true },
      { title: "Linear — QBR Prep", time: "Thu, 10:00 AM", upcoming: true },
      { title: "Linear — Intro Call", time: "Last week", upcoming: false },
    ],
    nextMessages: [
      {
        id: "alex-1",
        subject: "Your team's AI usage is impressive",
        signal: "Used AI blocks 12x this week in Linear - Engineering.",
        body: "Hi Alex, I noticed your engineering team has been actively using AI blocks — 12 times this week alone. That's a strong signal your team sees value in AI-assisted workflows. I'd love to show you how other engineering leaders are pairing AI blocks with structured databases to automate project briefs and sprint planning.",
      },
      {
        id: "alex-2",
        subject: "Scaling your engineering docs",
        signal: "Created 5 new pages and invited 3 team members this week.",
        body: "Hi Alex, with 5 new pages created and 3 new team members onboarded this week, your team is clearly scaling fast. The challenge now is keeping everyone aligned without creating documentation debt. Happy to share some templates that engineering teams at your stage use to keep docs evergreen.",
      },
    ],
  },
  "2": {
    email: "clara.moss@linear.app",
    phone: "+1 (415) 555-0102",
    linkedIn: "claramoss",
    department: "Executive",
    manager: null,
    summary: "Clara is the CTO at Linear and a key decision-maker for Enterprise purchases. She's been less active recently but has high influence over technical tool adoption. Re-engagement with a strategic, executive-level pitch could unlock expansion.",
    events: [
      { label: "Viewed pricing page", workspace: "Linear - Engineering", time: "1w ago" },
      { label: "Downloaded security whitepaper", workspace: "Linear - Engineering", time: "2w ago" },
    ],
    workspaces: [
      { name: "Linear - Engineering", role: "Admin", lastActive: "1w ago" },
      { name: "Linear - Executive", role: "Admin", lastActive: "2w ago" },
    ],
    meetings: [
      { title: "Linear — Executive Review", time: "Next week", upcoming: true },
      { title: "Linear — Security Discussion", time: "Last month", upcoming: false },
    ],
    nextMessages: [
      {
        id: "clara-1",
        subject: "Enterprise security for Linear",
        signal: "Downloaded security whitepaper 2 weeks ago.",
        body: "Hi Clara, I noticed you reviewed our security documentation recently. For CTOs evaluating Enterprise, security and compliance are usually top of mind. I'd be happy to connect you directly with our security team to answer any specific questions about SOC 2, SSO, or data residency.",
      },
    ],
  },
  "3": {
    email: "ryan.park@linear.app",
    phone: "+1 (415) 555-0103",
    linkedIn: "ryanpark",
    department: "IT",
    manager: "Alex Nguyen",
    summary: "Ryan is the Director of IT at Linear and manages tool procurement and access controls. He hasn't adopted AI features yet but is actively involved in workspace administration. Engaging him on admin capabilities could drive adoption.",
    events: [
      { label: "Updated team permissions", workspace: "Linear - Engineering", time: "5d ago" },
      { label: "Added SSO configuration", workspace: "Linear - Engineering", time: "1w ago" },
    ],
    workspaces: [
      { name: "Linear - Engineering", role: "Admin", lastActive: "5d ago" },
    ],
    meetings: [
      { title: "Linear — IT Sync", time: "Wed, 2:00 PM", upcoming: true },
    ],
    nextMessages: [
      {
        id: "ryan-1",
        subject: "Streamline your admin workflows",
        signal: "Updated permissions and SSO configuration recently.",
        body: "Hi Ryan, I saw you've been configuring SSO and permissions for Linear's workspace. Enterprise unlocks advanced admin controls like audit logs, SCIM provisioning, and granular permissions that make IT management much easier at scale. Happy to walk through what that looks like.",
      },
    ],
  },
  // Vercel
  "4": {
    email: "maya.rodriguez@vercel.com",
    phone: "+1 (415) 555-0104",
    linkedIn: "mayarodriguez",
    department: "DevOps",
    manager: "Tom Walsh",
    summary: "Maya is a highly sophisticated Director of DevOps at Vercel with the highest activity score in the account. She's actively exploring AI features and has influence over engineering tooling decisions. A strong candidate for championing Enterprise adoption.",
    events: [
      { label: "Used AI summary on 8 pages", workspace: "Vercel - Engineering", time: "1d ago" },
      { label: "Created deployment runbook", workspace: "Vercel - Engineering", time: "2d ago" },
      { label: "Linked 5 databases", workspace: "Vercel - Product", time: "3d ago" },
      { label: "Invited 2 team members", workspace: "Vercel - Engineering", time: "5d ago" },
    ],
    workspaces: [
      { name: "Vercel - Engineering", role: "Admin", lastActive: "1d ago" },
      { name: "Vercel - Product", role: "Member", lastActive: "2d ago" },
      { name: "Vercel - DevRel", role: "Member", lastActive: "1w ago" },
    ],
    meetings: [
      { title: "Vercel — Expansion Discovery", time: "Today, 10:30 AM", upcoming: true },
      { title: "Vercel — Enterprise Pitch", time: "Fri, 2:00 PM", upcoming: true },
    ],
    nextMessages: [
      {
        id: "maya-1",
        subject: "Your deployment docs are best-in-class",
        signal: "Created deployment runbook and used AI summaries 8x this week.",
        body: "Hi Maya, I saw you created a deployment runbook and have been actively using AI summaries — that's exactly how the best DevOps teams are using Notion. I'd love to show you how to connect your runbooks to automated alerts and incident response workflows.",
      },
    ],
  },
  "5": {
    email: "tom.walsh@vercel.com",
    phone: "+1 (415) 555-0105",
    linkedIn: "tomwalsh",
    department: "Finance",
    manager: null,
    summary: "Tom is the CFO at Vercel and the key financial decision-maker. He's churned from active usage but retains budget authority. Re-engagement should focus on ROI and cost consolidation rather than features.",
    events: [
      { label: "Viewed billing page", workspace: "Vercel - Finance", time: "2w ago" },
    ],
    workspaces: [
      { name: "Vercel - Finance", role: "Admin", lastActive: "2w ago" },
    ],
    meetings: [
      { title: "Vercel — Budget Review", time: "Next month", upcoming: true },
    ],
    nextMessages: [
      {
        id: "tom-1",
        subject: "Consolidate your tool spend",
        signal: "Three separate workspaces with overlapping functionality.",
        body: "Hi Tom, Vercel currently has three active Notion workspaces running independently. Consolidating onto a single Enterprise workspace typically saves 20-30% on total tool spend while improving cross-team visibility. Happy to put together a cost analysis.",
      },
    ],
  },
  "6": {
    email: "jess.kim@vercel.com",
    phone: "+1 (415) 555-0106",
    linkedIn: "jesskim",
    department: "Product",
    manager: "Maya Rodriguez",
    summary: "Jess is Head of Product at Vercel with strong AI adoption and consistent activity. She's a key influencer for product team tooling and could champion Notion adoption across product and engineering.",
    events: [
      { label: "Created product roadmap", workspace: "Vercel - Product", time: "3d ago" },
      { label: "Used AI block 6x", workspace: "Vercel - Product", time: "4d ago" },
      { label: "Commented on 12 pages", workspace: "Vercel - Product", time: "5d ago" },
    ],
    workspaces: [
      { name: "Vercel - Product", role: "Admin", lastActive: "3d ago" },
      { name: "Vercel - Engineering", role: "Member", lastActive: "5d ago" },
    ],
    meetings: [
      { title: "Vercel — Product Sync", time: "Tomorrow, 11:00 AM", upcoming: true },
    ],
    nextMessages: [
      {
        id: "jess-1",
        subject: "Connect your roadmap to execution",
        signal: "Created product roadmap and actively commenting on pages.",
        body: "Hi Jess, I saw you recently built out a product roadmap in Notion. The teams that get the most value connect their roadmaps directly to engineering sprints and customer feedback databases. I'd love to show you a setup that keeps everything in sync automatically.",
      },
    ],
  },
  // Anthropic
  "7": {
    email: "priya.patel@anthropic.com",
    phone: "+1 (415) 555-0107",
    linkedIn: "priyapatel",
    department: "Engineering",
    manager: null,
    summary: "Priya is the Head of Engineering at Anthropic and your highest-priority contact. With a sophistication score of 95 and 9 active workspaces, she's deeply embedded in Notion. Her engagement signals strong expansion potential at the Enterprise level.",
    events: [
      { label: "API usage spike 3x", workspace: "Anthropic - Research", time: "6h ago" },
      { label: "Created 15 new pages", workspace: "Anthropic - Engineering", time: "1d ago" },
      { label: "Onboarded 10 members", workspace: "Anthropic - Research", time: "2d ago" },
      { label: "Used AI block 50x", workspace: "Anthropic - Research", time: "3d ago" },
    ],
    workspaces: [
      { name: "Anthropic - Research", role: "Admin", lastActive: "6h ago" },
      { name: "Anthropic - Engineering", role: "Admin", lastActive: "1d ago" },
      { name: "Anthropic - Policy", role: "Member", lastActive: "3d ago" },
    ],
    meetings: [
      { title: "Anthropic — QBR Prep", time: "Today, 9:00 AM", upcoming: true },
      { title: "Anthropic — Enterprise Review", time: "Wed, 11:00 AM", upcoming: true },
    ],
    nextMessages: [
      {
        id: "priya-1",
        subject: "Your API usage is up 3x — let's talk scale",
        signal: "API usage spiked 3x this week across Anthropic - Research.",
        body: "Hi Priya, your API usage is up 3x this week — that's impressive growth. As Anthropic scales, coordinating research, engineering, and policy becomes the real challenge. I'd love to explore how Notion AI could help your teams maintain velocity without losing institutional context.",
      },
      {
        id: "priya-2",
        subject: "10 new researchers need to ramp fast",
        signal: "10 new members added to Anthropic - Research this week.",
        body: "Hi Priya, 10 new members joined Research this week — that's significant growth. The fastest-ramping research teams use Notion to make new hires self-sufficient in days, not weeks. Happy to share the onboarding templates that work best for technical teams.",
      },
    ],
  },
  "8": {
    email: "dan.liu@anthropic.com",
    phone: "+1 (415) 555-0108",
    linkedIn: "danliu",
    department: "Operations",
    manager: "Priya Patel",
    summary: "Dan is VP of Operations at Anthropic with moderate activity. He's tried AI features but hasn't fully adopted them. Re-engaging him on operational use cases could unlock broader adoption across the ops team.",
    events: [
      { label: "Viewed integrations page", workspace: "Anthropic - Ops", time: "1w ago" },
      { label: "Created ops playbook", workspace: "Anthropic - Ops", time: "2w ago" },
    ],
    workspaces: [
      { name: "Anthropic - Ops", role: "Admin", lastActive: "1w ago" },
      { name: "Anthropic - Engineering", role: "Guest", lastActive: "2w ago" },
    ],
    meetings: [
      { title: "Anthropic — Ops Review", time: "Next week", upcoming: true },
    ],
    nextMessages: [
      {
        id: "dan-1",
        subject: "Automate your ops playbooks",
        signal: "Created ops playbook but hasn't used AI features recently.",
        body: "Hi Dan, I noticed you built an ops playbook recently. The ops teams getting the most ROI are using Notion AI to auto-generate runbooks, summarize incident reports, and keep SOPs up to date. I'd love to show you how that works in practice.",
      },
    ],
  },
  // Cursor
  "9": {
    email: "alex.thompson@cursor.sh",
    phone: "+1 (415) 555-0109",
    linkedIn: "alexthompson",
    department: "Executive",
    manager: null,
    summary: "Alex is the CTO and co-founder of Cursor with high AI adoption and engagement. As a technical leader at a fast-growing startup, he's the ideal champion for driving team-wide Notion adoption.",
    events: [
      { label: "Used AI block 15x", workspace: "Cursor - Core", time: "4d ago" },
      { label: "Created engineering wiki", workspace: "Cursor - Core", time: "5d ago" },
      { label: "Invited 5 team members", workspace: "Cursor - Core", time: "1w ago" },
    ],
    workspaces: [
      { name: "Cursor - Core", role: "Admin", lastActive: "4d ago" },
      { name: "Cursor - Growth", role: "Admin", lastActive: "1w ago" },
    ],
    meetings: [
      { title: "Cursor — New Business Demo", time: "Today, 3:00 PM", upcoming: true },
      { title: "Cursor — Follow-up", time: "Next Mon, 10:00 AM", upcoming: true },
    ],
    nextMessages: [
      {
        id: "alexT-1",
        subject: "Your AI usage signals a power team",
        signal: "Used AI blocks 15x and built an engineering wiki this week.",
        body: "Hi Alex, your team used AI blocks 15 times this week — that's unusually high for a team your size. Combined with the new engineering wiki, it's clear you're building a culture of documentation. I'd love to show you how to take that to the next level with structured databases.",
      },
    ],
  },
  "10": {
    email: "rachel.green@cursor.sh",
    phone: "+1 (415) 555-0110",
    linkedIn: "rachelgreen",
    department: "Engineering",
    manager: "Alex Thompson",
    summary: "Rachel is an Engineering Manager at Cursor with solid AI adoption. She's actively engaged and could be a key champion for driving adoption within the engineering team.",
    events: [
      { label: "Created sprint planning doc", workspace: "Cursor - Core", time: "3d ago" },
      { label: "Used AI summary 4x", workspace: "Cursor - Core", time: "4d ago" },
    ],
    workspaces: [
      { name: "Cursor - Core", role: "Member", lastActive: "3d ago" },
    ],
    meetings: [
      { title: "Cursor — Team Sync", time: "Thu, 2:00 PM", upcoming: true },
    ],
    nextMessages: [
      {
        id: "rachel-1",
        subject: "Level up your sprint planning",
        signal: "Created sprint planning doc and using AI summaries actively.",
        body: "Hi Rachel, I saw you've been using AI summaries for sprint planning — smart approach. The engineering teams that ship fastest connect their sprint docs directly to project databases with automated status updates. Happy to show you a 15-minute setup.",
      },
    ],
  },
  "11": {
    email: "kevin.zhao@cursor.sh",
    phone: "+1 (415) 555-0111",
    linkedIn: "kevinzhao",
    department: "IT",
    manager: "Alex Thompson",
    summary: "Kevin is Director of IT at Cursor but hasn't adopted AI features and is showing slipping activity. Re-engagement should focus on admin and security capabilities rather than productivity features.",
    events: [
      { label: "Reviewed security settings", workspace: "Cursor - Core", time: "1w ago" },
    ],
    workspaces: [
      { name: "Cursor - Core", role: "Admin", lastActive: "1w ago" },
    ],
    meetings: [],
    nextMessages: [
      {
        id: "kevin-1",
        subject: "Security controls for growing teams",
        signal: "Reviewed security settings but activity has dropped.",
        body: "Hi Kevin, I noticed you reviewed security settings recently. As Cursor grows, having granular access controls and audit logs becomes essential. I'd love to walk you through the admin capabilities that IT teams at your stage find most valuable.",
      },
    ],
  },
  // Perplexity
  "12": {
    email: "sophie.chen@perplexity.ai",
    phone: "+1 (415) 555-0112",
    linkedIn: "sophiechen",
    department: "Design",
    manager: null,
    summary: "Sophie is VP of Design at Perplexity with exceptional engagement and AI adoption. With 8 active workspaces, she's deeply embedded in Notion and a strong candidate for championing Enterprise adoption.",
    events: [
      { label: "Led design workshop", workspace: "Perplexity - Design", time: "2d ago" },
      { label: "Created design system docs", workspace: "Perplexity - Design", time: "3d ago" },
      { label: "Used AI block 20x", workspace: "Perplexity - Design", time: "4d ago" },
    ],
    workspaces: [
      { name: "Perplexity - Design", role: "Admin", lastActive: "2d ago" },
      { name: "Perplexity - Product", role: "Member", lastActive: "3d ago" },
    ],
    meetings: [
      { title: "Perplexity — Design Review", time: "Tomorrow, 10:00 AM", upcoming: true },
    ],
    nextMessages: [
      {
        id: "sophie-1",
        subject: "Your design system is impressive",
        signal: "Created design system docs and used AI 20x this week.",
        body: "Hi Sophie, I saw you've been building out a design system in Notion with heavy AI usage. The design teams that scale best connect their system docs directly to component libraries and Figma. I'd love to show you how that integration works.",
      },
    ],
  },
  "13": {
    email: "marcus.lee@perplexity.ai",
    phone: "+1 (415) 555-0113",
    linkedIn: "marcuslee",
    department: "Engineering",
    manager: "Sophie Chen",
    summary: "Marcus is Head of Engineering at Perplexity with moderate engagement. He's tried AI features but hasn't fully adopted them. Targeted outreach on engineering-specific use cases could drive deeper adoption.",
    events: [
      { label: "Updated API docs", workspace: "Perplexity - Engineering", time: "5d ago" },
      { label: "Commented on product spec", workspace: "Perplexity - Product", time: "1w ago" },
    ],
    workspaces: [
      { name: "Perplexity - Engineering", role: "Admin", lastActive: "5d ago" },
      { name: "Perplexity - Product", role: "Member", lastActive: "1w ago" },
    ],
    meetings: [
      { title: "Perplexity — Eng Sync", time: "Wed, 3:00 PM", upcoming: true },
    ],
    nextMessages: [
      {
        id: "marcus-1",
        subject: "Keep your API docs in sync",
        signal: "Updated API docs recently but activity has slowed.",
        body: "Hi Marcus, I noticed you updated API docs last week. The challenge with API documentation is keeping it in sync with actual code changes. I'd love to show you how engineering teams are using Notion databases to automate doc updates when specs change.",
      },
    ],
  },
  // Replit
  "14": {
    email: "amanda.foster@replit.com",
    phone: "+1 (415) 555-0114",
    linkedIn: "amandafoster",
    department: "Revenue Operations",
    manager: null,
    summary: "Amanda is VP of Revenue Operations at Replit but has churned from active usage. Her low engagement score suggests she may not be the right champion, but her role gives her influence over tool procurement.",
    events: [
      { label: "Received intro email", workspace: "Replit - RevOps", time: "2w ago" },
    ],
    workspaces: [
      { name: "Replit - RevOps", role: "Admin", lastActive: "2w ago" },
    ],
    meetings: [],
    nextMessages: [
      {
        id: "amanda-1",
        subject: "RevOps teams love Notion databases",
        signal: "Low engagement but potential RevOps use case.",
        body: "Hi Amanda, RevOps teams are some of Notion's biggest power users — they use databases to track pipeline, forecast, and connect CRM data to team planning. I'd love to show you what that looks like if you have 15 minutes this week.",
      },
    ],
  },
  "15": {
    email: "michael.torres@replit.com",
    phone: "+1 (415) 555-0115",
    linkedIn: "michaeltorres",
    department: "IT",
    manager: "Chris Evans",
    summary: "Michael is IT Director at Replit with moderate engagement. He's tried AI features and maintains consistent activity. Engaging him on admin and IT use cases could drive broader adoption.",
    events: [
      { label: "Configured SAML SSO", workspace: "Replit - Platform", time: "4d ago" },
      { label: "Updated user permissions", workspace: "Replit - Platform", time: "1w ago" },
    ],
    workspaces: [
      { name: "Replit - Platform", role: "Admin", lastActive: "4d ago" },
      { name: "Replit - Education", role: "Member", lastActive: "1w ago" },
    ],
    meetings: [
      { title: "Replit — IT Review", time: "Fri, 11:00 AM", upcoming: true },
    ],
    nextMessages: [
      {
        id: "michael-1",
        subject: "Your SSO setup looks solid",
        signal: "Configured SAML SSO and actively managing permissions.",
        body: "Hi Michael, I saw you recently configured SAML SSO — that's a key step for Enterprise readiness. The IT teams that get the most value also use audit logs and SCIM provisioning. Happy to walk you through what that unlocks.",
      },
    ],
  },
  "16": {
    email: "chris.evans@replit.com",
    phone: "+1 (415) 555-0116",
    linkedIn: "chrisevans",
    department: "Executive",
    manager: null,
    summary: "Chris is Chief of Staff at Replit with strong AI adoption and engagement. He's a key influencer for cross-functional initiatives and could champion Notion adoption at the executive level.",
    events: [
      { label: "Created exec dashboard", workspace: "Replit - Executive", time: "1d ago" },
      { label: "Used AI summary 8x", workspace: "Replit - Platform", time: "2d ago" },
      { label: "Shared 5 pages externally", workspace: "Replit - Executive", time: "3d ago" },
    ],
    workspaces: [
      { name: "Replit - Executive", role: "Admin", lastActive: "1d ago" },
      { name: "Replit - Platform", role: "Member", lastActive: "2d ago" },
    ],
    meetings: [
      { title: "Replit — Exec Sync", time: "Tomorrow, 9:00 AM", upcoming: true },
    ],
    nextMessages: [
      {
        id: "chris-1",
        subject: "Your exec dashboard is a great start",
        signal: "Created exec dashboard and using AI summaries heavily.",
        body: "Hi Chris, I saw you built an exec dashboard and have been using AI summaries actively. Chiefs of Staff who get the most value connect their dashboards directly to team OKRs and project databases. I'd love to show you a setup that keeps leadership always up to date.",
      },
    ],
  },
  // Supabase
  "17": {
    email: "nina.okafor@supabase.com",
    phone: "+1 (415) 555-0117",
    linkedIn: "ninaokafor",
    department: "Engineering",
    manager: "David Park",
    summary: "Nina is Director of Engineering at Supabase with exceptional engagement across 10 workspaces. Her high sophistication score and AI adoption make her a top candidate for Enterprise expansion.",
    events: [
      { label: "Created DB documentation", workspace: "Supabase - Engineering", time: "1w ago" },
      { label: "Used AI block 25x", workspace: "Supabase - Engineering", time: "1w ago" },
      { label: "Linked 20 database pages", workspace: "Supabase - Engineering", time: "2w ago" },
    ],
    workspaces: [
      { name: "Supabase - Engineering", role: "Admin", lastActive: "1w ago" },
      { name: "Supabase - DevRel", role: "Member", lastActive: "2w ago" },
    ],
    meetings: [
      { title: "Supabase — Database Play", time: "Tomorrow, 1:00 PM", upcoming: true },
    ],
    nextMessages: [
      {
        id: "nina-1",
        subject: "Your database docs are power-user level",
        signal: "Created extensive DB documentation and linked 20 pages.",
        body: "Hi Nina, I saw you've built out extensive database documentation with 20+ linked pages — that's power-user level. The engineering teams that scale best treat their Notion databases as the source of truth for all technical decisions. I'd love to show you some advanced patterns.",
      },
    ],
  },
  "18": {
    email: "david.park@supabase.com",
    phone: "+1 (415) 555-0118",
    linkedIn: "davidpark",
    department: "Executive",
    manager: null,
    summary: "David is the CTO at Supabase but shows slipping activity and hasn't adopted AI features. He's a key decision-maker but may need executive-level messaging focused on strategic value rather than features.",
    events: [
      { label: "Viewed Enterprise pricing", workspace: "Supabase - Executive", time: "3w ago" },
    ],
    workspaces: [
      { name: "Supabase - Executive", role: "Admin", lastActive: "3w ago" },
      { name: "Supabase - Engineering", role: "Guest", lastActive: "1mo ago" },
    ],
    meetings: [
      { title: "Supabase — Exec Review", time: "Next month", upcoming: true },
    ],
    nextMessages: [
      {
        id: "david-1",
        subject: "Enterprise for fast-scaling eng teams",
        signal: "Viewed Enterprise pricing but activity has dropped.",
        body: "Hi David, I noticed you looked at Enterprise pricing recently. For CTOs scaling engineering orgs, Enterprise unlocks the admin controls, SSO, and audit capabilities that become essential. Happy to walk through the ROI case if that's helpful.",
      },
    ],
  },
  // Loom
  "19": {
    email: "jennifer.wu@loom.com",
    phone: "+1 (415) 555-0119",
    linkedIn: "jenniferwu",
    department: "Product",
    manager: "Vinay Hiremath",
    summary: "Jennifer is Head of Product at Loom with strong AI adoption and consistent engagement. She's deeply embedded in Notion across 7 workspaces and could champion adoption across product and engineering.",
    events: [
      { label: "Updated product roadmap", workspace: "Loom - Product", time: "2d ago" },
      { label: "Used AI block 10x", workspace: "Loom - Product", time: "3d ago" },
      { label: "Created feature spec", workspace: "Loom - Product", time: "4d ago" },
    ],
    workspaces: [
      { name: "Loom - Product", role: "Admin", lastActive: "2d ago" },
      { name: "Loom - Engineering", role: "Member", lastActive: "4d ago" },
    ],
    meetings: [
      { title: "Loom — Product Sync", time: "Wed, 10:00 AM", upcoming: true },
    ],
    nextMessages: [
      {
        id: "jennifer-1",
        subject: "Connect your roadmap to customer feedback",
        signal: "Updated product roadmap and creating feature specs actively.",
        body: "Hi Jennifer, I saw you've been actively maintaining the product roadmap and writing feature specs. The product teams that ship the best features connect their roadmaps directly to customer feedback databases. I'd love to show you how that workflow looks.",
      },
    ],
  },
  "20": {
    email: "marcus.johnson@loom.com",
    phone: "+1 (415) 555-0120",
    linkedIn: "marcusjohnson",
    department: "Finance",
    manager: null,
    summary: "Marcus is the CFO at Loom but has churned from active usage. His role gives him budget authority but his low engagement suggests he may not be the right champion. ROI-focused messaging is essential.",
    events: [
      { label: "Received renewal notice", workspace: "Loom - Finance", time: "3w ago" },
    ],
    workspaces: [
      { name: "Loom - Finance", role: "Admin", lastActive: "3w ago" },
    ],
    meetings: [],
    nextMessages: [
      {
        id: "marcus-1",
        subject: "Your renewal is coming up",
        signal: "Renewal notice sent 3 weeks ago, low recent activity.",
        body: "Hi Marcus, I wanted to reach out ahead of Loom's renewal. Given your team's usage patterns, there may be an opportunity to consolidate workspaces and reduce overall spend while improving cross-team visibility. Happy to put together an analysis.",
      },
    ],
  },
}

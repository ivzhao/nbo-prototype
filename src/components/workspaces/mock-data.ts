export function workspaceSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

export type Workspace = {
  name: string
  account: string
  plan: "Free" | "Plus" | "Business" | "Enterprise"
  members: number
  activeMembers: number
  pages: number
  lastEvent: string
  recentEvents: { event: string; time: string }[]
  priorityRank: number
  readinessScore: number
  hasAiAddOn: boolean
  aiEnabled: boolean
  aiActionsL28: number
  numAgents: number
  meetingNotesL28Days: number
  isolationRate: number
  density: number
  createdMonthsAgo: number
  outcome: string
  alternativeOutcomes: string[]
  strategy: string
}

export const workspaces: Workspace[] = [
  // Linear
  {
    name: "linear-engineering", priorityRank: 2, account: "linear", plan: "Business", members: 42, activeMembers: 38, pages: 1840,
    lastEvent: "Agent workflow ran · 2h ago",
    recentEvents: [
      { event: "Agent workflow ran",   time: "2h ago" },
      { event: "New member joined",    time: "1d ago" },
      { event: "Meeting notes started", time: "3d ago" },
      { event: "Database created",     time: "1w ago" },
    ],
    readinessScore: 94, hasAiAddOn: true, aiEnabled: true, aiActionsL28: 2400, numAgents: 6, meetingNotesL28Days: 18, isolationRate: 0.08, density: 0.71, createdMonthsAgo: 36, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
  {
    name: "linear-design", priorityRank: 16, account: "linear", plan: "Plus", members: 12, activeMembers: 9, pages: 430,
    lastEvent: "New member joined · 1d ago",
    recentEvents: [
      { event: "New member joined",  time: "1d ago" },
      { event: "Page shared",        time: "3d ago" },
      { event: "Invitation sent",    time: "1w ago" },
    ],
    readinessScore: 72, hasAiAddOn: false, aiEnabled: true, aiActionsL28: 320, numAgents: 2, meetingNotesL28Days: 8, isolationRate: 0.25, density: 0.48, createdMonthsAgo: 24, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
  {
    name: "linear-marketing", priorityRank: 21, account: "linear", plan: "Plus", members: 8, activeMembers: 5, pages: 210,
    lastEvent: "Page created · 3d ago",
    recentEvents: [
      { event: "Page created",     time: "3d ago" },
      { event: "Member removed",   time: "1w ago" },
    ],
    readinessScore: 61, hasAiAddOn: false, aiEnabled: false, aiActionsL28: 40, numAgents: 0, meetingNotesL28Days: 2, isolationRate: 0.38, density: 0.32, createdMonthsAgo: 18, strategy: "Custom", outcome: "—", alternativeOutcomes: [],
  },
  // Vercel
  {
    name: "vercel-product", priorityRank: 3, account: "vercel", plan: "Enterprise", members: 120, activeMembers: 108, pages: 5200,
    lastEvent: "Meeting notes started · 1h ago",
    recentEvents: [
      { event: "Meeting notes started", time: "1h ago" },
      { event: "Agent deployed",        time: "2d ago" },
      { event: "New teamspace created", time: "4d ago" },
      { event: "Usage spike",           time: "1w ago" },
    ],
    readinessScore: 91, hasAiAddOn: true, aiEnabled: true, aiActionsL28: 4200, numAgents: 8, meetingNotesL28Days: 22, isolationRate: 0.06, density: 0.78, createdMonthsAgo: 48, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
  {
    name: "vercel-engineering", priorityRank: 6, account: "vercel", plan: "Enterprise", members: 210, activeMembers: 185, pages: 8900,
    lastEvent: "AI usage spike · 30m ago",
    recentEvents: [
      { event: "AI usage spike",     time: "30m ago" },
      { event: "Agent workflow ran", time: "1d ago" },
      { event: "New member joined",  time: "2d ago" },
      { event: "Admin added",        time: "5d ago" },
    ],
    readinessScore: 88, hasAiAddOn: true, aiEnabled: true, aiActionsL28: 5800, numAgents: 7, meetingNotesL28Days: 24, isolationRate: 0.04, density: 0.82, createdMonthsAgo: 42, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
  {
    name: "vercel-marketing", priorityRank: 19, account: "vercel", plan: "Business", members: 18, activeMembers: 11, pages: 640,
    lastEvent: "Support ticket · 2d ago",
    recentEvents: [
      { event: "Support ticket",      time: "2d ago" },
      { event: "Plan upgrade viewed", time: "5d ago" },
      { event: "Usage drop",          time: "2w ago" },
    ],
    readinessScore: 67, hasAiAddOn: false, aiEnabled: true, aiActionsL28: 60, numAgents: 0, meetingNotesL28Days: 3, isolationRate: 0.42, density: 0.28, createdMonthsAgo: 30, strategy: "Custom", outcome: "—", alternativeOutcomes: [],
  },
  // Anthropic
  {
    name: "anthropic-research", priorityRank: 1, account: "anthropic", plan: "Enterprise", members: 310, activeMembers: 290, pages: 12400,
    lastEvent: "Agent deployed · 1h ago",
    recentEvents: [
      { event: "Agent deployed",        time: "1h ago" },
      { event: "Meeting notes started", time: "4h ago" },
      { event: "New member joined",     time: "1d ago" },
      { event: "Database created",      time: "3d ago" },
    ],
    readinessScore: 96, hasAiAddOn: true, aiEnabled: true, aiActionsL28: 8600, numAgents: 12, meetingNotesL28Days: 26, isolationRate: 0.03, density: 0.88, createdMonthsAgo: 54, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
  {
    name: "anthropic-policy", priorityRank: 10, account: "anthropic", plan: "Business", members: 45, activeMembers: 38, pages: 1900,
    lastEvent: "New teamspace created · 4h ago",
    recentEvents: [
      { event: "New teamspace created", time: "4h ago" },
      { event: "Admin added",           time: "2d ago" },
      { event: "Member role changed",   time: "5d ago" },
      { event: "New integration",       time: "1w ago" },
    ],
    readinessScore: 83, hasAiAddOn: false, aiEnabled: true, aiActionsL28: 1400, numAgents: 4, meetingNotesL28Days: 14, isolationRate: 0.12, density: 0.64, createdMonthsAgo: 36, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
  // Cursor
  {
    name: "cursor-core", priorityRank: 4, account: "cursor", plan: "Business", members: 28, activeMembers: 25, pages: 980,
    lastEvent: "Database created · 3h ago",
    recentEvents: [
      { event: "Database created",     time: "3h ago" },
      { event: "Agent workflow ran",   time: "1d ago" },
      { event: "New member joined",    time: "3d ago" },
      { event: "Meeting notes started", time: "1w ago" },
    ],
    readinessScore: 91, hasAiAddOn: true, aiEnabled: true, aiActionsL28: 1800, numAgents: 5, meetingNotesL28Days: 16, isolationRate: 0.09, density: 0.72, createdMonthsAgo: 28, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
  {
    name: "cursor-growth", priorityRank: 13, account: "cursor", plan: "Plus", members: 7, activeMembers: 5, pages: 190,
    lastEvent: "Invitation sent · 1d ago",
    recentEvents: [
      { event: "Invitation sent",  time: "1d ago" },
      { event: "Page shared",      time: "4d ago" },
    ],
    readinessScore: 74, hasAiAddOn: false, aiEnabled: true, aiActionsL28: 180, numAgents: 1, meetingNotesL28Days: 6, isolationRate: 0.29, density: 0.44, createdMonthsAgo: 12, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
  // Perplexity
  {
    name: "perplexity-product", priorityRank: 7, account: "perplexity", plan: "Business", members: 35, activeMembers: 30, pages: 1200,
    lastEvent: "Workflow automated · 5h ago",
    recentEvents: [
      { event: "Workflow automated",    time: "5h ago" },
      { event: "Agent created",         time: "2d ago" },
      { event: "New member joined",     time: "4d ago" },
      { event: "Meeting notes started", time: "1w ago" },
    ],
    readinessScore: 88, hasAiAddOn: true, aiEnabled: true, aiActionsL28: 1600, numAgents: 5, meetingNotesL28Days: 18, isolationRate: 0.11, density: 0.68, createdMonthsAgo: 30, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
  {
    name: "perplexity-ops", priorityRank: 20, account: "perplexity", plan: "Plus", members: 14, activeMembers: 9, pages: 380,
    lastEvent: "Member removed · 2d ago",
    recentEvents: [
      { event: "Member removed",      time: "2d ago" },
      { event: "Support ticket",      time: "1w ago" },
      { event: "Page created",        time: "2w ago" },
    ],
    readinessScore: 65, hasAiAddOn: false, aiEnabled: false, aiActionsL28: 30, numAgents: 0, meetingNotesL28Days: 1, isolationRate: 0.44, density: 0.26, createdMonthsAgo: 22, strategy: "Custom", outcome: "—", alternativeOutcomes: [],
  },
  // Replit
  {
    name: "replit-platform", priorityRank: 11, account: "replit", plan: "Enterprise", members: 95, activeMembers: 72, pages: 4100,
    lastEvent: "Admin added · 6h ago",
    recentEvents: [
      { event: "Admin added",       time: "6h ago" },
      { event: "Usage spike",       time: "2d ago" },
      { event: "New member joined", time: "4d ago" },
      { event: "Support ticket",    time: "1w ago" },
    ],
    readinessScore: 78, hasAiAddOn: false, aiEnabled: true, aiActionsL28: 840, numAgents: 3, meetingNotesL28Days: 12, isolationRate: 0.18, density: 0.56, createdMonthsAgo: 40, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
  {
    name: "replit-education", priorityRank: 17, account: "replit", plan: "Business", members: 52, activeMembers: 38, pages: 2200,
    lastEvent: "Content exported · 1d ago",
    recentEvents: [
      { event: "Content exported",    time: "1d ago" },
      { event: "New teamspace created", time: "3d ago" },
      { event: "Plan upgrade viewed", time: "1w ago" },
    ],
    readinessScore: 71, hasAiAddOn: false, aiEnabled: true, aiActionsL28: 520, numAgents: 2, meetingNotesL28Days: 9, isolationRate: 0.24, density: 0.46, createdMonthsAgo: 32, strategy: "Custom", outcome: "—", alternativeOutcomes: [],
  },
  // Mistral
  {
    name: "mistral-research", priorityRank: 9, account: "mistral", plan: "Enterprise", members: 88, activeMembers: 76, pages: 3400,
    lastEvent: "Agent created · 3h ago",
    recentEvents: [
      { event: "Agent created",         time: "3h ago" },
      { event: "Meeting notes started", time: "1d ago" },
      { event: "Database created",      time: "3d ago" },
      { event: "New member joined",     time: "1w ago" },
    ],
    readinessScore: 85, hasAiAddOn: true, aiEnabled: true, aiActionsL28: 3200, numAgents: 6, meetingNotesL28Days: 20, isolationRate: 0.09, density: 0.74, createdMonthsAgo: 20, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
  {
    name: "mistral-gtm", priorityRank: 15, account: "mistral", plan: "Business", members: 22, activeMembers: 16, pages: 720,
    lastEvent: "Plan upgrade viewed · 2d ago",
    recentEvents: [
      { event: "Plan upgrade viewed", time: "2d ago" },
      { event: "Support ticket",      time: "5d ago" },
      { event: "Usage drop",          time: "2w ago" },
    ],
    readinessScore: 73, hasAiAddOn: false, aiEnabled: true, aiActionsL28: 280, numAgents: 1, meetingNotesL28Days: 7, isolationRate: 0.31, density: 0.40, createdMonthsAgo: 16, strategy: "Custom", outcome: "—", alternativeOutcomes: [],
  },
  // Lovable
  {
    name: "lovable-product", priorityRank: 8, account: "lovable", plan: "Business", members: 18, activeMembers: 15, pages: 540,
    lastEvent: "New integration · 12h ago",
    recentEvents: [
      { event: "New integration",       time: "12h ago" },
      { event: "Agent created",         time: "2d ago" },
      { event: "Meeting notes started", time: "4d ago" },
      { event: "New member joined",     time: "1w ago" },
    ],
    readinessScore: 86, hasAiAddOn: true, aiEnabled: true, aiActionsL28: 980, numAgents: 4, meetingNotesL28Days: 15, isolationRate: 0.14, density: 0.62, createdMonthsAgo: 14, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
  // Supabase
  {
    name: "supabase-engineering", priorityRank: 5, account: "supabase", plan: "Enterprise", members: 48, activeMembers: 43, pages: 2100,
    lastEvent: "Agent ran · 4h ago",
    recentEvents: [
      { event: "Agent ran",             time: "4h ago" },
      { event: "Database created",      time: "1d ago" },
      { event: "New member joined",     time: "3d ago" },
      { event: "Meeting notes started", time: "5d ago" },
    ],
    readinessScore: 91, hasAiAddOn: true, aiEnabled: true, aiActionsL28: 2100, numAgents: 7, meetingNotesL28Days: 19, isolationRate: 0.07, density: 0.76, createdMonthsAgo: 26, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
  {
    name: "supabase-devrel", priorityRank: 12, account: "supabase", plan: "Business", members: 11, activeMembers: 8, pages: 480,
    lastEvent: "New member joined · 1d ago",
    recentEvents: [
      { event: "New member joined",   time: "1d ago" },
      { event: "Page shared",         time: "3d ago" },
      { event: "Plan upgrade viewed", time: "1w ago" },
    ],
    readinessScore: 76, hasAiAddOn: false, aiEnabled: true, aiActionsL28: 190, numAgents: 2, meetingNotesL28Days: 10, isolationRate: 0.22, density: 0.50, createdMonthsAgo: 18, strategy: "Custom", outcome: "—", alternativeOutcomes: [],
  },
  // Loom
  {
    name: "loom-sales", priorityRank: 14, account: "loom", plan: "Business", members: 65, activeMembers: 48, pages: 2800,
    lastEvent: "Meeting notes started · 1h ago",
    recentEvents: [
      { event: "Meeting notes started", time: "1h ago" },
      { event: "New member joined",     time: "2d ago" },
      { event: "Page shared",           time: "4d ago" },
      { event: "Support ticket",        time: "1w ago" },
    ],
    readinessScore: 74, hasAiAddOn: false, aiEnabled: true, aiActionsL28: 620, numAgents: 2, meetingNotesL28Days: 8, isolationRate: 0.27, density: 0.42, createdMonthsAgo: 44, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
  {
    name: "loom-engineering", priorityRank: 18, account: "loom", plan: "Enterprise", members: 180, activeMembers: 120, pages: 7200,
    lastEvent: "Workspace exported · 30m ago",
    recentEvents: [
      { event: "Workspace exported",  time: "30m ago" },
      { event: "Admin added",         time: "3d ago" },
      { event: "Usage spike",         time: "5d ago" },
      { event: "Member role changed", time: "1w ago" },
    ],
    readinessScore: 69, hasAiAddOn: false, aiEnabled: true, aiActionsL28: 890, numAgents: 1, meetingNotesL28Days: 5, isolationRate: 0.34, density: 0.36, createdMonthsAgo: 38, strategy: "AI Play", outcome: "—", alternativeOutcomes: [],
  },
]

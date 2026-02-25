export type Person = {
  id: string
  priorityRank: number
  name: string
  initials: string
  title: string
  account: string
  accountDomain: string
  seniority: "C-Suite" | "VP" | "Director" | "Manager" | "IC" | null
  aiAdoption: "Active" | "Tried" | "None"
  activityStatus: "Active" | "Slipping" | "Churned"
  sophisticationScore: number
  workspaces: number
  lastInteraction: string
  strategy: "AI Play" | "Custom"
  nextBestOutcome: string
  alternativeOutcomes: string[]
}

export const people: Person[] = [
  // Linear
  { id: "1", priorityRank: 4,  name: "Alex Nguyen",    initials: "AN", title: "VP of Engineering",      account: "Linear",     accountDomain: "linear.app",      seniority: "VP",      aiAdoption: "Active",  activityStatus: "Active",   sophisticationScore: 88, workspaces: 4, lastInteraction: "Product demo · 2d ago",   strategy: "AI Play",    nextBestOutcome: "—",   alternativeOutcomes: []         },
  { id: "2", priorityRank: 12,  name: "Clara Moss",     initials: "CM", title: "CTO",                    account: "Linear",     accountDomain: "linear.app",      seniority: "C-Suite", aiAdoption: "Tried",   activityStatus: "Slipping", sophisticationScore: 62, workspaces: 2, lastInteraction: "Email · 1w ago",          strategy: "AI Play",    nextBestOutcome: "—",           alternativeOutcomes: []                       },
  { id: "3", priorityRank: 15,  name: "Ryan Park",      initials: "RP", title: "Director of IT",         account: "Linear",     accountDomain: "linear.app",      seniority: "Director",aiAdoption: "None",    activityStatus: "Active",   sophisticationScore: 45, workspaces: 1, lastInteraction: "Call · 5d ago",           strategy: "Custom",nextBestOutcome: "—",   alternativeOutcomes: []                                           },

  // Vercel
  { id: "4", priorityRank: 2,  name: "Maya Rodriguez", initials: "MR", title: "Director of DevOps",     account: "Vercel",     accountDomain: "vercel.com",      seniority: "Director",aiAdoption: "Active",  activityStatus: "Active",   sophisticationScore: 91, workspaces: 7, lastInteraction: "Discovery call · 1d ago", strategy: "AI Play",    nextBestOutcome: "—",        alternativeOutcomes: []    },
  { id: "5", priorityRank: 18,  name: "Tom Walsh",      initials: "TW", title: "CFO",                    account: "Vercel",     accountDomain: "vercel.com",      seniority: "C-Suite", aiAdoption: "None",    activityStatus: "Churned",  sophisticationScore: 28, workspaces: 1, lastInteraction: "QBR · 2w ago",            strategy: "Custom",nextBestOutcome: "—",         alternativeOutcomes: []                                           },
  { id: "6", priorityRank: 8,  name: "Jess Kim",       initials: "JK", title: "Head of Product",        account: "Vercel",     accountDomain: "vercel.com",      seniority: "Director",aiAdoption: "Active",  activityStatus: "Active",   sophisticationScore: 79, workspaces: 5, lastInteraction: "Slack · 3d ago",          strategy: "AI Play",    nextBestOutcome: "—",          alternativeOutcomes: []                               },

  // Anthropic
  { id: "7", priorityRank: 1,  name: "Priya Patel",    initials: "PP", title: "Head of Engineering",    account: "Anthropic",  accountDomain: "anthropic.com",   seniority: "Director",aiAdoption: "Active",  activityStatus: "Active",   sophisticationScore: 95, workspaces: 9, lastInteraction: "Meeting · 3d ago",        strategy: "AI Play",    nextBestOutcome: "—",      alternativeOutcomes: []      },
  { id: "8", priorityRank: 13,  name: "Dan Liu",        initials: "DL", title: "VP of Operations",       account: "Anthropic",  accountDomain: "anthropic.com",   seniority: "VP",      aiAdoption: "Tried",   activityStatus: "Slipping", sophisticationScore: 57, workspaces: 3, lastInteraction: "Intro call · 1w ago",     strategy: "AI Play",    nextBestOutcome: "—",         alternativeOutcomes: []                               },

  // Cursor
  { id: "9", priorityRank: 6,  name: "Alex Thompson",  initials: "AT", title: "CTO",                    account: "Cursor",     accountDomain: "cursor.sh",       seniority: "C-Suite", aiAdoption: "Active",  activityStatus: "Active",   sophisticationScore: 84, workspaces: 6, lastInteraction: "Demo · 4d ago",           strategy: "AI Play",    nextBestOutcome: "—",       alternativeOutcomes: []      },
  { id: "10", priorityRank: 10, name: "Rachel Green",   initials: "RG", title: "Engineering Manager",    account: "Cursor",     accountDomain: "cursor.sh",       seniority: "Manager", aiAdoption: "Active",  activityStatus: "Active",   sophisticationScore: 72, workspaces: 4, lastInteraction: "Email · 3d ago",          strategy: "AI Play",    nextBestOutcome: "—",     alternativeOutcomes: []                      },
  { id: "11", priorityRank: 17, name: "Kevin Zhao",     initials: "KZ", title: "Director of IT",         account: "Cursor",     accountDomain: "cursor.sh",       seniority: "Director",aiAdoption: "None",    activityStatus: "Slipping", sophisticationScore: 33, workspaces: 2, lastInteraction: "Call · 1w ago",           strategy: "Custom",nextBestOutcome: "—",       alternativeOutcomes: []                                           },

  // Perplexity
  { id: "12", priorityRank: 5, name: "Sophie Chen",    initials: "SC", title: "VP of Design",           account: "Perplexity", accountDomain: "perplexity.ai",   seniority: "VP",      aiAdoption: "Active",  activityStatus: "Active",   sophisticationScore: 86, workspaces: 8, lastInteraction: "Workshop · 2d ago",       strategy: "AI Play",    nextBestOutcome: "—",     alternativeOutcomes: []              },
  { id: "13", priorityRank: 11, name: "Marcus Lee",     initials: "ML", title: "Head of Engineering",    account: "Perplexity", accountDomain: "perplexity.ai",   seniority: "Director",aiAdoption: "Tried",   activityStatus: "Active",   sophisticationScore: 68, workspaces: 5, lastInteraction: "Email · 5d ago",          strategy: "AI Play",    nextBestOutcome: "—", alternativeOutcomes: []                       },

  // Replit
  { id: "14", priorityRank: 19, name: "Amanda Foster",  initials: "AF", title: "VP Revenue Operations",  account: "Replit",     accountDomain: "replit.com",      seniority: "VP",      aiAdoption: "None",    activityStatus: "Churned",  sophisticationScore: 21, workspaces: 1, lastInteraction: "Intro email · 2w ago",    strategy: "Custom",nextBestOutcome: "—",           alternativeOutcomes: []                                           },
  { id: "15", priorityRank: 14, name: "Michael Torres", initials: "MT", title: "IT Director",            account: "Replit",     accountDomain: "replit.com",      seniority: "Director",aiAdoption: "Tried",   activityStatus: "Active",   sophisticationScore: 54, workspaces: 3, lastInteraction: "Slack · 4d ago",          strategy: "AI Play",    nextBestOutcome: "—",     alternativeOutcomes: []                       },
  { id: "16", priorityRank: 9, name: "Chris Evans",    initials: "CE", title: "Chief of Staff",         account: "Replit",     accountDomain: "replit.com",      seniority: "Manager", aiAdoption: "Active",  activityStatus: "Active",   sophisticationScore: 77, workspaces: 6, lastInteraction: "Check-in · 1d ago",       strategy: "AI Play",    nextBestOutcome: "—",  alternativeOutcomes: []                         },

  // Supabase
  { id: "17", priorityRank: 3, name: "Nina Okafor",    initials: "NO", title: "Director of Engineering",account: "Supabase",   accountDomain: "supabase.com",    seniority: "Director",aiAdoption: "Active",  activityStatus: "Active",   sophisticationScore: 90, workspaces: 10, lastInteraction: "Demo · 1w ago",           strategy: "AI Play",    nextBestOutcome: "—",      alternativeOutcomes: []    },
  { id: "18", priorityRank: 16, name: "David Park",     initials: "DP", title: "CTO",                    account: "Supabase",   accountDomain: "supabase.com",    seniority: "C-Suite", aiAdoption: "None",    activityStatus: "Slipping", sophisticationScore: 41, workspaces: 2, lastInteraction: "Email · 3w ago",          strategy: "Custom",nextBestOutcome: "—",         alternativeOutcomes: []                                           },

  // Loom
  { id: "19", priorityRank: 7, name: "Jennifer Wu",    initials: "JW", title: "Head of Product",        account: "Loom",       accountDomain: "loom.com",        seniority: "Director",aiAdoption: "Active",  activityStatus: "Active",   sophisticationScore: 83, workspaces: 7, lastInteraction: "Call · 2d ago",           strategy: "AI Play",    nextBestOutcome: "—",        alternativeOutcomes: []  },
  { id: "20", priorityRank: 20, name: "Marcus Johnson", initials: "MJ", title: "CFO",                    account: "Loom",       accountDomain: "loom.com",        seniority: "C-Suite", aiAdoption: "None",    activityStatus: "Churned",  sophisticationScore: 19, workspaces: 1, lastInteraction: "Email · 3w ago",          strategy: "Custom",nextBestOutcome: "—",     alternativeOutcomes: []                                           },
]

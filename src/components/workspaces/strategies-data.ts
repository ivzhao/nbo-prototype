import { type Strategy } from "@/components/accounts/strategies-data"

export const workspaceStrategies: Record<string, Strategy> = {
  "AI play": {
    label: "AI play",
    description: "Workspace-level AI recommendations based on team feature adoption and usage signals.",
    prompt: `You are an NBO recommendation engine for Notion. Your goal is to identify the BEST OUTCOME for a specific workspace based on that team's AI usage signals, feature adoption depth, and collaboration patterns.

This is a workspace-level analysis, not an account-level one. Focus exclusively on signals from this workspace: which features the team actively uses, how many members are engaged, and what workflows they've built.

Analyze this workspace's situation and recommend:
– Which outcome would drive the most immediate value for this team
– Which 3 specific actions this team should take first

Consider:
– What is this team's primary job-to-be-done based on their usage patterns?
– How deeply have they adopted AI features vs. traditional Notion workflows?
– Are there high-value features they're adjacent to but haven't activated?
– Does team size and composition suggest collaboration or individual AI outcomes?

Signal Priority (workspace-level):
– Active AI feature usage within this workspace > account-wide AI signals
– Team feature adoption breadth > individual power-user activity
– Recency of workspace activity > historical totals
– Workspace plan tier informs which features are available to recommend`,
    outcomes: [
      { name: "Activate team AI",          slug: "activate_team_ai",        description: "Get the whole team using AI features for writing, search, and summarization." },
      { name: "Build a team database",     slug: "build_team_database",     description: "Set up a shared database to track projects, tasks, or knowledge for the team." },
      { name: "Standardize workflows",     slug: "standardize_workflows",   description: "Create templates and systems so the team works consistently at scale." },
      { name: "Upgrade plan",              slug: "upgrade_plan",            description: "Move the workspace to a plan that unlocks AI, advanced permissions, or analytics." },
    ],
  },
  "Custom play": {
    label: "Custom play",
    description: "Rep-defined workspace recommendations based on custom context for this specific team.",
    prompt: `You are an NBO recommendation engine for Notion. For Custom play workspaces, use the rep's specific context about this team to drive recommendations.

This workspace has been flagged for a custom approach because standard signals don't fully capture its situation. Use the rep-provided context as your primary signal.

When generating recommendations:
– Prioritize the specific goals and pain points the rep has identified for this team
– Consider the team's stated use case and how Notion can support it
– Weight custom context more heavily than generic workspace usage signals
– Recommend outcomes that align with where the rep wants to take this team

Use the rep's account context and any notes about this workspace to inform your recommendation. The most valuable outcome is the one that advances the rep's current sales motion for this team.`,
    outcomes: [
      { name: "Build a team database",     slug: "build_team_database",     description: "Set up a shared database to track projects, tasks, or knowledge for the team." },
      { name: "Standardize workflows",     slug: "standardize_workflows",   description: "Create templates and systems so the team works consistently at scale." },
      { name: "Activate team AI",          slug: "activate_team_ai",        description: "Get the whole team using AI features for writing, search, and summarization." },
      { name: "Upgrade plan",              slug: "upgrade_plan",            description: "Move the workspace to a plan that unlocks AI, advanced permissions, or analytics." },
    ],
  },
}

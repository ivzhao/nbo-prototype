export type StrategyOutcome = {
  name: string
  slug: string
  description: string
}

export type Strategy = {
  label: string
  description: string
  prompt: string
  outcomes: StrategyOutcome[]
}

export const strategies: Record<string, Strategy> = {
  "Default": {
    label: "Default",
    description: "Baseline NBO recommendations based on general product usage signals.",
    prompt: `You are an NBO recommendation engine for Notion. Generate baseline recommendations based on general usage signals.`,
    outcomes: [
      { name: "Increase workspace adoption",  slug: "increase_adoption",  description: "Triggered by: fewer than 30% of licensed seats active in the past 28 days. Re-engage inactive members and establish a habit of daily Notion use across the team." },
      { name: "Expand to more teams",         slug: "expand_teams",       description: "Triggered by: workspace activity concentrated in a single department with no cross-team collaboration detected. Unlock value by connecting more functions in one shared space." },
      { name: "Enable AI features",           slug: "enable_ai",          description: "Triggered by: AI add-on available but not yet activated. Introduce Notion AI to increase stickiness and surface measurable productivity gains for the team." },
      { name: "Upgrade plan",                 slug: "upgrade_plan",       description: "Triggered by: usage patterns indicating Enterprise-level needs on a lower-tier plan. Present a business case for upgrading to unlock advanced permissions and admin controls." },
    ],
  },

  "AI Play": {
    label: "AI Play",
    description: "AI-first NBO recommendations prioritizing adoption of Notion AI features.",
    prompt: `You are an NBO recommendation engine for Notion. Prioritize AI feature adoption and usage depth.`,
    outcomes: [
      { name: "Be AI-powered",                slug: "be_ai_powered",      description: "Triggered by: high manual writing and search activity with low AI feature engagement. Help the team use Notion AI to think, write, and automate work — reducing time spent on repetitive tasks." },
      { name: "Activate AI for all members",  slug: "activate_ai_all",    description: "Triggered by: AI usage limited to 2–3 power users while the broader team remains inactive. Scale AI access across the workspace to drive org-wide productivity gains." },
      { name: "Build an AI workflow",         slug: "ai_workflow",        description: "Triggered by: members using AI for ad-hoc tasks but no structured workflows detected. Guide the team to embed AI into recurring processes like meeting notes, project briefs, and status updates." },
      { name: "Upgrade to AI add-on",         slug: "upgrade_ai_addon",   description: "Triggered by: AI action limits reached by multiple members this month. Remove the cap and unlock unlimited AI usage to sustain momentum and prevent churn." },
    ],
  },

  "Expansion Play": {
    label: "Expansion Play",
    description: "Revenue-focused recommendations aimed at expanding seat count and plan tier.",
    prompt: `You are an NBO recommendation engine for Notion. Focus on seat expansion and plan upgrades.`,
    outcomes: [
      { name: "Add seats to the workspace",   slug: "add_seats",          description: "Triggered by: consistent growth in guest invitations and content sharing with non-members. Convert external collaborators into licensed members to formalize the relationship." },
      { name: "Upgrade to Enterprise",        slug: "upgrade_enterprise", description: "Triggered by: advanced permission requests and SAML/SSO inquiries detected. Present Enterprise controls, audit logs, and dedicated support as the natural next step." },
      { name: "Expand to a new department",   slug: "expand_department",  description: "Triggered by: workspace success in Engineering — no adoption detected in Sales or Marketing. Use an internal champion to sponsor a cross-functional rollout." },
      { name: "Consolidate tooling in Notion", slug: "consolidate_tools", description: "Triggered by: account uses 4+ overlapping productivity tools alongside Notion. Build a migration path to reduce tool sprawl and increase Notion's strategic footprint." },
    ],
  },

  "Renewal Play": {
    label: "Renewal Play",
    description: "Retention-focused recommendations to secure renewal and reduce churn risk.",
    prompt: `You are an NBO recommendation engine for Notion. Focus on retention signals and renewal readiness.`,
    outcomes: [
      { name: "Re-engage key stakeholders",   slug: "reengage_stakeholders", description: "Triggered by: economic buyer has not logged in for 30+ days and last QBR was 6 weeks ago. Schedule a value review to reaffirm ROI ahead of renewal." },
      { name: "Address low adoption risk",    slug: "address_adoption_risk", description: "Triggered by: DAU/MAU ratio dropped 18% over the past 60 days — a leading churn indicator. Identify blockers and run a targeted re-onboarding session with the champion." },
      { name: "Prove ROI before renewal",     slug: "prove_roi",             description: "Triggered by: upcoming renewal in fewer than 90 days with no executive engagement on record. Build a concrete value narrative around time saved and projects delivered." },
      { name: "Lock in multi-year contract",  slug: "multi_year",            description: "Triggered by: account has renewed on-time for 2 consecutive years with stable or growing usage. Offer incentives to convert to a multi-year agreement and reduce future churn risk." },
    ],
  },

  "Prospecting Play": {
    label: "Prospecting Play",
    description: "Top-of-funnel recommendations to move prospects toward a first commitment.",
    prompt: `You are an NBO recommendation engine for Notion. Focus on early-stage prospects and first-touch conversion.`,
    outcomes: [
      { name: "Book a discovery call",        slug: "discovery_call",     description: "Triggered by: contact opened 3 outbound emails but has not responded. Shift to a personalized one-liner referencing their job change signal to prompt a reply." },
      { name: "Start a free trial",           slug: "free_trial",         description: "Triggered by: contact visited the pricing page twice in the past week. Remove friction by offering a guided trial with a pre-built template relevant to their role." },
      { name: "Share a relevant case study",  slug: "case_study",         description: "Triggered by: account is in the same industry as a known Notion customer with a published success story. Social proof at this stage can accelerate intent." },
      { name: "Run a pilot with one team",    slug: "pilot",              description: "Triggered by: prospect expressed interest but flagged org-wide adoption as a barrier. Propose a low-risk pilot with a single team to demonstrate value before a full commitment." },
    ],
  },

  "Custom": {
    label: "Custom",
    description: "Rep-defined NBO recommendations tailored to the specific account context and sales motion.",
    prompt: `You are an NBO recommendation engine for Notion. Use rep-provided context as the primary signal source for Custom play accounts.`,
    outcomes: [
      { name: "Deliver on the stated commitment", slug: "deliver_commitment",  description: "Triggered by: rep-logged note indicating a specific outcome was promised in the last call. Prioritize follow-through on that commitment to maintain trust and advance the deal." },
      { name: "Resolve the open blocker",         slug: "resolve_blocker",     description: "Triggered by: deal flagged with a known technical or procurement blocker. Coordinate internally to address the issue before the next touch or renewal date." },
      { name: "Align with the champion",          slug: "align_champion",      description: "Triggered by: champion contact changed roles or left the account in the past 30 days. Re-establish an internal advocate before momentum is lost." },
      { name: "Advance to next deal stage",       slug: "advance_deal_stage",  description: "Triggered by: opportunity has been in the current stage for longer than the team average. Identify the missing criteria and create a clear path to move the deal forward." },
    ],
  },
}

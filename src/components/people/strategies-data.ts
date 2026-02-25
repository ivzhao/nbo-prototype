import { type Strategy } from "@/components/accounts/strategies-data"

export const peopleStrategies: Record<string, Strategy> = {
  "AI play": {
    label: "AI play",
    description: "AI-focused engagement strategy tailored to this contact's role and buying influence.",
    prompt: `You are an NBO recommendation engine for Notion. Your goal is to identify the BEST OUTCOME for engaging a specific contact based on their role, sentiment, interaction history, and influence in the deal.

This is a contact-level analysis. Focus on what this individual needs to hear, see, or experience to advance the deal — not the account as a whole.

Analyze this contact's situation and recommend:
– Which outcome would most effectively move this person in the right direction
– Which 2–3 specific actions the AE should take with this person next

Consider:
– What is this person's role in the buying process (champion, blocker, economic buyer)?
– What is their current sentiment and what is driving it?
– How recently have they been engaged and what was the last interaction?
– What does this person care about most given their title and seniority?

Signal Priority:
– Role and sentiment > recency of interaction
– Economic Buyer and Decision Maker signals > influencer signals
– Negative or Unknown sentiment requires relationship-repair outcomes first
– Champion signals → amplify and activate, don't just inform`,
    outcomes: [
      { name: "Activate as champion",  slug: "activate_champion",   description: "Turn this contact into an active internal advocate who drives adoption and surfaces objections early." },
      { name: "Drive to decision",     slug: "drive_to_decision",   description: "Equip this economic buyer or decision maker with the business case they need to commit." },
      { name: "Deepen relationship",   slug: "deepen_relationship", description: "Increase engagement frequency, build trust, and ensure this contact feels heard and supported." },
      { name: "Resolve blocker",       slug: "resolve_blocker",     description: "Directly address this person's objections, fears, or competing priorities to unblock the deal." },
    ],
  },
  "Custom play": {
    label: "Custom play",
    description: "Rep-defined engagement strategy based on custom context for this specific contact.",
    prompt: `You are an NBO recommendation engine for Notion. For Custom play contacts, prioritize the rep's specific context about this person over general signals.

This contact has been flagged for a custom approach because their situation doesn't fit standard patterns. Use the rep's notes and context as your primary signal.

When generating recommendations:
– Prioritize the specific dynamic the rep has identified with this contact
– Consider any unique history, rapport, or concerns the rep has flagged
– Weight rep-provided context more heavily than generic role or sentiment signals
– Recommend the outcome most likely to advance the rep's current motion with this person

Trust the rep's read on this contact as the primary signal source.`,
    outcomes: [
      { name: "Resolve blocker",       slug: "resolve_blocker",     description: "Directly address this person's objections, fears, or competing priorities to unblock the deal." },
      { name: "Activate as champion",  slug: "activate_champion",   description: "Turn this contact into an active internal advocate who drives adoption and surfaces objections early." },
      { name: "Drive to decision",     slug: "drive_to_decision",   description: "Equip this economic buyer or decision maker with the business case they need to commit." },
      { name: "Deepen relationship",   slug: "deepen_relationship", description: "Increase engagement frequency, build trust, and ensure this contact feels heard and supported." },
    ],
  },
}

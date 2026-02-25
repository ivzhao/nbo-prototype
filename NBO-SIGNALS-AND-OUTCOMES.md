# NBO Signals & Outcomes Reference

Source: `notion-next-repo` codebase — `src/shared/schemas/Lifecycle.ts`, `src/shared/nextBestOutcome/data/outcomes/base.ts`

---

## People

### Signals

Sourced from `AnalyticsLifecycleUserProfile`. 7 signal categories.

#### 1. database_funnel — Database Usage
| Field | Description |
|---|---|
| count_databases_created | # databases created |
| count_database_pages_created | # database pages created |
| count_database_views_created | # database views created |
| count_database_properties_created | # properties created |
| count_database_properties_edited | # properties edited |
| count_database_relations_created | # relations created |
| count_database_filters_created | # filters created |
| count_database_sorts_created | # sorts created |
| count_database_searches_created | # searches created |
| count_database_visits | # database visits |

#### 2. ai-meeting-notes-v0 — Meeting Notes Usage
| Field | Description |
|---|---|
| num_blocks | # meeting note blocks |
| first_block_created_at | First meeting block date |
| last_block_created_at | Last meeting block date |
| first_dictation_start / last_dictation_start | First/last dictation session |
| dictation_start_count / dictation_end_count | # dictation sessions started/ended |
| dictation_total_seconds | Total dictation time (seconds) |
| meeting_blocks_latest | Latest meeting blocks (block_id, space_id, page_id, dictation metrics) |
| calendar_ai_connector | Calendar connection info (connection_id, created_time) |

#### 3. user-attributes — User Profile & Behavior
| Field | Description |
|---|---|
| name, email_type | Name and email type |
| l30_country, l30_state, city | Location signals |
| is_soft_deleted | Deleted status |
| is_l7_active / is_l14_active / is_l28_active / is_l90_active / is_l180_active / is_l365_active | Rolling window activity flags |
| is_w1_wac / is_w2_wac / is_w2_wam | Weekly active/monthly active flags |
| sophistication_score | User sophistication (0–100) |
| is_pql | Product qualified lead flag |
| job_title, job_seniority | Title and seniority enrichment |
| used_ai / used_ai_l1 / used_ai_l7 / used_ai_l28 | AI feature usage flags |
| has_active_ai_add_on | AI add-on subscription status |
| if_workspace_owner_has_active_ai_add_on | AI add-on at org level |
| total_page_count_largest_workspace_binned | Page volume bucket |
| meeting_n_blocks_created | # meeting blocks created |
| meeting_n_meetings_recorded | # meetings recorded |
| meeting_total_minutes | Total meeting minutes |
| meeting_first_usage_date / meeting_last_usage_date | Meeting notes adoption dates |
| has_open_opportunity | Has open CRM opportunity |
| has_sales_assisted_domain | Sales-touched domain |
| is_eligible_for_ca_biz_trial | Eligible for business trial |
| approved_edu / approved_edu_for_ai | Education program eligibility |
| is_in_startup_program | Startup program member |

#### 4. salestino-enrichment-v0 — Third-party Enrichment
| Field | Description |
|---|---|
| enriched_name | Enriched full name |
| enriched_title | Enriched job title |
| enriched_company_domain | Company domain |
| enriched_linkedin_url | LinkedIn profile URL |
| enriched_fetched_at | When enrichment was fetched |

#### 5. sfdc-enrichment-v0 — Salesforce Enrichment
| Field | Description |
|---|---|
| company_size | Company size (Salesforce) |
| company_headcount_clearbit | Headcount from Clearbit |
| company_headcount_harmonic | Headcount from Harmonic |
| company_hq | HQ location |
| seniority | SFDC seniority classification |
| github_url | GitHub profile |
| tech_stack | Technology stack |
| person_role | Role category |
| is_former_product_user | Former Notion product user |
| clay_enrichment_status / clay_enrichment_date | Clay enrichment metadata |

#### 6. user-attribution — Acquisition & Attribution
| Field | Description |
|---|---|
| signup_time | When the user signed up |
| overall_attribution_category | Top-level attribution bucket |
| attribution_platform / attribution_type | Platform and type of acquisition |
| first_session_ts | Timestamp of first session |
| first_session_utm_source / utm_medium / utm_campaign | First-touch UTM params |
| first_session_landing_page | First-touch landing page |
| last_session_ts | Timestamp of most recent session |
| last_session_utm_source / utm_medium / utm_campaign | Last-touch UTM params |
| first_login_event_platform | Platform of first login |

#### 7. collaboration-graph-v0 — Social Graph & Collaboration
| Field | Description |
|---|---|
| period_start | Graph period start date |
| num_spaces | # spaces user is in |
| max_pagerank | Highest PageRank across spaces |
| max_degree | Highest collaboration degree |
| is_hub_in_any_space | Is an influence hub in any space |
| ai_content_cited_by_others | AI content others have cited |
| ai_total_citations_received | Total AI citation receives |
| ai_citations_made | AI citations user has made |
| content_viewer_count | # distinct content viewers |
| content_consumed_from_count | # distinct sources consumed |
| spaces | Per-space metrics: pagerank, degree, is_hub, is_isolated, percentile_rank |

---

### Outcomes

All 23 outcomes. Implemented for **User** entity only.

#### Getting Started
| ID | Label |
|---|---|
| capture_idea | Capture a new idea or piece of work |
| migrate_work | Import content from another tool |

#### Building Systems
| ID | Label |
|---|---|
| create_tracking_system | Create a database to track work |
| plan_against_time | Plan work against time |
| break_into_parts | Break work into logical parts |
| connect_related_work | Connect related work across systems |

#### Creating Content
| ID | Label |
|---|---|
| make_visual | Make ideas visual or concrete |
| document_knowledge | Document and preserve knowledge |
| make_scannable | Make content scannable and navigable |

#### Managing Attention
| ID | Label |
|---|---|
| create_starting_point | Create a central starting point |
| filter_view | Filter and customize views |
| query_knowledge | Query your knowledge base |

#### Collaborating
| ID | Label |
|---|---|
| bring_someone_in | Bring someone into work or a decision |
| give_feedback | Give or request feedback |
| create_shared_space | Create a shared space for a group |
| share_externally | Share work with external stakeholders |
| assign_ownership | Assign ownership of work |

#### Automating & Accelerating
| ID | Label |
|---|---|
| get_ai_help | Get help thinking or writing |
| build_custom_assistant | Build a custom assistant for repeated tasks |
| connect_external_tools | Connect external tools to your workspace |
| keep_in_sync | Keep information in sync across places |
| standardize_creation | Standardize how new work is created |
| automate_workflows | Automate recurring workflows |

---

## Workspaces

### Signals

Sourced from `AnalyticsLifecycleSpaceProfile`. 6 signal categories.

#### 1. space_base_attributes-v0 — Space Configuration & Activity
| Field | Description |
|---|---|
| subscription_tier | Plan tier (Free, Plus, Business, Enterprise) |
| workspace_type | Type of workspace |
| workspace_use_case | Primary use case |
| email_domain_type | Domain classification |
| domain | Email domain |
| segment | Segment classification |
| member_count | Total members |
| l7_active_members / l28_active_members | Active members last 7/28 days |
| is_multiplayer | Has multiple active members |
| ai_enabled / has_ai_add_on | AI feature access |
| l7_total_ai_actions / l28_total_ai_actions | AI actions in last 7/28 days |
| doc_edits_l7_distinct_users / doc_edits_l28_distinct_users | Distinct users editing docs |
| database_edits_l7_distinct_users / database_edits_l28_distinct_users | Distinct users editing databases |
| block_creates_l7_distinct_users / block_creates_l28_distinct_users | Distinct users creating blocks |
| advanced_block_creates_l7_distinct_users / advanced_block_creates_l28_distinct_users | Distinct users using advanced blocks |
| page_shares_l7_distinct_users / page_shares_l28_distinct_users | Distinct users sharing pages |
| comments_l7_distinct_users / comments_l28_distinct_users | Distinct users commenting |
| num_agents | # AI agents configured |
| num_agents_l7_distinct_users / num_agents_l28_distinct_users | Distinct users using agents |

#### 2. space_meeting_notes-v0 — Meeting Notes Usage at Space Level
| Field | Description |
|---|---|
| l28_active_days | Active days in last 28 days |
| num_blocks | # meeting note blocks in space |
| first_block_created_at / last_block_created_at | First/last meeting block dates |
| dictation_start_count / dictation_end_count | # dictation sessions |
| dictation_total_seconds | Total dictation time |

#### 3. space-attribution — Space Creation & Attribution
| Field | Description |
|---|---|
| space_created_date | When the space was created |
| onboarding_plan_type | Plan selected during onboarding |
| creating_user_email_type | Email type of workspace creator |
| creator_overall_attribution_category | Creator's top-level acquisition bucket |
| creator_attribution_platform / creator_attribution_type | Creator's acquisition platform/type |
| creator_first_session_utm_source / utm_medium / utm_campaign | Creator's first-touch UTMs |
| creator_last_session_utm_source / utm_medium / utm_campaign | Creator's last-touch UTMs |
| creator_first_session_ts / creator_last_session_ts | Creator's first/last session timestamps |

#### 4. space_guest_trusted_domains-v0 — Guest & Domain Access
| Field | Description |
|---|---|
| workspace_domain | Primary workspace domain |
| candidate_domains | Candidate domains for trust |
| num_candidate_domains | # candidate trusted domains |

#### 5. space-collaboration-graph-v0 — Workspace Social Graph
| Field | Description |
|---|---|
| period_start | Graph period start |
| node_count | # nodes (users) in graph |
| edge_count | # collaboration edges |
| density | Graph density (0–1) |
| avg_degree | Average collaboration degree |
| isolation_rate | % of isolated (non-collaborating) users |
| degree_gini | Collaboration inequality (Gini coefficient) |
| degree_variance | Variance in collaboration degree |
| hub_edge_ratio | Ratio of hub-driven edges |
| ai_knowledge_flow_edges | # edges from AI citation flow |
| ai_total_citations | Total AI citations in space |
| ai_unique_creators / ai_unique_seekers | # unique AI content creators/consumers |
| viewer_contributor_edges | # viewer-to-contributor edges |
| viewer_total_visits | Total viewer visits |

#### 6. space-attributes
| Field | Description |
|---|---|
| (flexible Record) | Arbitrary space attribute key-value pairs |

---

### Outcomes

**Status: Not yet implemented for workspace/space entity type.**

The NBO UI (`NextBestOutcomeEntityLayout`) includes `space` as a planned entity type, but the backend inference is not yet implemented. When the space type is triggered, it falls through to a "not yet implemented" state.

The same 23 user-level outcomes (listed under People above) are the intended outcome bank when workspace NBO is eventually built.

---

## Accounts

### Signals

Account-level signals are derived as **aggregates of workspace signals** within `AnalyticsLifecycleSpaceProfile`. There is no separate `AnalyticsLifecycleAccountProfile` schema.

#### Account-level Aggregates (from space-collaboration-graph-v0)
| Field | Description |
|---|---|
| account_workspace_count | # workspaces under this account |
| account_total_nodes | Total nodes (users) across all account workspaces |
| account_total_edges | Total collaboration edges across account workspaces |
| account_weighted_density | Weighted graph density across account workspaces |
| account_density_quartile | Density quartile ranking (1–4) across accounts |

> Note: Fields like ARR, deal stage, readiness score, and firmographic data (segment, industry, location) that appear in the dashboard prototype are **not in the NBO data schema** — they would come from Salesforce or a separate CRM enrichment source.

---

### Outcomes

**Status: Not yet implemented for account entity type.**

The NBO UI includes `account` as a planned entity type, but the backend inference is not yet implemented. The same 23 user-level outcomes are the intended framework when account-level NBO is eventually built.

---

## Implementation Status Summary

| Entity | Signals Available | Outcomes Implemented |
|---|---|---|
| **People (User)** | ✅ Full — 7 categories, 60+ fields | ✅ 23 outcomes |
| **Workspace (Space)** | ✅ Full — 6 categories, 40+ fields | ❌ Not yet implemented |
| **Account** | ⚠️ Partial — 5 aggregated fields only | ❌ Not yet implemented |

The NBO inference engine uses Claude to map user signals to outcomes. Inference is currently scoped per workspace (`spaceId` required) and runs for user entity type only.

---

## Events & Touchpoints

> Two layers: **real codebase events** (what Notion's backend publishes) and **prototype touchpoints** (what the dashboard displays as the "last event" / interaction history).

---

### Accounts

#### Real codebase — `organizationEvents.ts`
Admin/governance events published to the audit log stream.

| Category | Events |
|---|---|
| Org lifecycle | `organization.created`, `organization.settings.updated` |
| Ownership | `organization.owner.added`, `organization.owner.removed` |
| Workspace membership | `organization.workspace.added`, `organization.workspace.removed` |
| Domain & SSO | `organization.email_domain.verified/unverified`, `organization.saml.updated` |
| Managed users | `organization.managed_users.log_out`, `organization.managed_users.password_cleared` |
| Access control | `organization.ip_restriction.enable_toggled` |
| Legal | `organization.legal_hold.*` (creation, member mgmt, release, export) |
| Domain claim | `organization.domain_claim.claim_and_upgrade_status_updated` |

> Note: No CRM sales events (meeting booked, deal stage, contract signed) exist in this codebase — those would come from Salesforce.

#### Prototype mock events (dashboard `recentEvents`)
Sales-oriented touchpoints used in the UI for the "Last Event" column.

`Feature request` · `New team joined` · `Plan upgrade viewed` · `New deployment` · `Usage spike detected` · `Support ticket opened` · `API usage spike` · `New workspace created` · `Security review request` · `Executive check-in` · `New signups` · `API spike` · `Search spike` · `New user cohort` · `New teams created` · `Usage drop` · `Model eval` · `API integration` · `App deployed` · `DB spike` · `New integration added` · `Video shared` · `New workspace member`

---

### Workspaces

#### Real codebase — `spaceEvents.ts`

| Category | Events |
|---|---|
| Membership | `workspace.member.invited/joined/removed`, `workspace.member.role.updated` |
| Guests | `workspace.guest.removed`, `workspace.guest.request.updated` |
| Invite links | `workspace.invite_link.reset` |
| Permission groups | `workspace.group.created/deleted`, `workspace.group.member.added/removed` |
| Settings | `workspace.settings.updated`, `workspace.custom_emoji.*`, `workspace.public_domain.*` |
| Auth | `workspace.saml_authorization` |
| Exports | `workspace.exported`, `workspace.audit_log.exported`, `workspace.content_analytics.exported`, `workspace.user_analytics.exported` |
| Encryption | `workspace.ekm.*` (WEK generation, DEK/CMK rotation) |
| MCP | `workspace.mcp.allowlist_enabled/disabled`, `workspace.mcp.client_added/removed` |
| Teamspaces | `teamspace.created/archived/restored`, `teamspace.member.*`, `teamspace.settings.updated` |

#### Prototype
Workspaces only show `lastActive` (time string). No event feed in the current workspace table — a future workspace overview page would be the right place for an event timeline.

---

### People

#### Real codebase — `userEvents.ts` + `aiAppEventTypes.ts`

| Category | Events |
|---|---|
| Auth | `user.login`, `user.logout`, `user.session_revoked`, `user.suspended/unsuspended` |
| Settings | `user.settings.updated`, `user.settings.alias_added/removed/made_primary`, `user.mfa.settings.updated`, `user.password.updated` |
| Lifecycle | `user.deleted`, `user.private_content_transferred` |
| AI usage | `ai.usage.model_response.completion_result`, `ai.usage.inference_response`, `ai.usage.web_search`, `ai.usage.translation`, `ai.usage.transcription`, `ai.usage.workflow_run`, `ai.usage.image_generation` |

#### NBO action tracking (105 tracked actions across 8 categories)
The NBO engine tracks these for outcome inference — see `src/shared/nextBestOutcome/data/` for full list.

| Category | Sample actions |
|---|---|
| Content creation | Create page, edit content, use templates, add media |
| Database | Create database, add properties, create views, use board/calendar/timeline |
| Collaboration | Share pages, @mention, comment, accept invites |
| Navigation & org | Add favorites, search, organize sidebar |
| AI & connected apps | Use AI features, connect calendar/mail, set up integrations |
| Platform & setup | Download apps, customize settings, enable notifications |
| Automations | Button blocks, database automations, recurring tasks |
| Engagement patterns | Return day 2, session length, multi-action day 1 |

#### Prototype mock touchpoints (`lastInteraction`)
Sales rep interaction history displayed in the People table.

`Product demo` · `Discovery call` · `Email` · `Call` · `Meeting` · `QBR` · `Slack` · `Demo` · `Workshop` · `Check-in` · `Intro call` · `Intro email`

# PM-OS Skills Guide

## How to Use PM Skills

PM-OS skills are invoked using slash commands in Claude Code. Each skill is optimized for specific PM workflows.

## Skill Categories

### 1. Strategic Planning Skills

#### `/pm:prd` - Product Requirements Document Generator
**When to use**: Creating formal product specifications for new features or products

**Usage**:
```
/pm:prd "feature description"
/pm:prd "Add real-time collaboration" --format=detailed
/pm:prd "Mobile app dark mode" --include-metrics
```

**What it does**:
- Generates comprehensive PRD with problem statement, goals, user stories, requirements, success metrics
- Includes technical considerations and edge cases
- Outputs in structured markdown ready for Google Docs

**Best practices**:
- Provide context about the product area and user pain points
- Mention any constraints (technical, timeline, resources)
- Include target metrics if known

---

#### `/pm:roadmap` - Roadmap Planning
**When to use**: Planning quarterly/annual roadmaps, aligning team on priorities

**Usage**:
```
/pm:roadmap --quarter=Q3 --strategy="growth"
/pm:roadmap --review  # Review and update existing roadmap
/pm:roadmap --theme="platform scalability"
```

**What it does**:
- Creates themed roadmap with prioritized initiatives
- Aligns features to strategic goals and metrics
- Generates timeline and dependencies
- Outputs visual roadmap (Mermaid diagram) + narrative

---

#### `/pm:prioritize` - Prioritization Framework
**When to use**: Deciding what to build next, defending priority decisions

**Usage**:
```
/pm:prioritize --framework=RICE
/pm:prioritize --framework=ICE --features="feature1,feature2,feature3"
/pm:prioritize --framework=value-effort
```

**Frameworks supported**:
- **RICE**: Reach × Impact × Confidence / Effort
- **ICE**: Impact × Confidence × Ease
- **Value vs Effort**: 2×2 matrix visualization
- **Kano Model**: Feature categorization (basic, performance, delight)

---

#### `/pm:okr` - OKR Management
**When to use**: Setting quarterly goals, tracking progress on objectives

**Usage**:
```
/pm:okr --create --quarter=Q3
/pm:okr --track  # Track progress on existing OKRs
/pm:okr --review --output=stakeholder-update
```

**What it does**:
- Creates measurable objectives with key results
- Tracks progress and identifies blockers
- Generates OKR review summaries

---

### 2. Stakeholder Management Skills

#### `/pm:stakeholder-update` - Executive Summary Generator
**When to use**: Weekly/monthly updates to leadership, board presentations

**Usage**:
```
/pm:stakeholder-update --audience=exec-team
/pm:stakeholder-update --format=slides --metrics
/pm:stakeholder-update --weekly
```

**What it does**:
- Pulls recent progress from Slack, commits, metrics
- Highlights wins, blockers, and decisions needed
- Formats for different audiences (exec, board, all-hands)

---

#### `/pm:meeting-prep` - Meeting Preparation
**When to use**: Before stakeholder syncs, product reviews, planning meetings

**Usage**:
```
/pm:meeting-prep --type="feature-review" --attendees="eng,design,ceo"
/pm:meeting-prep --agenda="Q3 roadmap planning"
```

**What it does**:
- Creates agenda with discussion points
- Gathers relevant context (metrics, previous decisions, blockers)
- Suggests pre-reads and decision framework

---

#### `/pm:decision-doc` - Decision Documentation
**When to use**: After making significant product decisions

**Usage**:
```
/pm:decision-doc "Migration to microservices architecture"
/pm:decision-doc --review  # Review recent undocumented decisions
```

**What it does**:
- Documents decision context, options considered, rationale
- Captures stakeholders involved and approval
- Creates searchable decision log

---

### 3. Research & Analysis Skills

#### `/pm:competitor-analysis` - Competitive Intelligence
**When to use**: Understanding market landscape, feature benchmarking

**Usage**:
```
/pm:competitor-analysis "Notion vs Coda vs Airtable"
/pm:competitor-analysis --feature="collaboration" --competitors="Figma,Miro"
/pm:competitor-analysis --pricing-analysis
```

**What it does**:
- Web research on competitor features, pricing, positioning
- Feature comparison matrix
- Strategic insights and differentiation opportunities

---

#### `/pm:user-feedback` - Feedback Synthesis
**When to use**: Processing customer interviews, support tickets, survey results

**Usage**:
```
/pm:user-feedback --source=slack --channel="#customer-feedback"
/pm:user-feedback --theme="onboarding pain points"
/pm:user-feedback --synthesize  # Combine all recent feedback
```

**What it does**:
- Aggregates feedback from multiple sources
- Identifies patterns and themes
- Prioritizes by frequency and impact
- Generates quotes and user stories

---

#### `/pm:market-research` - Market Research
**When to use**: Entering new markets, validating product ideas

**Usage**:
```
/pm:market-research "AI-powered code review tools market"
/pm:market-research --trend-analysis="low-code platforms"
```

**What it does**:
- Market size, growth, and trends
- Key players and their strategies
- Customer segments and needs
- Opportunity analysis

---

#### `/pm:feature-audit` - Feature Usage Audit
**When to use**: Deciding what to deprecate, understanding feature value

**Usage**:
```
/pm:feature-audit
/pm:feature-audit --feature="advanced-filters" --recommend-action
```

**What it does**:
- Reviews feature usage metrics
- Identifies underused features
- Recommends: improve, maintain, or deprecate
- Calculates maintenance cost vs value

---

### 4. Data & Metrics Skills

#### `/pm:metrics-dashboard` - Metrics Interpretation
**When to use**: Reviewing product analytics, understanding metric changes

**Usage**:
```
/pm:metrics-dashboard
/pm:metrics-dashboard --metric="activation-rate" --analyze-drop
/pm:metrics-dashboard --funnel="signup-to-paid"
```

**What it does**:
- Interprets key product metrics
- Identifies anomalies and trends
- Suggests hypotheses for changes
- Creates narrative from data

---

#### `/pm:ab-test-analysis` - A/B Test Results
**When to use**: Interpreting experiment results, making ship/no-ship decisions

**Usage**:
```
/pm:ab-test-analysis "experiment-name"
/pm:ab-test-analysis --test-id=EXP-123 --recommend-decision
```

**What it does**:
- Statistical significance check
- Impact analysis on primary and secondary metrics
- Ship recommendation with confidence level
- Suggests follow-up experiments

---

#### `/pm:data-story` - Data Storytelling
**When to use**: Presenting insights to stakeholders, justifying decisions with data

**Usage**:
```
/pm:data-story --finding="Mobile conversion increased 23%"
/pm:data-story --dashboard-url="..." --audience=exec
```

**What it does**:
- Transforms raw data into compelling narrative
- Adds context and implications
- Suggests actions based on insights

---

### 5. Execution Skills

#### `/pm:sprint-plan` - Sprint Planning
**When to use**: Planning 2-week sprints with engineering

**Usage**:
```
/pm:sprint-plan --sprint=next --capacity=40
/pm:sprint-plan --theme="performance improvements"
```

**What it does**:
- Generates user stories with acceptance criteria
- Sizes stories and fits to capacity
- Identifies dependencies and risks
- Creates sprint goal

---

#### `/pm:backlog-groom` - Backlog Grooming
**When to use**: Organizing and prioritizing the backlog

**Usage**:
```
/pm:backlog-groom
/pm:backlog-groom --epic="mobile-redesign" --break-down
```

**What it does**:
- Reviews backlog items for clarity
- Breaks down large items into stories
- Adds missing acceptance criteria
- Re-prioritizes based on current strategy

---

#### `/pm:release-notes` - Release Notes Generator
**When to use**: Shipping features, communicating updates to users

**Usage**:
```
/pm:release-notes --version=2.5.0
/pm:release-notes --audience=external --format=blog-post
```

**What it does**:
- Converts commits/PRs into user-friendly updates
- Highlights customer value, not technical details
- Different formats: changelog, blog post, email

---

#### `/pm:tech-spec-review` - Technical Spec Review
**When to use**: Reviewing engineering design docs from PM perspective

**Usage**:
```
/pm:tech-spec-review "docs/architecture-proposal.md"
/pm:tech-spec-review --checklist  # Completeness check
```

**What it does**:
- Reviews for product requirements coverage
- Identifies missing edge cases or user scenarios
- Flags user experience implications
- Suggests questions to ask engineering

---

### 6. Daily Workflow Skills

#### `/pm:standup` - Standup Update Generator
**When to use**: Daily standups, async updates

**Usage**:
```
/pm:standup
/pm:standup --verbose  # Include details
```

**What it does**:
- Summarizes yesterday's work from Slack, commits, docs
- Lists today's priorities
- Flags blockers

---

#### `/pm:weekly-digest` - Weekly Summary
**When to use**: Friday wrap-ups, progress tracking

**Usage**:
```
/pm:weekly-digest
/pm:weekly-digest --team=product --share
```

**What it does**:
- Aggregates week's progress
- Metrics movement
- Decisions made
- Next week's focus

---

#### `/pm:action-items` - Action Item Tracker
**When to use**: After meetings, extracting TODOs

**Usage**:
```
/pm:action-items --from=slack --channel="#product-sync"
/pm:action-items --meeting="Q3 planning" --assign
```

**What it does**:
- Extracts action items from meeting notes or Slack
- Assigns owners and deadlines
- Tracks completion

---

## Skill Chaining Patterns

### Pattern 1: Research → Build → Ship
```bash
# 1. Research the space
/pm:competitor-analysis "project management tools"
/pm:user-feedback --theme="task management pain points"

# 2. Define the solution
/pm:prd "Smart task prioritization feature"
/pm:prioritize --framework=RICE

# 3. Plan execution
/pm:roadmap --add-feature="smart-prioritization" --quarter=Q3
/pm:sprint-plan --epic="smart-prioritization"

# 4. Ship and communicate
/pm:release-notes --feature="smart-prioritization"
/pm:stakeholder-update --highlight="new-feature-launch"
```

### Pattern 2: Weekly PM Routine
```bash
# Monday morning
/pm:weekly-digest --last-week
/pm:metrics-dashboard
/pm:action-items --review

# Throughout the week
/pm:standup  # daily
/pm:meeting-prep  # before key meetings

# Friday
/pm:weekly-digest --share
/pm:stakeholder-update --weekly
```

### Pattern 3: Strategic Planning Cycle
```bash
# Quarter start
/pm:okr --create --quarter=Q3
/pm:roadmap --quarter=Q3 --strategy="growth"

# Mid-quarter
/pm:okr --track
/pm:roadmap --review --adjust

# Quarter end
/pm:okr --review
/pm:stakeholder-update --format=qbr
```

## Tips for Effective Skill Usage

1. **Provide Context**: Skills are more effective when they understand your product, goals, and constraints
2. **Use Memory**: Let Claude remember your product context across conversations
3. **Combine Tools**: Chain skills with other tools (Slack, Google Docs, analytics)
4. **Iterate**: Use skill output as a draft, refine collaboratively
5. **Customize**: Fork skills and adjust prompts for your specific needs

## Creating Custom Skills

See [CUSTOM_SKILLS.md](CUSTOM_SKILLS.md) for how to create your own PM skills.

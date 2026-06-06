# AI Native PM: AI-Powered Product Management

An AI-powered toolkit that optimizes product management workflows using Claude Code skills and automation.

## Overview

PM-OS provides AI-powered workflows and templates designed specifically for product managers to handle common tasks more efficiently:

- **Strategic Planning**: Roadmap generation, OKR tracking, prioritization frameworks
- **Communication**: PRD writing, stakeholder updates, meeting summaries
- **Research**: Competitive analysis, user feedback synthesis, market research
- **Data & Metrics**: Analytics interpretation, A/B test analysis, metric tracking
- **Execution**: Sprint planning, backlog grooming, release planning

## Quick Start

```bash
# Install dependencies
npm install

# Start the web interface
npm run dev

# Open the web interface and use workflows
# Or integrate with your favorite AI tool
```

## Available Workflows

### Strategic Planning
- **PRD Generator** - Generate comprehensive Product Requirements Documents
- **Roadmap Planning** - Create and maintain product roadmaps
- **Feature Prioritization** - Apply prioritization frameworks (RICE, ICE, Value vs Effort)
- **OKR Management** - Track and manage Objectives and Key Results

### Stakeholder Management
- **Stakeholder Update** - Generate executive summaries and updates
- **Meeting Preparation** - Prepare for stakeholder meetings
- **Decision Documentation** - Document product decisions with context

### Research & Analysis
- **Competitive Analysis** - Analyze competitor products and features
- **User Feedback Synthesis** - Synthesize user feedback from multiple sources
- **Market Research** - Conduct market and industry research
- **Feature Audit** - Audit existing features for usage and value

### Data & Metrics
- **Metrics Dashboard** - Analyze product metrics and KPIs
- **A/B Test Analysis** - Interpret A/B test results
- **Data Storytelling** - Transform data into narrative insights

### Execution
- **Sprint Planning** - Plan sprints with user stories and acceptance criteria
- **Backlog Grooming** - Organize and prioritize backlog items
- **Release Notes** - Generate customer-facing release notes
- **Tech Spec Review** - Review technical specifications for completeness

## Project Structure

```
PM-OS/
├── templates/           # Document templates (PRD, roadmap, etc.)
├── examples/            # Example outputs
├── docs/                # Documentation and guides
├── app.js               # Application logic
├── index.html           # Web UI
└── style.css            # Styles
```

## Future Integrations

PM-OS is designed to integrate with common PM tools:

- **Slack**: Pull feedback, send updates, summarize channels
- **Google Docs**: Create PRDs, roadmaps, and decision docs
- **Analytics**: Interpret data from dashboards
- **GitHub/Jira**: Connect with engineering workflows

## Configuration

Create `.env.local` for your preferences:

```
COMPANY_NAME="Your Company"
PRODUCT_NAME="Your Product"
DEFAULT_PRIORITIZATION="RICE"
```

## Best Practices

1. **Context First**: Workflows work better with context - provide product area, goals, constraints
2. **Iterate**: Use workflows as starting points, refine outputs collaboratively
3. **Save Context**: Configure your product context in settings for consistent results
4. **Combine Workflows**: Chain workflows together (research → PRD → roadmap → stakeholder update)

## Examples

**Generate a PRD with competitive context:**
1. Run Competitive Analysis workflow for "Figma collaboration features"
2. Use insights in PRD Generator for "Real-time collaboration"

**Weekly executive update:**
1. Run Metrics Dashboard workflow
2. Generate Stakeholder Update for exec team

**Feature prioritization:**
1. Run Feature Prioritization workflow with RICE framework
2. Use results to update your roadmap

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on adding custom workflows and templates.

## License

MIT

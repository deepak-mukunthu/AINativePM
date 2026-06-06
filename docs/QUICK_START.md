# PM-OS Quick Start Guide

Get started with PM-OS in 5 minutes.

## Installation

```bash
# Clone or navigate to PM-OS directory
cd PM-OS

# Install dependencies
npm install

# Start the web UI
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Your First Workflow

### Option 1: Web UI

1. Click on any quick action card (e.g., "Generate PRD")
2. Fill in the form fields
3. Click "Run Workflow"
4. View, copy, or download the generated output

### Option 2: Claude Code CLI

From within the PM-OS directory in Claude Code:

```
Generate a PRD for: "Add dark mode to mobile app"
```

Claude will automatically use the PM-OS templates and context.

## Common Workflows

### Weekly PM Routine

**Monday Morning:**
```
Review last week's metrics and create this week's priorities
```

**During the Week:**
```
Generate stakeholder update for exec team
```

**Friday:**
```
Create weekly digest and share with team
```

### Feature Launch Flow

**1. Research Phase:**
```
Analyze competitors: "Notion, Coda, Airtable"
Focus on collaboration features
```

**2. Planning Phase:**
```
Generate PRD for "Real-time collaboration feature"
Apply RICE prioritization framework
```

**3. Execution Phase:**
```
Create sprint plan for collaboration feature
Track progress weekly
```

**4. Launch Phase:**
```
Generate release notes for v2.5
Create stakeholder update highlighting the launch
```

## Customization

### Add Your Product Context

Create `.claude/settings.local.json`:

```json
{
  "pm_os": {
    "company_name": "Acme Corp",
    "product_name": "Acme Platform",
    "product_description": "B2B SaaS platform for team collaboration",
    "target_users": ["Enterprise teams", "SMBs"],
    "key_metrics": ["DAU", "Conversion Rate", "NRR"],
    "stakeholders": ["CEO - Jane", "CTO - John", "VP Design - Sarah"]
  }
}
```

Claude will automatically use this context in all workflows.

### Customize Templates

Edit templates in `templates/` directory:
- `prd-template.md` - PRD structure
- `roadmap-template.md` - Roadmap format
- Add your own templates

### Create Custom Workflows

See [CUSTOM_SKILLS.md](CUSTOM_SKILLS.md) for creating your own PM skills.

## Integration with Tools

### Slack Integration

Pull feedback from Slack channels:
```
Synthesize user feedback from #customer-feedback channel
```

### Google Docs

Export to Google Docs:
```
Create PRD for "Feature X" and push to Google Doc
```

### Analytics

Interpret your dashboard:
```
Analyze metrics from [dashboard URL]
Explain the 15% drop in conversion last week
```

## Tips for Better Results

### 1. Provide Context

❌ Bad:
```
Generate a PRD
```

✅ Good:
```
Generate a PRD for "Smart task prioritization" targeting enterprise PM teams.
Context: Users struggle with too many tasks, no clear priorities. 
Goal: Reduce time spent on prioritization by 50%.
```

### 2. Be Specific About Format

```
Generate stakeholder update for exec team in slide format
Create roadmap with Gantt chart visualization
Analyze competitors with feature comparison matrix
```

### 3. Chain Workflows

```
First, analyze competitors in the project management space.
Then, generate a PRD for our differentiated feature.
Finally, create a roadmap for Q3 including this feature.
```

### 4. Use Memory

Tell Claude to remember key information:
```
Remember: Our product is a B2B design tool targeting enterprise teams.
Key competitors are Figma, Sketch, and Adobe XD.
Our differentiation is better developer handoff.
```

### 5. Iterate

```
The PRD looks good, but make it more technical.
Add a security section covering data encryption.
Include more detailed acceptance criteria.
```

## Keyboard Shortcuts (Web UI)

- `Ctrl/Cmd + K` - Quick workflow search (coming soon)
- `Ctrl/Cmd + H` - View history
- `Esc` - Close modal

## Next Steps

1. **Read the Skills Guide**: [SKILLS_GUIDE.md](SKILLS_GUIDE.md) - Learn all available workflows
2. **Explore Templates**: Check out `templates/` for document structures
3. **See Examples**: Look at `examples/` for sample outputs
4. **Customize**: Add your product context and preferences

## Getting Help

- Read the [FAQ](FAQ.md)
- Check [SKILLS_GUIDE.md](SKILLS_GUIDE.md) for workflow details
- Review `examples/` directory for inspiration

## Common Issues

### "Workflow not found"
Make sure you're in the PM-OS directory when running commands.

### "Output seems generic"
Provide more context about your product, users, and goals. Use memory to save context across sessions.

### "Template doesn't fit our needs"
Templates are fully customizable. Edit files in `templates/` directory.

## What's Next?

Try these workflows to get familiar with PM-OS:

1. Generate a PRD for a feature you're working on
2. Create a competitor analysis for your space
3. Prioritize your current backlog using RICE
4. Generate an executive update for this week

Happy building! 🚀

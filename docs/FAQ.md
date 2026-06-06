# Frequently Asked Questions

## General

### What is PM-OS?

PM-OS (Product Manager Operating System) is an AI-powered toolkit that helps product managers optimize their daily workflows. It provides custom skills for common PM tasks like writing PRDs, planning roadmaps, analyzing competitors, and managing stakeholders.

### How is this different from using ChatGPT or other AI tools directly?

PM-OS provides:
- **Pre-built workflows** optimized for PM tasks
- **Structured templates** for consistency
- **Context awareness** about your product and team
- **Integration** with PM tools (Slack, Google Docs, analytics)
- **Persistent memory** across conversations
- **Web UI** for easy access to common workflows

### Is my data secure?

PM-OS runs locally on your machine. When using AI integrations, your data is sent to the respective AI provider's API with their standard security practices. Never include sensitive information like passwords or API keys in workflow inputs.

### How much does it cost?

PM-OS is open source and free. You'll need an AI API subscription (OpenAI, Anthropic, or similar) to run workflows with real AI generation. The web UI can be used in demo mode without any API.

## Usage

### How do I customize workflows for my product?

1. Create `.claude/settings.local.json` with your product context
2. Edit templates in `templates/` directory
3. Use memory feature to save product information across sessions

Example:
```
Remember: Our product is Acme Platform, a B2B SaaS tool for project management.
Target users are enterprise PMs. Key metrics are DAU, conversion rate, and retention.
```

### Can I create my own custom skills?

Yes! See [CUSTOM_SKILLS.md](CUSTOM_SKILLS.md) for a guide on creating custom PM skills. You can add any workflow specific to your needs.

### How do I integrate with my existing tools?

PM-OS can:
- **Slack**: Pull feedback, send updates using Slack MCP
- **Google Docs**: Export documents directly to Google Docs
- **Analytics**: Interpret dashboards by providing URLs or screenshots
- **GitHub/Jira**: Reference issues and PRs in workflows

### Can I use this offline?

The web UI works offline (showing cached data), but generating new workflow outputs requires an internet connection to access the AI API.

### How do I share outputs with my team?

Options:
1. Copy output and paste into your tools
2. Download as Markdown file
3. Export directly to Google Docs (for PRDs, roadmaps)
4. Generate shareable links (coming soon)

## Workflows

### Which prioritization framework should I use?

- **RICE** (Reach × Impact × Confidence / Effort): Best for feature prioritization with clear metrics
- **ICE** (Impact × Confidence × Ease): Faster, good for quick decisions
- **Value vs Effort**: Visual 2×2 matrix, great for stakeholder presentations
- **Kano Model**: Categorize features by user satisfaction impact

### How accurate is the competitor analysis?

Competitor analysis uses web research to gather publicly available information. Always verify findings and supplement with your own research. It's a starting point, not a complete analysis.

### Can workflows access my internal data?

Not automatically. You can:
- Paste data directly into workflow inputs
- Connect MCP servers for Slack, Google, etc.
- Provide URLs to internal dashboards (if accessible)

### How do I track workflow history?

- **Web UI**: View history in the "History" tab
- **Claude Code**: Check conversation history
- **Files**: Outputs are saved to `outputs/` directory (optional)

## Technical

### What technologies does PM-OS use?

- **Frontend**: Vanilla JavaScript, HTML, CSS (no framework needed)
- **AI**: Configurable AI provider (OpenAI, Anthropic, or custom)
- **Storage**: LocalStorage for history (web UI), file system (CLI)
- **Templates**: Markdown-based templates

### Can I deploy the web UI to a server?

Yes! Build for production:

```bash
npm run build
```

Deploy the `dist/` folder to any static hosting service (Vercel, Netlify, Cloudflare Pages).

For API access, you'll need to set up a backend proxy to handle AI API calls securely.

### How do I update PM-OS?

```bash
git pull origin main
npm install  # If dependencies changed
```

### Can I run this in VS Code or other IDEs?

Yes! PM-OS works with:
- Any modern web browser
- VS Code with integrated terminal
- Any environment with AI API access

### How do I contribute?

See [CONTRIBUTING.md](../CONTRIBUTING.md) for contribution guidelines.

## Troubleshooting

### Workflow outputs are too generic

**Solutions:**
1. Provide more specific context in inputs
2. Use memory to save product information
3. Customize templates to match your needs
4. Include examples of desired output

### "Rate limit exceeded" error

You've hit AI API rate limits. Solutions:
- Wait a few minutes and try again
- Reduce workflow frequency
- Upgrade your AI API subscription tier

### Web UI not loading

**Check:**
1. Is the dev server running? (`npm run dev`)
2. Correct URL? Should be `http://localhost:5173`
3. JavaScript errors in browser console?
4. Try clearing browser cache

### Templates not reflecting my changes

1. Hard refresh browser: `Cmd+Shift+R` (Mac) or `Ctrl+F5` (Windows)
2. Restart dev server
3. Check file saved correctly

### History not persisting

Web UI uses LocalStorage. Check:
1. Browser allows LocalStorage
2. Not in incognito/private mode
3. Storage not full (50 items max)

### Can't access Slack/Google integrations

Requires MCP server setup:
1. Install required MCP servers
2. Authenticate with services
3. Grant necessary permissions

See [INTEGRATIONS.md](INTEGRATIONS.md) for setup guide.

## Best Practices

### How often should I use PM-OS?

Common cadences:
- **Daily**: Standup updates, quick analyses
- **Weekly**: Metrics review, stakeholder updates, sprint planning
- **Monthly**: Roadmap updates, OKR tracking, competitor research
- **Quarterly**: Strategic planning, comprehensive roadmap reviews

### Should I edit AI-generated outputs?

Yes! Treat outputs as drafts. Always:
1. Review for accuracy and completeness
2. Add specific details only you know
3. Adjust tone for your audience
4. Verify any claims or data

### How do I maintain consistency across documents?

1. Customize templates to your standards
2. Use memory for style preferences
3. Create example documents as references
4. Maintain a style guide in your project

### What should I not use PM-OS for?

PM-OS is not ideal for:
- Real-time collaboration (use Google Docs, Figma)
- Task tracking (use Jira, Linear)
- Team communication (use Slack, email)
- Deep technical implementation (use IDEs, engineering tools)

Use PM-OS for *generating and planning* content, then move to specialized tools for execution.

## Future Features

### What's coming next?

Planned features:
- Real-time collaboration on workflows
- More integrations (Jira, Linear, Figma)
- Custom workflow builder (visual)
- Team shared memory and templates
- Mobile app
- Workflow analytics and insights

### Can I request a feature?

Yes! Open an issue on GitHub with:
- Use case description
- Expected behavior
- Why existing features don't work

### How can I stay updated?

- Watch the GitHub repository
- Follow changelog
- Join community Slack (link in README)

---

Still have questions? Open an issue on GitHub or check the [Skills Guide](SKILLS_GUIDE.md) for detailed workflow documentation.

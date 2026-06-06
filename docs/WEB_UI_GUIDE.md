# PM-OS Web UI Guide

The PM-OS Web UI provides an intuitive interface for running product management workflows without needing to use the command line.

## Overview

The Web UI is built with vanilla JavaScript, HTML, and CSS - no heavy frameworks needed. It provides:

- **Dashboard**: Quick access to common PM workflows
- **Workflows**: Categorized list of all available workflows
- **Templates**: Pre-built document templates
- **History**: Track and review past workflow runs

## Getting Started

### Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

The production build will be in the `dist/` directory, ready to deploy to any static hosting service.

## Features

### 1. Dashboard View

The dashboard provides quick access to the most common PM workflows:

- **Generate PRD**: Create comprehensive product requirements documents
- **Plan Roadmap**: Build quarterly roadmaps
- **Competitor Analysis**: Research competitor features
- **Analyze Metrics**: Interpret product analytics
- **Stakeholder Update**: Generate executive summaries
- **Prioritize Features**: Apply prioritization frameworks

**Recent Activity** shows your last 5 workflow runs for quick access.

### 2. Workflows View

Browse all available workflows organized by category:

#### Strategic Planning
- Product Requirements Document
- Roadmap Planning
- Feature Prioritization
- OKR Management

#### Research & Analysis
- Competitive Analysis
- User Feedback Synthesis
- Market Research

#### Data & Metrics
- Metrics Dashboard
- A/B Test Analysis

#### Stakeholder Management
- Executive Update
- Meeting Preparation

Each workflow card shows:
- Workflow name and description
- Category badge
- "Run Workflow" button

### 3. Templates View

Access pre-built document templates:

- PRD Template
- Roadmap Template
- OKR Template
- Sprint Plan Template
- Decision Doc Template
- Release Notes Template

Click "View Template" to see the full template structure.

### 4. History View

Review all past workflow runs:

- Workflow name and type
- Timestamp
- "View" button to see the output again

History is persisted in browser LocalStorage (last 50 items).

## Using Workflows

### Running a Workflow

1. **Click a workflow card** on the Dashboard or Workflows view
2. **Fill in the form fields**:
   - Required fields marked with *
   - Helpful placeholders guide you
   - Text areas for longer inputs
   - Dropdowns for predefined options
3. **Click "Run Workflow"**
4. **Wait for processing** (2-3 seconds in demo mode)
5. **Review the output** in the modal

### Working with Output

When a workflow completes, you can:

- **View**: Read the generated document
- **Copy**: Copy to clipboard for pasting elsewhere
- **Download**: Save as Markdown file
- **Close**: Close the modal (output saved to history)

## Workflow Examples

### Example 1: Generate a PRD

1. Click "Generate PRD" card
2. Fill in:
   - **Feature Name**: "Dark mode for mobile app"
   - **Description**: "Add system-wide dark mode that reduces eye strain and saves battery"
   - **Target Users**: "Mobile users, power users"
   - **Business Goal**: "Increase mobile engagement by 15%"
   - **Timeline**: "Q3"
3. Click "Run Workflow"
4. Review generated PRD with problem statement, user stories, requirements, etc.

### Example 2: Competitor Analysis

1. Click "Competitor Analysis" card
2. Fill in:
   - **Competitors**: "Notion, Coda, Airtable"
   - **Focus Area**: "Features"
   - **Specific Features**: "Collaboration, real-time editing"
   - **Context**: "Evaluating our collaboration strategy"
3. Click "Run Workflow"
4. Review competitor comparison matrix and insights

### Example 3: Prioritize Features

1. Click "Prioritize Features" card
2. Fill in:
   - **Framework**: "RICE"
   - **Features**: 
     ```
     Dark mode
     Offline sync
     Advanced search
     Mobile widgets
     ```
   - **Context**: "Q3 planning, team capacity: 40 person-weeks"
3. Click "Run Workflow"
4. Review RICE scores and priority recommendations

## Customization

### Adding Custom Workflows

Edit [app.js](../app.js) to add a new workflow:

```javascript
workflows.yourworkflow = {
    name: 'Your Workflow Name',
    icon: '🎯',
    description: 'What this workflow does',
    fields: [
        { 
            name: 'field_name', 
            label: 'Field Label', 
            type: 'text',  // text, textarea, select
            required: true,
            placeholder: 'Example input'
        }
    ]
}
```

Then add an output generator:

```javascript
function generateYourWorkflowOutput(data) {
    return `## Your Workflow Results\n\n${data.field_name}`;
}
```

### Customizing Styles

Edit [style.css](../style.css) to change the look and feel:

- Colors: Modify CSS variables in `:root`
- Layout: Adjust grid/flexbox properties
- Typography: Change font families and sizes
- Spacing: Modify padding and margins

### Integrating with Claude API

In production, replace the mock workflow execution with actual Claude API calls:

```javascript
// In app.js, replace runWorkflow function:
async function runWorkflow(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    closeWorkflowModal();
    showLoading();
    
    try {
        // Call your backend API that uses Claude
        const response = await fetch('/api/workflow', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                workflow: state.currentWorkflow,
                inputs: data
            })
        });
        
        const result = await response.json();
        
        saveToHistory(state.currentWorkflow, data, result.output);
        showOutput(workflows[state.currentWorkflow].name, result.output);
    } catch (error) {
        alert('Workflow failed: ' + error.message);
    } finally {
        hideLoading();
    }
    
    return false;
}
```

## Technical Architecture

### File Structure

```
PM-OS/
├── index.html       # Main HTML structure
├── app.js           # Application logic
├── style.css        # Styles and theming
├── vite.config.js   # Vite configuration
└── package.json     # Dependencies
```

### State Management

State is managed in a simple global object:

```javascript
const state = {
    currentView: 'dashboard',
    workflowHistory: [],
    currentWorkflow: null,
    currentOutput: null
};
```

### Data Persistence

- **History**: Stored in browser LocalStorage
- **Limit**: 50 most recent items
- **Key**: `pm-os-history`
- **Cleared**: When browser storage is cleared

### Navigation

- **Hash-based routing**: `#dashboard`, `#workflows`, `#templates`, `#history`
- **Back button support**: Browser back/forward buttons work
- **Direct links**: Share URLs like `http://localhost:5173/#workflows`

## Deployment

### Static Hosting (Vercel, Netlify, Cloudflare Pages)

```bash
# Build
npm run build

# Deploy dist/ folder to your hosting provider
```

### With Backend API

If you need Claude API integration:

1. Create a backend server (Node.js, Python, etc.)
2. Add API endpoint: `POST /api/workflow`
3. Endpoint calls Claude API with user inputs
4. Update frontend to call your API instead of mock

Example backend (Node.js + Express):

```javascript
// server.js
import express from 'express';
import OpenAI from 'openai'; // or your preferred AI provider

const app = express();
const client = new OpenAI({
    apiKey: process.env.AI_API_KEY
});

app.post('/api/workflow', async (req, res) => {
    const { workflow, inputs } = req.body;
    
    // Build prompt based on workflow type
    const prompt = buildWorkflowPrompt(workflow, inputs);
    
    // Call AI API
    const response = await client.chat.completions.create({
        model: 'gpt-4',
        max_tokens: 4096,
        messages: [{
            role: 'user',
            content: prompt
        }]
    });
    
    res.json({ output: response.choices[0].message.content });
});

app.listen(3000);
```

## Browser Support

- **Chrome/Edge**: ✅ Fully supported
- **Firefox**: ✅ Fully supported
- **Safari**: ✅ Fully supported (iOS 12+)
- **Mobile**: ✅ Responsive design

## Performance

- **Initial load**: < 1s (uncompressed)
- **Workflow execution**: 2-3s (mock), 5-10s (real AI API)
- **Navigation**: Instant (client-side)
- **Bundle size**: ~50KB (gzipped)

## Keyboard Shortcuts

Planned (not yet implemented):

- `Ctrl/Cmd + K`: Quick workflow search
- `Ctrl/Cmd + H`: View history
- `Esc`: Close modals

## Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus management in modals
- Color contrast meets WCAG AA

## Troubleshooting

### Web UI not loading

- Check dev server is running: `npm run dev`
- Check browser console for errors
- Clear browser cache: `Cmd+Shift+R` (Mac) or `Ctrl+F5` (Windows)

### History not persisting

- Check LocalStorage is enabled
- Not in private/incognito mode
- Storage limit not exceeded (5MB typical limit)

### Workflows return errors

In production with Claude API:
- Check API key is set
- Verify API rate limits not exceeded
- Check network connection
- Review server logs for errors

## Future Enhancements

Planned features:

- [ ] Real-time collaboration on workflows
- [ ] Workflow templates (save and reuse custom workflows)
- [ ] Export to Google Docs directly
- [ ] Keyboard shortcuts
- [ ] Dark mode
- [ ] Mobile app (PWA)
- [ ] Workflow sharing (public links)
- [ ] Team workspaces

## Contributing

Want to improve the Web UI? See [CONTRIBUTING.md](../CONTRIBUTING.md) for guidelines.

Common contribution areas:

- New workflow types
- UI/UX improvements
- Mobile responsiveness
- Performance optimizations
- Accessibility enhancements

---

For more information, see the [main README](../README.md) or open an issue on GitHub.

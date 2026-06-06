# PM-OS Architecture

This document describes the architecture and design decisions behind PM-OS.

## Overview

PM-OS is designed as a lightweight, extensible toolkit for product managers. It consists of:

1. **Web UI**: Browser-based interface for running workflows
2. **Templates**: Structured document templates (Markdown)
3. **Skills**: AI-powered workflows (Claude Code integration)
4. **Examples**: Sample outputs demonstrating capabilities

## Design Principles

### 1. Simplicity First

- **No heavy frameworks**: Vanilla JavaScript, HTML, CSS
- **No build complexity**: Simple Vite setup
- **No database**: LocalStorage for persistence
- **No authentication**: Designed for individual use

**Why**: Lower barrier to entry, easier to customize, faster load times

### 2. AI-Augmented, Not AI-Dependent

- Templates work without AI (manual editing)
- Workflows provide structure even without Claude
- Users can customize and override AI outputs
- Graceful fallbacks when API unavailable

**Why**: Users maintain control, system remains useful without API access

### 3. Composable Workflows

- Each workflow is independent
- Workflows can be chained together
- Outputs can feed into other workflows
- Templates are modular and reusable

**Why**: Flexibility for different PM processes and team structures

### 4. Context-Aware

- Memory system for product/team context
- Settings for product-specific customization
- History tracking for continuity
- Integration with PM tools (Slack, Google Docs)

**Why**: Better AI outputs through relevant context

## Technical Architecture

### Frontend Architecture

```
┌─────────────────────────────────────────┐
│           Browser (User)                │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│         Web UI (SPA)                    │
│  ┌────────────────────────────────┐    │
│  │  Views (Dashboard, Workflows)  │    │
│  └────────────┬───────────────────┘    │
│               │                         │
│  ┌────────────▼───────────────────┐    │
│  │   State Management (Global)    │    │
│  └────────────┬───────────────────┘    │
│               │                         │
│  ┌────────────▼───────────────────┐    │
│  │   LocalStorage (Persistence)   │    │
│  └────────────────────────────────┘    │
└─────────────────────────────────────────┘
```

### Component Structure

**Views**:
- `dashboard-view`: Quick actions and recent activity
- `workflows-view`: Categorized workflow catalog
- `templates-view`: Document template library
- `history-view`: Past workflow runs

**State**:
```javascript
{
  currentView: string,
  workflowHistory: Array<WorkflowRun>,
  currentWorkflow: string | null,
  currentOutput: string | null
}
```

**Workflow Definition**:
```javascript
{
  name: string,
  icon: string,
  description: string,
  fields: Array<Field>
}
```

**Field Definition**:
```javascript
{
  name: string,
  label: string,
  type: 'text' | 'textarea' | 'select',
  required?: boolean,
  placeholder?: string,
  options?: string[]
}
```

### Data Flow

```
User Input → Form Submission → Workflow Execution → 
  Claude API (or Mock) → Output Generation → 
    Display + Save to History
```

**Detailed Flow**:

1. **User clicks workflow card**
   - Modal opens with dynamic form
   - Form generated from workflow definition

2. **User fills form and submits**
   - Form data validated
   - Modal closes, loading state shown

3. **Workflow execution**
   - In demo mode: Generate mock output
   - In production: Call Claude API via backend

4. **Output processing**
   - Markdown formatting applied
   - Output displayed in modal

5. **Persistence**
   - Save to workflow history
   - Store in LocalStorage
   - Update recent activity

### File Structure

```
PM-OS/
├── index.html              # Main HTML structure
│   ├── Header (navigation)
│   ├── Main (views)
│   └── Modals (workflow, output)
│
├── app.js                  # Application logic
│   ├── State management
│   ├── Workflow definitions
│   ├── Event handlers
│   ├── Output generators
│   └── Utility functions
│
├── style.css               # Styling
│   ├── CSS variables (theming)
│   ├── Layout (flexbox, grid)
│   ├── Components (cards, modals)
│   └── Responsive styles
│
├── templates/              # Document templates
│   ├── prd-template.md
│   ├── roadmap-template.md
│   └── ...
│
├── examples/               # Sample outputs
│   ├── example-prd.md
│   ├── example-roadmap.md
│   └── ...
│
├── docs/                   # Documentation
│   ├── SKILLS_GUIDE.md
│   ├── QUICK_START.md
│   ├── FAQ.md
│   ├── WEB_UI_GUIDE.md
│   └── ARCHITECTURE.md
│
└── utils/                  # Helper scripts
    └── (future)
```

## Workflow System

### Workflow Lifecycle

```
Define → Register → Trigger → Execute → Output → Save
```

**1. Define**: Create workflow definition
```javascript
workflows.myworkflow = {
  name: 'My Workflow',
  fields: [...]
}
```

**2. Register**: Add to UI (automatic from definition)

**3. Trigger**: User clicks and fills form

**4. Execute**: Process inputs with AI or templates

**5. Output**: Generate structured Markdown

**6. Save**: Persist to history

### Built-in Workflows

**Strategic Planning**:
- PRD Generation
- Roadmap Planning
- Feature Prioritization (RICE/ICE)
- OKR Management

**Research & Analysis**:
- Competitive Analysis
- User Feedback Synthesis
- Market Research

**Data & Metrics**:
- Metrics Dashboard Analysis
- A/B Test Interpretation

**Stakeholder Management**:
- Executive Updates
- Meeting Preparation

### Extending Workflows

Three approaches:

**1. Add workflow to app.js**:
```javascript
workflows.custom = {
  name: 'Custom Workflow',
  // ... definition
}
```

**2. Create Claude Code skill** (`.claude/skills/`):
- For complex multi-step workflows
- When you need agent capabilities
- For workflows that integrate with external tools

**3. Fork and customize**:
- Clone the repo
- Modify to your needs
- Deploy your version

## Template System

### Template Structure

Templates use Markdown with placeholders:

```markdown
# Document Title: {TITLE}

**Author**: {AUTHOR}
**Date**: {DATE}

## Section
{CONTENT}
```

### Placeholder Format

- `{VARIABLE_NAME}`: Simple replacement
- `{SECTION_NAME}`: Multi-line content
- `{TABLE}`: Structured data

### Template Processing

1. Load template from file
2. Replace placeholders with user inputs
3. Apply formatting and structure
4. Output as Markdown or HTML

## Integration Architecture

### Current Integrations

**LocalStorage**:
- Workflow history
- User preferences (future)
- Draft workflows (future)

**Browser APIs**:
- Clipboard (copy output)
- Download (save as file)
- History (navigation)

### Planned Integrations

**Claude Code**:
- Direct skill invocation
- Memory system access
- Tool integrations (Slack, Google, etc.)

**External APIs** (via backend):
```
Frontend → Backend Proxy → External API
                        → Claude API
                        → Slack API
                        → Google Docs API
```

**Architecture**:
```
┌──────────┐      ┌──────────┐      ┌──────────────┐
│ Frontend │─────▶│ Backend  │─────▶│ Claude API   │
│ (Vite)   │      │ (Express)│      │              │
└──────────┘      └──────────┘      └──────────────┘
                       │
                       ├───────────▶ Slack API
                       │
                       └───────────▶ Google APIs
```

## Security Considerations

### Current Security

**Client-Side Only**:
- No server = no server vulnerabilities
- No database = no SQL injection
- No authentication = no credential leaks

**LocalStorage**:
- Scoped to origin (domain)
- Not accessible cross-domain
- Cleared when browser storage cleared

### Production Security

When adding Claude API:

**API Key Protection**:
- Never expose API key in frontend
- Use backend proxy for API calls
- Rotate keys regularly

**Input Validation**:
- Sanitize user inputs before API calls
- Limit input length
- Rate limit API calls per user

**Output Sanitization**:
- Escape HTML in outputs
- Prevent XSS attacks
- Validate Markdown rendering

## Performance Optimization

### Current Performance

**Bundle Size**:
- HTML: ~17KB
- CSS: ~11KB
- JavaScript: ~31KB
- **Total**: ~59KB (uncompressed)
- **Gzipped**: ~18KB

**Load Time**:
- Initial: < 500ms (local)
- Navigation: Instant (client-side)
- Workflow execution: 2-3s (mock)

### Optimization Strategies

**Code Splitting** (future):
- Load workflows on-demand
- Lazy-load views
- Dynamic imports for large components

**Caching**:
- Service worker for offline access
- Cache templates and examples
- IndexedDB for larger datasets

**API Optimization**:
- Debounce API calls
- Cache common requests
- Batch operations where possible

## Scalability

### Current Limits

**LocalStorage**:
- 5-10MB typical limit
- 50 workflow runs max
- No cross-device sync

**Client-Side Only**:
- No collaboration features
- No server-side processing
- Limited by browser capabilities

### Scaling Strategies

**Backend Addition**:
- Database for unlimited history
- User accounts for cross-device sync
- Server-side rendering for SEO

**Multi-User Features**:
- Real-time collaboration (WebSockets)
- Team workspaces
- Shared templates and workflows

**Infrastructure**:
```
Frontend (CDN) → Load Balancer → App Servers → Database
                                            → Cache (Redis)
                                            → Queue (for async jobs)
```

## Testing Strategy

### Current Testing

**Manual Testing**:
- Visual regression testing
- Cross-browser testing
- Mobile responsiveness testing

### Future Testing

**Unit Tests**:
- Workflow logic
- Output generators
- Utility functions

**Integration Tests**:
- Form submission
- Modal interactions
- History persistence

**E2E Tests**:
- Complete workflow execution
- Navigation flows
- Error handling

**Testing Stack**:
- Vitest (unit tests)
- Playwright (E2E)
- Accessibility: axe-core

## Deployment

### Static Hosting

**Requirements**:
- Static file hosting
- HTTPS support
- Custom domain (optional)

**Providers**:
- Vercel (recommended)
- Netlify
- Cloudflare Pages
- GitHub Pages
- AWS S3 + CloudFront

**Deployment**:
```bash
npm run build  # Creates dist/
# Upload dist/ to hosting provider
```

### With Backend

**Backend Stack** (example):
- Node.js + Express
- PostgreSQL (database)
- Redis (cache)
- Docker (containerization)

**Deployment**:
```bash
# Frontend
npm run build
# Deploy dist/ to CDN

# Backend
docker build -t pm-os-backend .
docker push registry/pm-os-backend
# Deploy to Kubernetes/ECS/App Engine
```

## Future Architecture

### Phase 1: Enhanced Web UI (Current)
- ✅ Static web interface
- ✅ Workflow catalog
- ✅ LocalStorage persistence

### Phase 2: Claude Integration (Next)
- Backend API for Claude calls
- Memory system integration
- Tool integrations (Slack, Google)

### Phase 3: Collaboration Features
- User accounts
- Team workspaces
- Shared templates
- Real-time collaboration

### Phase 4: Platform
- Workflow marketplace
- Custom workflow builder (no-code)
- Third-party integrations
- Mobile apps (iOS, Android)

### Target Architecture (Phase 4)

```
┌────────────────────────────────────────────────┐
│              Clients                            │
│  Web App │ Mobile App │ CLI │ VS Code Ext      │
└─────────────────┬──────────────────────────────┘
                  │
┌─────────────────▼──────────────────────────────┐
│              API Gateway                        │
│         (Auth, Rate Limiting)                   │
└─────────────────┬──────────────────────────────┘
                  │
      ┌───────────┼───────────┐
      │           │           │
┌─────▼─────┐ ┌──▼──────┐ ┌─▼────────┐
│ Workflow  │ │  User   │ │  Team    │
│  Service  │ │ Service │ │ Service  │
└─────┬─────┘ └──┬──────┘ └─┬────────┘
      │          │           │
┌─────▼──────────▼───────────▼─────────┐
│         Shared Services               │
│  ┌──────────┐  ┌──────────┐          │
│  │  Claude  │  │  Memory  │          │
│  │  Client  │  │  System  │          │
│  └──────────┘  └──────────┘          │
│  ┌──────────┐  ┌──────────┐          │
│  │   MCP    │  │  Queue   │          │
│  │  Tools   │  │  System  │          │
│  └──────────┘  └──────────┘          │
└───────────────────────────────────────┘
```

## Decision Log

### Why Vanilla JS Instead of React/Vue?

**Decision**: Use vanilla JavaScript

**Reasoning**:
- Lower complexity for contributors
- No build tool learning curve
- Smaller bundle size
- Easier to understand and modify
- PM-focused tool doesn't need complex state management

**Trade-offs**:
- More verbose for complex UIs
- Manual DOM manipulation
- No component ecosystem

### Why LocalStorage Instead of IndexedDB?

**Decision**: LocalStorage for V1

**Reasoning**:
- Simpler API
- Sufficient for 50 items
- Synchronous (no async complexity)
- Better browser support

**Future**: Migrate to IndexedDB when history > 100 items

### Why Vite Instead of Webpack?

**Decision**: Vite for build tool

**Reasoning**:
- Faster dev server (ESM-based)
- Simpler configuration
- Better DX out of the box
- Smaller community, but sufficient docs

### Why Mock Outputs Instead of Real API?

**Decision**: Mock outputs for demo

**Reasoning**:
- No API key setup needed for demo
- Instant feedback (no API latency)
- Works offline
- Easy to test UI without API costs

**Production**: Replace with real Claude API calls via backend

## Contributing to Architecture

Want to improve the architecture?

1. Open an issue describing the problem
2. Propose a solution with trade-offs
3. Get feedback from maintainers
4. Submit a PR with implementation

See [CONTRIBUTING.md](../CONTRIBUTING.md) for details.

---

Questions about the architecture? Open a GitHub Discussion or issue.

// AI Native PM Web Application

// State management
const state = {
    currentView: 'dashboard',
    workflowHistory: [],
    currentWorkflow: null,
    currentOutput: null
};

// Workflow definitions
const workflows = {
    prd: {
        name: 'Product Requirements Document',
        icon: '📝',
        description: 'Generate comprehensive PRD with problem statement, requirements, and success metrics',
        fields: [
            { name: 'feature', label: 'Feature Name', type: 'text', required: true, placeholder: 'e.g., Real-time collaboration' },
            { name: 'description', label: 'Feature Description', type: 'textarea', required: true, placeholder: 'Describe the feature and its purpose' },
            { name: 'target_users', label: 'Target Users', type: 'text', placeholder: 'e.g., Enterprise teams, Power users' },
            { name: 'business_goal', label: 'Business Goal', type: 'text', placeholder: 'e.g., Increase engagement by 25%' },
            { name: 'timeline', label: 'Target Timeline', type: 'select', options: ['Q1', 'Q2', 'Q3', 'Q4', 'Next Quarter', 'This Year'] }
        ]
    },
    roadmap: {
        name: 'Roadmap Planning',
        icon: '🗺️',
        description: 'Create themed roadmap with prioritized initiatives',
        fields: [
            { name: 'period', label: 'Planning Period', type: 'select', required: true, options: ['Q1 2026', 'Q2 2026', 'Q3 2026', 'Q4 2026', 'H1 2026', 'H2 2026'] },
            { name: 'theme', label: 'Strategic Theme', type: 'text', placeholder: 'e.g., Platform Scalability, User Growth' },
            { name: 'initiatives', label: 'Key Initiatives', type: 'textarea', placeholder: 'List main initiatives (one per line)' },
            { name: 'constraints', label: 'Constraints/Context', type: 'textarea', placeholder: 'Team capacity, technical constraints, dependencies' }
        ]
    },
    competitor: {
        name: 'Competitive Analysis',
        icon: '🔍',
        description: 'Analyze competitor features, pricing, and positioning',
        fields: [
            { name: 'competitors', label: 'Competitors', type: 'text', required: true, placeholder: 'e.g., Notion, Coda, Airtable' },
            { name: 'focus_area', label: 'Focus Area', type: 'select', options: ['Overall', 'Features', 'Pricing', 'Positioning', 'User Experience'] },
            { name: 'specific_features', label: 'Specific Features (optional)', type: 'text', placeholder: 'e.g., Collaboration, Templates, Mobile app' },
            { name: 'context', label: 'Context', type: 'textarea', placeholder: 'Why this analysis? What decision does it inform?' }
        ]
    },
    metrics: {
        name: 'Metrics Dashboard Analysis',
        icon: '📈',
        description: 'Interpret product metrics and identify trends',
        fields: [
            { name: 'metrics', label: 'Key Metrics', type: 'textarea', required: true, placeholder: 'List metrics to analyze (e.g., DAU, conversion rate, retention)' },
            { name: 'timeframe', label: 'Timeframe', type: 'select', options: ['Last 7 days', 'Last 30 days', 'Last quarter', 'Last 6 months', 'Year over year'] },
            { name: 'anomaly', label: 'Specific Anomaly/Question', type: 'text', placeholder: 'e.g., Why did conversion drop 15% last week?' },
            { name: 'context', label: 'Recent Changes', type: 'textarea', placeholder: 'Recent feature launches, campaigns, or external events' }
        ]
    },
    stakeholder: {
        name: 'Stakeholder Update',
        icon: '👥',
        description: 'Generate executive summary with wins and blockers',
        fields: [
            { name: 'audience', label: 'Audience', type: 'select', required: true, options: ['Executive Team', 'Board', 'All Hands', 'Product Team', 'Engineering'] },
            { name: 'period', label: 'Period', type: 'select', options: ['Weekly', 'Bi-weekly', 'Monthly', 'Quarterly'] },
            { name: 'highlights', label: 'Key Highlights', type: 'textarea', placeholder: 'Major wins, launches, milestones' },
            { name: 'blockers', label: 'Blockers/Risks', type: 'textarea', placeholder: 'Current blockers and risks' },
            { name: 'decisions_needed', label: 'Decisions Needed', type: 'textarea', placeholder: 'What needs to be decided?' }
        ]
    },
    prioritize: {
        name: 'Feature Prioritization',
        icon: '⚖️',
        description: 'Apply RICE, ICE, or value-effort frameworks',
        fields: [
            { name: 'framework', label: 'Framework', type: 'select', required: true, options: ['RICE', 'ICE', 'Value vs Effort', 'Kano Model'] },
            { name: 'features', label: 'Features to Prioritize', type: 'textarea', required: true, placeholder: 'List features (one per line)' },
            { name: 'context', label: 'Context/Constraints', type: 'textarea', placeholder: 'Team capacity, strategic goals, dependencies' }
        ]
    },
    okr: {
        name: 'OKR Management',
        icon: '🎯',
        description: 'Create and track Objectives and Key Results',
        fields: [
            { name: 'action', label: 'Action', type: 'select', required: true, options: ['Create New OKRs', 'Track Progress', 'Review OKRs'] },
            { name: 'quarter', label: 'Quarter', type: 'select', options: ['Q1 2026', 'Q2 2026', 'Q3 2026', 'Q4 2026'] },
            { name: 'objectives', label: 'Objectives', type: 'textarea', placeholder: 'High-level objectives (what you want to achieve)' },
            { name: 'key_results', label: 'Key Results', type: 'textarea', placeholder: 'Measurable key results for each objective' }
        ]
    },
    'user-feedback': {
        name: 'User Feedback Synthesis',
        icon: '💬',
        description: 'Aggregate and synthesize user feedback',
        fields: [
            { name: 'sources', label: 'Feedback Sources', type: 'text', placeholder: 'e.g., Support tickets, interviews, Slack' },
            { name: 'theme', label: 'Theme/Topic', type: 'text', placeholder: 'e.g., Onboarding, Mobile experience' },
            { name: 'feedback', label: 'Raw Feedback', type: 'textarea', required: true, placeholder: 'Paste feedback, quotes, or summaries' }
        ]
    },
    'market-research': {
        name: 'Market Research',
        icon: '🌐',
        description: 'Analyze market size, trends, and opportunities',
        fields: [
            { name: 'market', label: 'Market/Category', type: 'text', required: true, placeholder: 'e.g., AI-powered code review tools' },
            { name: 'focus', label: 'Research Focus', type: 'select', options: ['Market Size', 'Trends', 'Key Players', 'Customer Segments', 'Comprehensive'] },
            { name: 'context', label: 'Context', type: 'textarea', placeholder: 'Why this research? What are you trying to understand?' }
        ]
    },
    'ab-test': {
        name: 'A/B Test Analysis',
        icon: '🧪',
        description: 'Interpret experiment results and recommend ship decision',
        fields: [
            { name: 'test_name', label: 'Test Name', type: 'text', required: true, placeholder: 'e.g., New onboarding flow' },
            { name: 'hypothesis', label: 'Hypothesis', type: 'text', placeholder: 'What were you testing?' },
            { name: 'results', label: 'Results', type: 'textarea', required: true, placeholder: 'Key metrics: control vs treatment (with sample sizes)' },
            { name: 'secondary_metrics', label: 'Secondary Metrics', type: 'textarea', placeholder: 'Other metrics observed' }
        ]
    },
    'meeting-prep': {
        name: 'Meeting Preparation',
        icon: '📅',
        description: 'Prepare agenda and context for meetings',
        fields: [
            { name: 'meeting_type', label: 'Meeting Type', type: 'select', required: true, options: ['Feature Review', 'Roadmap Planning', 'Stakeholder Sync', 'Product Review', 'Sprint Planning'] },
            { name: 'attendees', label: 'Attendees', type: 'text', placeholder: 'e.g., CEO, CTO, Design Lead' },
            { name: 'topics', label: 'Discussion Topics', type: 'textarea', required: true, placeholder: 'What needs to be discussed?' },
            { name: 'decisions', label: 'Decisions Needed', type: 'textarea', placeholder: 'What decisions need to be made?' }
        ]
    }
};

// Initialize app
function init() {
    setupEventListeners();
    loadHistory();
    setupNavigationState();
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const view = e.target.dataset.view;
            switchView(view);
        });
    });

    // Quick action cards
    document.querySelectorAll('.quick-action-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const workflow = e.currentTarget.dataset.workflow;
            openWorkflowModal(workflow);
        });
    });

    // Workflow run buttons
    document.querySelectorAll('.workflow-run-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const workflow = e.target.closest('[data-workflow]').dataset.workflow;
            openWorkflowModal(workflow);
        });
    });

    // Modal close on background click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}

// Setup navigation state from URL hash
function setupNavigationState() {
    const hash = window.location.hash.slice(1);
    if (hash) {
        switchView(hash);
    }

    window.addEventListener('hashchange', () => {
        const newHash = window.location.hash.slice(1);
        if (newHash) {
            switchView(newHash);
        }
    });
}

// Switch view
function switchView(view) {
    // Update state
    state.currentView = view;

    // Update URL
    window.location.hash = view;

    // Update UI
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelector(`#${view}-view`)?.classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-view="${view}"]`)?.classList.add('active');
}

// Open workflow modal
function openWorkflowModal(workflowId) {
    const workflow = workflows[workflowId];
    if (!workflow) return;

    state.currentWorkflow = workflowId;

    const modal = document.getElementById('workflow-modal');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');

    title.textContent = workflow.name;

    // Build form
    let formHTML = `
        <form id="workflow-form" onsubmit="return runWorkflow(event)">
            <p style="color: var(--gray-600); margin-bottom: 1.5rem;">${workflow.description}</p>
    `;

    workflow.fields.forEach(field => {
        formHTML += `
            <div class="form-group">
                <label class="form-label" for="${field.name}">
                    ${field.label}
                    ${field.required ? '<span style="color: var(--danger);">*</span>' : ''}
                </label>
        `;

        if (field.type === 'textarea') {
            formHTML += `
                <textarea
                    class="form-textarea"
                    id="${field.name}"
                    name="${field.name}"
                    placeholder="${field.placeholder || ''}"
                    ${field.required ? 'required' : ''}
                ></textarea>
            `;
        } else if (field.type === 'select') {
            formHTML += `
                <select
                    class="form-select"
                    id="${field.name}"
                    name="${field.name}"
                    ${field.required ? 'required' : ''}
                >
                    <option value="">Select...</option>
                    ${field.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                </select>
            `;
        } else {
            formHTML += `
                <input
                    type="${field.type}"
                    class="form-input"
                    id="${field.name}"
                    name="${field.name}"
                    placeholder="${field.placeholder || ''}"
                    ${field.required ? 'required' : ''}
                />
            `;
        }

        if (field.help) {
            formHTML += `<p class="form-help">${field.help}</p>`;
        }

        formHTML += `</div>`;
    });

    formHTML += `
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeWorkflowModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">Run Workflow</button>
            </div>
        </form>
    `;

    body.innerHTML = formHTML;
    modal.classList.add('active');
}

// Close workflow modal
function closeWorkflowModal() {
    document.getElementById('workflow-modal').classList.remove('active');
    state.currentWorkflow = null;
}

// Run workflow
function runWorkflow(event) {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Save workflow ID before closing modal
    const workflowId = state.currentWorkflow;

    // Close modal
    closeWorkflowModal();

    // Show loading
    showLoading();

    // Simulate workflow execution (in real app, this would call AI API)
    setTimeout(() => {
        const output = generateMockOutput(workflowId, data);
        saveToHistory(workflowId, data, output);
        showOutput(workflows[workflowId].name, output);
        hideLoading();
    }, 2000);

    return false;
}

// Generate mock output (in real app, this would use AI)
function generateMockOutput(workflowId, data) {
    const workflow = workflows[workflowId];

    let output = `# ${workflow.name}\n\n`;
    output += `**Generated**: ${new Date().toLocaleString()}\n\n`;
    output += `---\n\n`;

    // Different outputs based on workflow type
    switch (workflowId) {
        case 'prd':
            output += generatePRDOutput(data);
            break;
        case 'roadmap':
            output += generateRoadmapOutput(data);
            break;
        case 'competitor':
            output += generateCompetitorOutput(data);
            break;
        case 'metrics':
            output += generateMetricsOutput(data);
            break;
        case 'stakeholder':
            output += generateStakeholderOutput(data);
            break;
        case 'prioritize':
            output += generatePrioritizationOutput(data);
            break;
        default:
            output += `## Workflow Results\n\n`;
            Object.entries(data).forEach(([key, value]) => {
                output += `**${key}**: ${value}\n\n`;
            });
    }

    output += `\n---\n\n`;
    output += `*Generated by AI Native PM - AI-Powered Product Management*`;

    return output;
}

function generatePRDOutput(data) {
    return `## Executive Summary

${data.description || 'Comprehensive feature specification for ' + data.feature}

## Problem Statement

### Current Situation
Users are experiencing challenges in ${data.feature.toLowerCase()} which impacts their workflow and productivity.

### Impact
- **Target Users**: ${data.target_users || 'All users'}
- **Business Goal**: ${data.business_goal || 'Improve user satisfaction'}
- **Timeline**: ${data.timeline || 'TBD'}

## Goals & Success Metrics

### Primary Goals
1. Deliver ${data.feature} capability to ${data.target_users || 'users'}
2. Improve key engagement metrics
3. Maintain product quality and performance

### Success Metrics
| Metric | Current | Target | Timeline |
|--------|---------|--------|----------|
| User Adoption | TBD | 50% | 90 days |
| User Satisfaction | TBD | +20% | 90 days |
| Engagement | TBD | +15% | 60 days |

## User Stories

**As a** ${data.target_users || 'user'}, **I want to** ${data.feature.toLowerCase()}, **so that** I can ${data.business_goal?.toLowerCase() || 'achieve my goals more effectively'}.

### Acceptance Criteria
- [ ] Feature is accessible and intuitive
- [ ] Performance meets requirements
- [ ] Works across all supported platforms
- [ ] Includes proper error handling

## Functional Requirements

### Must Have (P0)
1. Core ${data.feature} functionality
2. User interface for accessing the feature
3. Basic error handling and validation

### Should Have (P1)
1. Advanced configuration options
2. Performance optimizations
3. Analytics tracking

### Nice to Have (P2)
1. Additional customization
2. Integration with third-party tools

## Technical Considerations

- Performance requirements: Load time < 2s
- Scalability: Support concurrent users
- Security: Follow security best practices
- Accessibility: WCAG 2.1 AA compliance

## Rollout Plan

- **Strategy**: Phased rollout with feature flag
- **Target Date**: ${data.timeline || 'TBD'}
- **Beta Testing**: 2 weeks with 10% of users

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Technical complexity | High | Spike work before commitment |
| User adoption | Medium | User research and beta testing |
| Performance impact | Medium | Load testing before rollout |`;
}

function generateRoadmapOutput(data) {
    return `## Strategic Context

**Period**: ${data.period}
**Theme**: ${data.theme || 'Product Excellence'}

### Vision
Building the best product experience for our users while maintaining technical excellence and business growth.

### ${data.period} Strategy
${data.theme ? `Focus on ${data.theme.toLowerCase()} to drive product forward.` : 'Balanced approach across product, tech, and growth.'}

## Roadmap Overview

### Now (Current ${data.period})
${data.initiatives ? data.initiatives.split('\n').slice(0, 2).map((i, idx) => `${idx + 1}. **${i.trim()}** - High priority initiative\n   - Impact: High\n   - Effort: ${idx === 0 ? 'Medium' : 'High'}\n   - Status: In Planning`).join('\n') : '1. Core feature improvements\n2. Performance optimization'}

### Next (Following Quarter)
${data.initiatives ? data.initiatives.split('\n').slice(2, 4).map((i, idx) => `${idx + 1}. **${i.trim()}** - Important follow-up\n   - Impact: Medium-High\n   - Effort: Medium`).join('\n') : '1. New capabilities\n2. Platform improvements'}

### Later (Future Consideration)
- Advanced features based on user feedback
- Technical infrastructure improvements
- Integration opportunities

## Resource Allocation

${data.constraints || '- Engineering: 8 developers\n- Design: 2 designers\n- PM: 1 product manager'}

## Key Milestones

| Milestone | Target Date | Status |
|-----------|-------------|--------|
| Roadmap Approval | Week 1 | Pending |
| Design Complete | Week 4 | Not Started |
| Development | Week 12 | Not Started |
| Launch | End of ${data.period} | Not Started |`;
}

function generateCompetitorOutput(data) {
    const competitors = data.competitors.split(',').map(c => c.trim());
    return `## Competitive Landscape

**Competitors Analyzed**: ${data.competitors}
**Focus**: ${data.focus_area || 'Overall'}
${data.specific_features ? `**Features**: ${data.specific_features}` : ''}

## Executive Summary

Analysis of ${competitors.length} key competitors in the market reveals opportunities for differentiation and areas where we need to match table stakes.

${competitors.map(comp => `
### ${comp}

**Strengths**:
- Strong market presence and brand recognition
- Comprehensive feature set
- ${data.focus_area === 'Pricing' ? 'Competitive pricing model' : 'Good user experience'}

**Weaknesses**:
- Complexity for new users
- ${data.focus_area === 'Features' ? 'Missing key enterprise features' : 'Limited customization'}

**Pricing**: $${Math.floor(Math.random() * 20 + 10)}-$${Math.floor(Math.random() * 50 + 50)}/user/month

**Market Position**: ${['Leader', 'Strong Challenger', 'Niche Player'][Math.floor(Math.random() * 3)]}
`).join('\n')}

## Feature Comparison Matrix

| Feature | Our Product | ${competitors.slice(0, 3).join(' | ')} |
|---------|-------------|${competitors.slice(0, 3).map(() => '---').join('|')}|
| ${data.specific_features || 'Core Feature'} | ⭐ Planned | ${competitors.slice(0, 3).map(() => ['✅', '✅', '❌'][Math.floor(Math.random() * 3)]).join(' | ')} |
| Integration | ✅ Yes | ${competitors.slice(0, 3).map(() => ['✅', '✅', '⚠️'][Math.floor(Math.random() * 3)]).join(' | ')} |
| Mobile App | ⭐ Planned | ${competitors.slice(0, 3).map(() => ['✅', '⚠️', '❌'][Math.floor(Math.random() * 3)]).join(' | ')} |

## Strategic Insights

1. **Differentiation Opportunity**: ${data.context || 'Focus on ease of use and speed'}
2. **Table Stakes**: Core features must be competitive
3. **Pricing Strategy**: Consider value-based pricing model

## Recommendations

1. Prioritize features where competitors are weak
2. Match table stakes features quickly
3. Differentiate through superior UX and performance`;
}

function generateMetricsOutput(data) {
    return `## Metrics Analysis

**Timeframe**: ${data.timeframe}
**Metrics Analyzed**: ${data.metrics}

## Executive Summary

${data.anomaly || 'Overall metrics show positive trends with some areas requiring attention.'}

## Key Metrics

${data.metrics.split('\n').filter(m => m.trim()).map(metric => `
### ${metric.trim()}

**Current Value**: ${Math.floor(Math.random() * 10000 + 5000).toLocaleString()}
**Change**: ${['+', '+', '-'][Math.floor(Math.random() * 3)]}${Math.floor(Math.random() * 30 + 5)}% ${data.timeframe.toLowerCase()}
**Status**: ${['✅ On Track', '⚠️ Needs Attention', '🔴 Off Track'][Math.floor(Math.random() * 3)]}

**Insights**:
- ${data.context || 'Steady growth aligned with product improvements'}
- User engagement remains strong
- ${data.anomaly ? 'Investigating anomaly mentioned above' : 'No significant anomalies detected'}
`).join('\n')}

## Trends & Insights

1. **Growth Pattern**: ${data.anomaly ? 'Anomaly detected - investigating root cause' : 'Consistent growth trajectory'}
2. **User Behavior**: Engagement increasing with recent feature launches
3. **Conversion**: Funnel performance stable

## Recommendations

1. ${data.anomaly ? 'Deep dive into anomaly causes' : 'Continue monitoring key metrics'}
2. A/B test optimizations for conversion
3. Increase focus on retention initiatives

## Context

${data.context || 'No recent major changes to note.'}`;
}

function generateStakeholderOutput(data) {
    return `## ${data.period} Update for ${data.audience}

**Date**: ${new Date().toLocaleDateString()}
**Period**: ${data.period}

## 🎯 Key Highlights

${data.highlights || '- Successfully launched key feature\n- Hit growth targets\n- Improved user satisfaction scores'}

## 📊 Metrics at a Glance

| Metric | Status | Change |
|--------|--------|--------|
| User Growth | ✅ On Track | +15% |
| Engagement | ✅ On Track | +12% |
| Revenue | ⚠️ Monitoring | +8% |

## 🚀 Shipped This Period

1. Major feature launches
2. Performance improvements
3. Bug fixes and quality improvements

## 🚧 Current Blockers

${data.blockers || 'No major blockers currently'}

## ⚠️ Risks & Mitigation

1. **Risk**: Potential resource constraints
   - **Mitigation**: Reprioritizing roadmap items

## 🎯 Next Period Focus

1. Continue momentum on key initiatives
2. Address current blockers
3. Prepare for upcoming launches

## 💬 Decisions Needed

${data.decisions_needed || 'No urgent decisions required at this time'}

## Questions?

Happy to discuss any of these items in more detail.`;
}

function generatePrioritizationOutput(data) {
    const features = data.features.split('\n').filter(f => f.trim());

    return `## Feature Prioritization Analysis

**Framework**: ${data.framework}
**Features Analyzed**: ${features.length}

## Prioritization Results

${features.map((feature, idx) => {
        const reach = Math.floor(Math.random() * 5 + 5);
        const impact = Math.floor(Math.random() * 5 + 5);
        const confidence = Math.floor(Math.random() * 30 + 70);
        const effort = Math.floor(Math.random() * 6 + 2);
        const rice = Math.floor((reach * impact * confidence) / (effort * 10));

        return `
### ${idx + 1}. ${feature.trim()}

**RICE Score**: ${rice}
- Reach: ${reach}/10 (${reach * 1000} users)
- Impact: ${impact}/10
- Confidence: ${confidence}%
- Effort: ${effort} person-weeks

**Priority**: ${rice > 50 ? '🔴 High' : rice > 25 ? '🟡 Medium' : '🟢 Low'}
`;
    }).join('\n')}

## Recommended Priority Order

${features
    .map((f, idx) => ({ name: f.trim(), score: Math.floor(Math.random() * 100 + 50) }))
    .sort((a, b) => b.score - a.score)
    .map((f, idx) => `${idx + 1}. ${f.name} (Score: ${f.score})`)
    .join('\n')}

## Context & Recommendations

${data.context || 'Prioritization based on RICE framework analysis.'}

### Next Steps
1. Validate assumptions with stakeholders
2. Confirm effort estimates with engineering
3. Consider dependencies and sequencing`;
}

// Show loading state
function showLoading() {
    // You could show a loading spinner in the modal
    const modal = document.getElementById('workflow-modal');
    const body = document.getElementById('modal-body');
    body.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Running workflow...</p>
        </div>
    `;
    modal.classList.add('active');
}

function hideLoading() {
    closeWorkflowModal();
}

// Show output
function showOutput(workflowName, output) {
    state.currentOutput = output;

    const modal = document.getElementById('output-modal');
    const title = document.getElementById('output-modal-title');
    const content = document.getElementById('output-content');

    title.textContent = workflowName;

    // Convert markdown-like output to HTML
    const htmlOutput = output
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^### (.*$)/gim, '<h3>$1</h3>')
        .replace(/^#### (.*$)/gim, '<h4>$1</h4>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n\n/g, '</p><p>')
        .replace(/^\|(.+)\|$/gim, (match) => {
            const cells = match.split('|').filter(c => c.trim());
            return '<tr>' + cells.map(c => `<td>${c.trim()}</td>`).join('') + '</tr>';
        });

    content.innerHTML = htmlOutput;
    modal.classList.add('active');

    updateRecentActivity();
}

function closeOutputModal() {
    document.getElementById('output-modal').classList.remove('active');
}

// Copy output
function copyOutput() {
    navigator.clipboard.writeText(state.currentOutput);
    alert('Output copied to clipboard!');
}

// Download output
function downloadOutput() {
    const blob = new Blob([state.currentOutput], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-native-pm-${state.currentWorkflow}-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
}

// Save to history
function saveToHistory(workflowId, inputs, output) {
    const historyItem = {
        id: Date.now(),
        workflow: workflowId,
        workflowName: workflows[workflowId].name,
        inputs,
        output,
        timestamp: new Date().toISOString()
    };

    state.workflowHistory.unshift(historyItem);

    // Save to localStorage
    try {
        localStorage.setItem('ai-native-pm-history', JSON.stringify(state.workflowHistory.slice(0, 50)));
    } catch (e) {
        console.error('Failed to save history', e);
    }

    updateHistoryView();
}

// Load history from localStorage
function loadHistory() {
    try {
        const saved = localStorage.getItem('ai-native-pm-history');
        if (saved) {
            state.workflowHistory = JSON.parse(saved);
            updateHistoryView();
        }
    } catch (e) {
        console.error('Failed to load history', e);
    }
}

// Update history view
function updateHistoryView() {
    const container = document.getElementById('history-list');

    if (state.workflowHistory.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No workflow history yet. Run a workflow to see it here.</p></div>';
        return;
    }

    container.innerHTML = state.workflowHistory.map(item => `
        <div class="history-item">
            <div class="history-item-info">
                <h4>${workflows[item.workflow]?.icon || '📄'} ${item.workflowName}</h4>
                <p class="history-item-meta">
                    ${new Date(item.timestamp).toLocaleString()}
                </p>
            </div>
            <div class="history-item-actions">
                <button class="btn btn-secondary" onclick="viewHistoryItem(${item.id})">View</button>
            </div>
        </div>
    `).join('');
}

// Update recent activity
function updateRecentActivity() {
    const container = document.getElementById('recent-activity');
    const recent = state.workflowHistory.slice(0, 5);

    if (recent.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No recent activity. Start by running a workflow above.</p></div>';
        return;
    }

    container.innerHTML = recent.map(item => `
        <div class="recent-item">
            <div class="recent-item-info">
                <h4>${workflows[item.workflow]?.icon || '📄'} ${item.workflowName}</h4>
                <p>${new Date(item.timestamp).toLocaleString()}</p>
            </div>
            <button class="btn btn-secondary" onclick="viewHistoryItem(${item.id})">View</button>
        </div>
    `).join('');
}

// View history item
function viewHistoryItem(id) {
    const item = state.workflowHistory.find(h => h.id === id);
    if (item) {
        showOutput(item.workflowName, item.output);
    }
}

// View template
function viewTemplate(templateName) {
    alert(`Template viewer for ${templateName} - Would load template file in production`);
}

// Make functions globally available
window.switchView = switchView;
window.openWorkflowModal = openWorkflowModal;
window.closeWorkflowModal = closeWorkflowModal;
window.runWorkflow = runWorkflow;
window.closeOutputModal = closeOutputModal;
window.copyOutput = copyOutput;
window.downloadOutput = downloadOutput;
window.viewHistoryItem = viewHistoryItem;
window.viewTemplate = viewTemplate;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

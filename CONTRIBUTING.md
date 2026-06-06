# Contributing to PM-OS

Thank you for your interest in contributing to PM-OS! This guide will help you get started.

## How to Contribute

### 1. Reporting Issues

Found a bug or have a feature request?

- Check if the issue already exists
- Use the issue template
- Provide clear reproduction steps
- Include your environment details

### 2. Contributing Code

#### Setup Development Environment

```bash
# Fork and clone the repository
git clone https://github.com/yourusername/PM-OS.git
cd PM-OS

# Install dependencies
npm install

# Start development server
npm run dev
```

#### Making Changes

1. Create a feature branch: `git checkout -b feature/your-feature-name`
2. Make your changes
3. Test thoroughly
4. Commit with clear messages: `git commit -m "Add: feature description"`
5. Push and create a pull request

#### Code Style

- Use clear, descriptive variable names
- Comment complex logic
- Keep functions small and focused
- Follow existing code patterns

### 3. Contributing Skills

Want to add a new PM workflow?

Create a file in the appropriate location with this structure:

```markdown
# Skill Name

**When to use**: [Description]

**Triggers**: [Keywords or patterns]

## Instructions

[Detailed instructions for Claude on how to execute this workflow]

## Example Usage

```
/pm:your-skill-name [arguments]
```

## Output Format

[Expected output structure]
```

See existing skills for examples.

### 4. Contributing Templates

Add new document templates to `templates/`:

```markdown
# Template Name

[Template structure with {PLACEHOLDERS}]
```

### 5. Contributing Documentation

Documentation improvements are always welcome:

- Fix typos or unclear wording
- Add examples
- Improve explanations
- Translate to other languages

## Pull Request Process

1. **Update documentation** if you change functionality
2. **Add examples** if you add a new feature
3. **Test thoroughly** - test the web UI and CLI workflows
4. **Keep PRs focused** - one feature/fix per PR
5. **Write clear descriptions** - explain what and why

### PR Template

```markdown
## Description
[Clear description of what this PR does]

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement

## Testing
[How did you test this?]

## Screenshots (if applicable)
[Add screenshots of UI changes]

## Checklist
- [ ] Code follows project style
- [ ] Documentation updated
- [ ] Examples added (if new feature)
- [ ] Tested in web UI and CLI
```

## Development Guidelines

### Project Structure

```
PM-OS/
├── templates/       # Document templates
├── examples/        # Example outputs
├── docs/            # Documentation
├── utils/           # Helper scripts
├── index.html       # Web UI entry
├── app.js           # Web UI logic
├── style.css        # Web UI styles
└── README.md        # Main documentation
```

### Adding a New Workflow

1. **Define the workflow** in `app.js`:

```javascript
workflows.yourworkflow = {
    name: 'Your Workflow Name',
    icon: '🎯',
    description: 'What this workflow does',
    fields: [
        { 
            name: 'input_name', 
            label: 'Input Label', 
            type: 'text', 
            required: true,
            placeholder: 'Example input'
        }
    ]
}
```

2. **Add output generator**:

```javascript
function generateYourWorkflowOutput(data) {
    return `## Your Workflow Results\n\n${data.input_name}`;
}
```

3. **Update the UI** in `index.html` to include your workflow in the appropriate category.

4. **Document it** in `docs/SKILLS_GUIDE.md`.

5. **Add an example** in `examples/`.

### Testing

Before submitting:

- [ ] Test in web UI (all browsers if possible)
- [ ] Test form validation
- [ ] Test output generation
- [ ] Test with edge cases (empty inputs, very long inputs)
- [ ] Check mobile responsiveness
- [ ] Verify documentation is clear

## Community Guidelines

- Be respectful and inclusive
- Help others learn and grow
- Give constructive feedback
- Focus on the problem, not the person
- Celebrate contributions

## Recognition

Contributors will be recognized in:
- README.md Contributors section
- Release notes for significant contributions
- Project documentation

## Questions?

- Open a GitHub Discussion for questions
- Tag maintainers in issues
- Join community Slack (link in README)

## License

By contributing, you agree that your contributions will be licensed under the project's MIT License.

---

Thank you for making PM-OS better! 🚀

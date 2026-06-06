# Get Started with PM-OS 🚀

**Ready in 3 steps • Takes 2 minutes**

---

## Step 1: Install

Open Terminal in this directory and run:

```bash
./start.sh
```

**What this does:**
- Fixes npm permissions if needed
- Installs dependencies (Vite)
- Starts the development server

**First time?** The script will install packages (~30 seconds).

---

## Step 2: Open

Your browser should automatically open to:

**http://localhost:5173**

If not, click that link or copy/paste it into your browser.

---

## Step 3: Try a Workflow

1. **Click "Generate PRD"** (first quick action card)

2. **Fill in the form:**
   ```
   Feature Name: Dark Mode
   Description: Add dark mode to reduce eye strain
   Target Users: All users
   Business Goal: Increase engagement
   Timeline: Q3
   ```

3. **Click "Run Workflow"**

4. **View your PRD!** 
   - Copy to clipboard
   - Download as Markdown
   - Saved to History automatically

---

## What's Next?

### Learn the Workflows

Explore all 12 workflows:
- **Strategic**: PRD, Roadmap, Prioritization, OKRs
- **Research**: Competitor Analysis, User Feedback, Market Research
- **Data**: Metrics Analysis, A/B Tests
- **Stakeholder**: Executive Updates, Meeting Prep

### Read the Guides

- [QUICK_START.md](QUICK_START.md) - 5-minute complete guide
- [SKILLS_GUIDE.md](docs/SKILLS_GUIDE.md) - All workflows explained
- [VISUAL_OVERVIEW.md](VISUAL_OVERVIEW.md) - Visual diagrams

### See Examples

Check out full examples:
- [example-prd.md](examples/example-prd.md) - Complete PRD (15,000 words)
- [example-roadmap.md](examples/example-roadmap.md) - Q3 Roadmap (12,000 words)

### Customize

- Edit templates in `templates/` folder
- Add your product context
- Create custom workflows (see [WEB_UI_GUIDE.md](docs/WEB_UI_GUIDE.md))

---

## Troubleshooting

### "Permission denied" when running start.sh

```bash
chmod +x start.sh
./start.sh
```

### npm errors

```bash
sudo chown -R $(whoami) ~/.npm
npm install
```

### Port 5173 already in use

Edit `vite.config.js` and change the port:
```javascript
server: {
  port: 3000  // use any available port
}
```

### Browser doesn't open automatically

Manually visit: http://localhost:5173

---

## Quick Command Reference

```bash
# Start development server
npm run dev

# Or use the startup script
./start.sh

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Need Help?

- 📖 [Full Documentation](docs/)
- ❓ [FAQ](docs/FAQ.md)
- 🏗️ [Architecture](docs/ARCHITECTURE.md)
- 🤝 [Contributing](CONTRIBUTING.md)

---

## Your First Week with PM-OS

### Day 1: Explore
- ✅ Run the getting started workflow above
- ✅ Try 2-3 different workflows
- ✅ Read the example PRD

### Day 2: Create
- ✅ Generate a real PRD for your product
- ✅ Create a competitor analysis
- ✅ Customize a template

### Day 3: Integrate
- ✅ Add your product context to settings
- ✅ Use workflows in your actual PM work
- ✅ Share an output with your team

### Day 4: Learn
- ✅ Read the full Skills Guide
- ✅ Explore all 12 workflows
- ✅ Review architecture docs

### Day 5: Optimize
- ✅ Create custom workflows for your needs
- ✅ Set up your workflow routine
- ✅ Provide feedback / suggest improvements

---

**That's it! You're ready to optimize your PM workflow. 🎉**

Questions? Check [FAQ.md](docs/FAQ.md) or open an issue on GitHub.

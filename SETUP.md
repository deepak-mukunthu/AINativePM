# PM-OS Setup Guide

Complete setup instructions for PM-OS.

## Prerequisites

- Node.js 18+ and npm
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Optional: Claude Code CLI for AI-powered workflows

## Installation

### 1. Fix npm Permissions (if needed)

If you see npm permission errors:

```bash
sudo chown -R $(whoami) ~/.npm
```

### 2. Install Dependencies

```bash
cd PM-OS
npm install
```

This installs:
- `vite` - Development server and build tool
- `express` - Backend server (for future API integration)

### 3. Start Development Server

```bash
npm run dev
```

This starts Vite dev server at [http://localhost:5173](http://localhost:5173).

The browser should open automatically. If not, open the URL manually.

## Verification

Once the dev server starts, you should see:

```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Test the Web UI

1. Open [http://localhost:5173](http://localhost:5173)
2. You should see the PM-OS dashboard
3. Click "Generate PRD" quick action
4. Fill in a feature name and description
5. Click "Run Workflow"
6. Verify the output displays

## Project Structure

After setup, your directory should look like:

```
PM-OS/
├── node_modules/           # Dependencies (created by npm install)
├── docs/                   # Documentation
│   ├── SKILLS_GUIDE.md
│   ├── QUICK_START.md
│   ├── FAQ.md
│   ├── WEB_UI_GUIDE.md
│   └── ARCHITECTURE.md
├── examples/               # Example outputs
│   ├── example-prd.md
│   └── example-roadmap.md
├── templates/              # Document templates
│   ├── prd-template.md
│   └── roadmap-template.md
├── utils/                  # Utility scripts
├── index.html              # Web UI entry point
├── app.js                  # Application logic
├── style.css               # Styles
├── vite.config.js          # Vite configuration
├── package.json            # Dependencies
├── .gitignore              # Git ignore rules
├── README.md               # Main documentation
├── SETUP.md                # This file
└── CONTRIBUTING.md         # Contribution guidelines
```

## Configuration

### Optional: Product Context

Create `.env.local` (not tracked by git):

```bash
PRODUCT_NAME="Your Product"
COMPANY_NAME="Your Company"
```

Or edit directly in the web UI (Settings - coming soon).

### Optional: AI API Integration

For production use with real AI API integration:

1. Get your preferred AI API key (OpenAI, Anthropic, etc.)
2. Create `.env`:
   ```
   AI_API_KEY=your-api-key-here
   ```
3. Update `app.js` to call backend API (see [WEB_UI_GUIDE.md](docs/WEB_UI_GUIDE.md))

## Available Commands

### Development

```bash
npm run dev       # Start dev server
```

### Production

```bash
npm run build     # Build for production
npm run preview   # Preview production build
```

### Other

```bash
npm start         # Run backend server (future)
```

## Troubleshooting

### Port Already in Use

If port 5173 is taken:

```bash
# Edit vite.config.js and change port:
server: {
  port: 3000  // or any available port
}
```

### Browser Doesn't Open Automatically

Disable auto-open in `vite.config.js`:

```javascript
server: {
  open: false
}
```

### CSS/JS Not Loading

1. Clear browser cache: `Cmd+Shift+R` (Mac) or `Ctrl+F5` (Windows)
2. Restart dev server
3. Check browser console for errors

### LocalStorage Not Working

- Not in private/incognito mode
- Browser allows LocalStorage (check settings)
- Storage quota not exceeded

### npm Permissions Issues

If you continue to see permission errors:

```bash
# Option 1: Fix ownership
sudo chown -R $(whoami) ~/.npm

# Option 2: Use a node version manager (recommended)
# Install nvm: https://github.com/nvm-sh/nvm
nvm install 18
nvm use 18
```

## Next Steps

Once setup is complete:

1. **Read the Quick Start**: [docs/QUICK_START.md](docs/QUICK_START.md)
2. **Explore Skills**: [docs/SKILLS_GUIDE.md](docs/SKILLS_GUIDE.md)
3. **Try Examples**: Look at `examples/` directory
4. **Customize Templates**: Edit files in `templates/`

## Development Workflow

### Making Changes

1. Edit files (`app.js`, `style.css`, `index.html`)
2. Changes hot-reload automatically
3. Refresh browser if needed

### Adding Workflows

1. Define workflow in `app.js` (see existing examples)
2. Add output generator function
3. Update UI if needed (categories, etc.)
4. Test thoroughly

### Adding Templates

1. Create new `.md` file in `templates/`
2. Use `{PLACEHOLDER}` format for variables
3. Document template structure

## Production Deployment

### Build

```bash
npm run build
```

Outputs to `dist/` directory.

### Deploy to Vercel

```bash
npm install -g vercel
vercel deploy
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### Deploy to GitHub Pages

```bash
npm run build
# Push dist/ to gh-pages branch
```

### Custom Server

Upload `dist/` contents to any web server that serves static files.

## Getting Help

- **Documentation**: Check `docs/` directory
- **Examples**: See `examples/` for sample outputs
- **Issues**: Open GitHub issue
- **FAQ**: [docs/FAQ.md](docs/FAQ.md)

## Health Check

Verify everything is working:

```bash
# 1. Dependencies installed
ls node_modules/vite  # should show files

# 2. Dev server runs
npm run dev  # should start without errors

# 3. Build works
npm run build  # should create dist/ directory

# 4. Preview works
npm run preview  # should serve from dist/
```

All green? You're ready to go! 🚀

---

For detailed usage instructions, see [QUICK_START.md](docs/QUICK_START.md).

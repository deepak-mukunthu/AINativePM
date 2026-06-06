#!/bin/bash

# PM-OS Startup Script

echo "🚀 Starting PM-OS..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    echo ""

    # Fix npm permissions if needed
    if ! npm install 2>/dev/null; then
        echo "⚠️  npm permission issue detected"
        echo "Fixing npm permissions..."
        sudo chown -R $(whoami) ~/.npm

        echo ""
        echo "Retrying npm install..."
        npm install
    fi
fi

echo ""
echo "✨ Starting development server..."
echo ""
echo "PM-OS will open in your browser at http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev

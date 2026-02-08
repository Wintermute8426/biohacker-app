#!/bin/bash
# Quick script to push Biohacker app to GitHub

set -e

echo "🚀 Biohacker App - GitHub Push Script"
echo "======================================"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Not in biohacker-app directory!"
    echo "Run: cd ~/.openclaw/workspace/biohacker-app"
    exit 1
fi

# Check if git remote is set
if git remote | grep -q origin; then
    echo "✅ Git remote 'origin' already configured"
    git remote -v
else
    echo "⚠️  No git remote configured yet!"
    echo ""
    echo "Please create a GitHub repo first, then run:"
    echo "  git remote add origin https://github.com/YOUR_USERNAME/biohacker-app.git"
    echo ""
    echo "Or use SSH:"
    echo "  git remote add origin git@github.com:YOUR_USERNAME/biohacker-app.git"
    echo ""
    read -p "Enter your GitHub repo URL (or press Enter to skip): " REPO_URL
    
    if [ -n "$REPO_URL" ]; then
        git remote add origin "$REPO_URL"
        echo "✅ Remote added: $REPO_URL"
    else
        echo "❌ Skipping push - no remote configured"
        exit 1
    fi
fi

echo ""
echo "📋 Current branch:"
git branch

echo ""
echo "📦 Commits ready to push:"
git log --oneline origin/main..HEAD 2>/dev/null || git log --oneline HEAD

echo ""
read -p "Ready to push to GitHub? (y/n): " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    # Rename branch to main if needed
    CURRENT_BRANCH=$(git branch --show-current)
    if [ "$CURRENT_BRANCH" != "main" ]; then
        echo "🔄 Renaming branch $CURRENT_BRANCH to main..."
        git branch -M main
    fi
    
    # Push to GitHub
    echo "⬆️  Pushing to GitHub..."
    git push -u origin main
    
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo ""
    echo "🎬 GitHub Actions should now be running!"
    echo "   Check: https://github.com/YOUR_USERNAME/biohacker-app/actions"
    echo ""
    echo "📸 Screenshots will be available as artifacts once the workflow completes (~15-20 min)"
else
    echo "❌ Push cancelled"
    exit 0
fi

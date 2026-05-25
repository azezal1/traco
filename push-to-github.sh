#!/bin/bash

# Push to GitHub Script
# Repository: https://github.com/azezal1/traco.git

echo "🚀 Pushing Traco to GitHub"
echo "========================="
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    echo "Download from: https://git-scm.com/downloads"
    exit 1
fi

echo "✅ Git is installed"
echo ""

# Check if .git exists
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
    echo "✅ Git initialized"
else
    echo "✅ Git already initialized"
fi

echo ""

# Check for uncommitted changes
if [[ -n $(git status -s) ]]; then
    echo "📝 Files to commit:"
    git status --short
    echo ""
    
    read -p "Commit all changes? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git add .
        echo "✅ Files staged"
        
        read -p "Enter commit message (or press Enter for default): " commit_msg
        if [ -z "$commit_msg" ]; then
            commit_msg="Initial commit - Traco productivity tracking app"
        fi
        
        git commit -m "$commit_msg"
        echo "✅ Changes committed"
    fi
else
    echo "✅ No uncommitted changes"
fi

echo ""

# Check if remote exists
if git remote | grep -q origin; then
    echo "⚠️  Remote 'origin' already exists"
    current_remote=$(git remote get-url origin)
    echo "Current remote: $current_remote"
    
    read -p "Change to https://github.com/azezal1/traco.git? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git remote set-url origin https://github.com/azezal1/traco.git
        echo "✅ Remote updated"
    fi
else
    echo "🔗 Adding GitHub remote..."
    git remote add origin https://github.com/azezal1/traco.git
    echo "✅ Remote added: https://github.com/azezal1/traco.git"
fi

echo ""

# Verify remote
remote_url=$(git remote get-url origin)
echo "📍 Remote URL: $remote_url"

echo ""

# Push to GitHub
echo "🚀 Ready to push to GitHub!"
read -p "Push to GitHub now? (y/n) " -n 1 -r
echo

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "📤 Pushing to GitHub..."
    echo "Repository: https://github.com/azezal1/traco.git"
    echo ""
    
    git branch -M main
    git push -u origin main
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ Successfully pushed to GitHub!"
        echo ""
        echo "🎉 Your code is now on GitHub!"
        echo "View at: https://github.com/azezal1/traco"
        echo ""
        echo "Next steps:"
        echo "1. Go to https://vercel.com/new"
        echo "2. Import your GitHub repository"
        echo "3. Add environment variables"
        echo "4. Deploy!"
        echo ""
        echo "See DEPLOY_TO_VERCEL.md for detailed instructions"
    else
        echo ""
        echo "❌ Push failed"
        echo ""
        echo "Common issues:"
        echo "1. Authentication - Use personal access token as password"
        echo "2. Repository doesn't exist - Create it on GitHub first"
        echo "3. Permission denied - Check your GitHub credentials"
        echo ""
        echo "See PUSH_TO_GITHUB.md for troubleshooting"
    fi
else
    echo ""
    echo "⏸️  Push cancelled"
    echo ""
    echo "To push manually, run:"
    echo "  git branch -M main"
    echo "  git push -u origin main"
fi

echo ""

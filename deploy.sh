#!/bin/bash

# Traco Deployment Script
# This script helps you deploy Traco to Vercel

echo "🚀 Traco Deployment Helper"
echo "=========================="
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
    echo "✅ Git initialized"
else
    echo "✅ Git already initialized"
fi

# Check if there are uncommitted changes
if [[ -n $(git status -s) ]]; then
    echo ""
    echo "📝 Uncommitted changes detected"
    read -p "Do you want to commit all changes? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git add .
        read -p "Enter commit message: " commit_msg
        git commit -m "$commit_msg"
        echo "✅ Changes committed"
    fi
else
    echo "✅ No uncommitted changes"
fi

# Check if remote is set
if ! git remote | grep -q origin; then
    echo ""
    echo "🔗 No remote repository found"
    read -p "Enter your GitHub repository URL: " repo_url
    git remote add origin "$repo_url"
    echo "✅ Remote added"
else
    echo "✅ Remote repository configured"
fi

# Push to GitHub
echo ""
read -p "Do you want to push to GitHub? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    git branch -M main
    git push -u origin main
    echo "✅ Pushed to GitHub"
fi

# Vercel deployment
echo ""
echo "📦 Ready to deploy to Vercel!"
echo ""
echo "Next steps:"
echo "1. Go to https://vercel.com/new"
echo "2. Import your GitHub repository"
echo "3. Add environment variables (see .env.production.example)"
echo "4. Click Deploy"
echo ""
echo "Or use Vercel CLI:"
echo "  npm i -g vercel"
echo "  vercel --prod"
echo ""
echo "📚 Full guide: DEPLOY_TO_VERCEL.md"
echo ""
echo "🎉 Good luck with your deployment!"

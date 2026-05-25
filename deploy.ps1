# Traco Deployment Script for Windows PowerShell
# This script helps you deploy Traco to Vercel

Write-Host "🚀 Traco Deployment Helper" -ForegroundColor Cyan
Write-Host "==========================" -ForegroundColor Cyan
Write-Host ""

# Check if git is initialized
if (-not (Test-Path .git)) {
    Write-Host "📦 Initializing git repository..." -ForegroundColor Yellow
    git init
    Write-Host "✅ Git initialized" -ForegroundColor Green
} else {
    Write-Host "✅ Git already initialized" -ForegroundColor Green
}

# Check if there are uncommitted changes
$status = git status --short
if ($status) {
    Write-Host ""
    Write-Host "📝 Uncommitted changes detected" -ForegroundColor Yellow
    $commit = Read-Host "Do you want to commit all changes? (y/n)"
    if ($commit -eq "y") {
        git add .
        $commitMsg = Read-Host "Enter commit message"
        git commit -m "$commitMsg"
        Write-Host "✅ Changes committed" -ForegroundColor Green
    }
} else {
    Write-Host "✅ No uncommitted changes" -ForegroundColor Green
}

# Check if remote is set
$remote = git remote
if (-not ($remote -contains "origin")) {
    Write-Host ""
    Write-Host "🔗 No remote repository found" -ForegroundColor Yellow
    $repoUrl = Read-Host "Enter your GitHub repository URL"
    git remote add origin $repoUrl
    Write-Host "✅ Remote added" -ForegroundColor Green
} else {
    Write-Host "✅ Remote repository configured" -ForegroundColor Green
}

# Push to GitHub
Write-Host ""
$push = Read-Host "Do you want to push to GitHub? (y/n)"
if ($push -eq "y") {
    git branch -M main
    git push -u origin main
    Write-Host "✅ Pushed to GitHub" -ForegroundColor Green
}

# Vercel deployment
Write-Host ""
Write-Host "📦 Ready to deploy to Vercel!" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Go to https://vercel.com/new"
Write-Host "2. Import your GitHub repository"
Write-Host "3. Add environment variables (see .env.production.example)"
Write-Host "4. Click Deploy"
Write-Host ""
Write-Host "Or use Vercel CLI:" -ForegroundColor Yellow
Write-Host "  npm i -g vercel"
Write-Host "  vercel --prod"
Write-Host ""
Write-Host "📚 Full guide: DEPLOY_TO_VERCEL.md" -ForegroundColor Cyan
Write-Host ""
Write-Host "🎉 Good luck with your deployment!" -ForegroundColor Green

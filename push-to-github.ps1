# Push to GitHub Script
# Repository: https://github.com/azezal1/traco.git

Write-Host "🚀 Pushing Traco to GitHub" -ForegroundColor Cyan
Write-Host "=========================" -ForegroundColor Cyan
Write-Host ""

# Check if git is installed
try {
    git --version | Out-Null
    Write-Host "✅ Git is installed" -ForegroundColor Green
} catch {
    Write-Host "❌ Git is not installed. Please install Git first." -ForegroundColor Red
    Write-Host "Download from: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

Write-Host ""

# Check if .git exists
if (-not (Test-Path .git)) {
    Write-Host "📦 Initializing git repository..." -ForegroundColor Yellow
    git init
    Write-Host "✅ Git initialized" -ForegroundColor Green
} else {
    Write-Host "✅ Git already initialized" -ForegroundColor Green
}

Write-Host ""

# Check for uncommitted changes
$status = git status --short
if ($status) {
    Write-Host "📝 Files to commit:" -ForegroundColor Yellow
    git status --short
    Write-Host ""
    
    $commit = Read-Host "Commit all changes? (y/n)"
    if ($commit -eq "y") {
        git add .
        Write-Host "✅ Files staged" -ForegroundColor Green
        
        $commitMsg = Read-Host "Enter commit message (or press Enter for default)"
        if ([string]::IsNullOrWhiteSpace($commitMsg)) {
            $commitMsg = "Initial commit - Traco productivity tracking app"
        }
        
        git commit -m "$commitMsg"
        Write-Host "✅ Changes committed" -ForegroundColor Green
    }
} else {
    Write-Host "✅ No uncommitted changes" -ForegroundColor Green
}

Write-Host ""

# Check if remote exists
$remote = git remote
if ($remote -contains "origin") {
    Write-Host "⚠️  Remote 'origin' already exists" -ForegroundColor Yellow
    $currentRemote = git remote get-url origin
    Write-Host "Current remote: $currentRemote" -ForegroundColor Gray
    
    $change = Read-Host "Change to https://github.com/azezal1/traco.git? (y/n)"
    if ($change -eq "y") {
        git remote set-url origin https://github.com/azezal1/traco.git
        Write-Host "✅ Remote updated" -ForegroundColor Green
    }
} else {
    Write-Host "🔗 Adding GitHub remote..." -ForegroundColor Yellow
    git remote add origin https://github.com/azezal1/traco.git
    Write-Host "✅ Remote added: https://github.com/azezal1/traco.git" -ForegroundColor Green
}

Write-Host ""

# Verify remote
$remoteUrl = git remote get-url origin
Write-Host "📍 Remote URL: $remoteUrl" -ForegroundColor Cyan

Write-Host ""

# Push to GitHub
Write-Host "🚀 Ready to push to GitHub!" -ForegroundColor Cyan
$push = Read-Host "Push to GitHub now? (y/n)"

if ($push -eq "y") {
    Write-Host ""
    Write-Host "📤 Pushing to GitHub..." -ForegroundColor Yellow
    Write-Host "Repository: https://github.com/azezal1/traco.git" -ForegroundColor Gray
    Write-Host ""
    
    git branch -M main
    git push -u origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
        Write-Host ""
        Write-Host "🎉 Your code is now on GitHub!" -ForegroundColor Cyan
        Write-Host "View at: https://github.com/azezal1/traco" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Next steps:" -ForegroundColor Yellow
        Write-Host "1. Go to https://vercel.com/new" -ForegroundColor White
        Write-Host "2. Import your GitHub repository" -ForegroundColor White
        Write-Host "3. Add environment variables" -ForegroundColor White
        Write-Host "4. Deploy!" -ForegroundColor White
        Write-Host ""
        Write-Host "See DEPLOY_TO_VERCEL.md for detailed instructions" -ForegroundColor Gray
    } else {
        Write-Host ""
        Write-Host "❌ Push failed" -ForegroundColor Red
        Write-Host ""
        Write-Host "Common issues:" -ForegroundColor Yellow
        Write-Host "1. Authentication - Use personal access token as password" -ForegroundColor White
        Write-Host "2. Repository doesn't exist - Create it on GitHub first" -ForegroundColor White
        Write-Host "3. Permission denied - Check your GitHub credentials" -ForegroundColor White
        Write-Host ""
        Write-Host "See PUSH_TO_GITHUB.md for troubleshooting" -ForegroundColor Gray
    }
} else {
    Write-Host ""
    Write-Host "⏸️  Push cancelled" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To push manually, run:" -ForegroundColor Gray
    Write-Host "  git branch -M main" -ForegroundColor White
    Write-Host "  git push -u origin main" -ForegroundColor White
}

Write-Host ""

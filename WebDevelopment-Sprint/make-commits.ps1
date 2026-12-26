# make-commits.ps1
# Commits the SmartCal project feature by feature, one commit per piece of real work.
# Run it from the repo folder that contains smartcal-backend and smartcal-frontend.
#   Set-ExecutionPolicy -Scope Process Bypass
#   .\make-commits.ps1
# It does NOT push. Check "git log --oneline", then run "git push" yourself.
# Commits are dated when you run the script. Do not backdate them.

$B = "smartcal-backend"
$F = "smartcal-frontend"

# ---------- safety checks ----------
if (-not (Test-Path $B) -or -not (Test-Path $F)) {
    Write-Host "Run this from the folder that contains $B and $F." -ForegroundColor Red
    exit 1
}
git rev-parse --is-inside-work-tree *> $null
if ($LASTEXITCODE -ne 0) {
    Write-Host "This folder is not a git repository. Run 'git init' or clone your repo first." -ForegroundColor Red
    exit 1
}
if (-not (git config user.name) -or -not (git config user.email)) {
    Write-Host "Set your git identity first:" -ForegroundColor Red
    Write-Host '  git config user.name "Your Name"'
    Write-Host '  git config user.email "you@example.com"'
    exit 1
}
if (-not (Test-Path "$B/.env.example") -and -not (Test-Path ".gitignore") -and -not (Test-Path "$B/.gitignore")) {
    Write-Host "No .gitignore found. Create one first so .env and node_modules stay out of git." -ForegroundColor Red
    exit 1
}
$trackedEnv = git ls-files | Select-String -Pattern "(^|/)\.env$"
if ($trackedEnv) {
    Write-Host ".env is already tracked by git. Remove it first with:" -ForegroundColor Red
    Write-Host "  git rm --cached $B/.env"
    Write-Host "Then change your database password and JWT_SECRET, because it may already be public." -ForegroundColor Yellow
    exit 1
}

# ---------- helper ----------
# Stages only the paths that exist, and commits only if something new was staged.
function Commit-Step {
    param([string]$Message, [string[]]$Paths)
    $existing = @($Paths | Where-Object { Test-Path $_ })
    if ($existing.Count -eq 0) {
        Write-Host "skip (files not found): $Message" -ForegroundColor Yellow
        return
    }
    git add -- $existing 2>$null
    git diff --cached --quiet
    if ($LASTEXITCODE -ne 0) {
        git commit -q -m $Message
        Write-Host "committed: $Message" -ForegroundColor Green
    } else {
        Write-Host "skip (nothing new): $Message" -ForegroundColor DarkGray
    }
}

# ---------- project setup ----------
Commit-Step "chore(project): add gitignore and env example" @(".gitignore", "$B/.gitignore", "$B/.env.example", "$F/.gitignore")

# ---------- backend ----------
Commit-Step "build(backend): initialise express project and dependencies" @("$B/package.json", "$B/package-lock.json")
Commit-Step "feat(server): add express server entry point" @("$B/server.js")
Commit-Step "feat(db): add postgres connection and database setup" @("$B/src/config/db.js")
Commit-Step "feat(db): add database init and seed scripts" @("$B/src/config/initDb.js", "$B/src/config/seed.js")
Commit-Step "feat(db): add ingredient and recipe seed data" @("$B/src/data")
Commit-Step "feat(utils): add app error class and token helpers" @("$B/src/utils/AppError.js", "$B/src/utils/token.js")
Commit-Step "feat(validation): add request validators" @("$B/src/utils/validator.js")
Commit-Step "feat(db): add users table and user model" @("$B/src/models/userModel.js")
Commit-Step "feat(auth): add register, login, logout and preferences controller" @("$B/src/controllers/authController.js")
Commit-Step "feat(auth): add auth routes" @("$B/src/routes/authRoutes.js")
Commit-Step "feat(middleware): add logger, not found and error handler" @("$B/src/middleware/logger.js", "$B/src/middleware/notFound.js", "$B/src/middleware/errorHandler.js")
Commit-Step "feat(middleware): add jwt auth and role checks" @("$B/src/middleware/auth.js")
Commit-Step "feat(middleware): add cors and security headers" @("$B/src/middleware/cors.js", "$B/src/middleware/securityHeaders.js")
Commit-Step "feat(catalog): add ingredient catalog model, controller and routes" @("$B/src/models/catalogModel.js", "$B/src/controllers/catalogController.js", "$B/src/routes/catalogRoutes.js")
Commit-Step "feat(inventory): add inventory tables and model" @("$B/src/models/inventoryModel.js")
Commit-Step "feat(utils): add freshness colour helper" @("$B/src/utils/freshness.js")
Commit-Step "feat(inventory): add pantry controller and routes" @("$B/src/controllers/inventoryController.js", "$B/src/routes/inventoryRoutes.js")
Commit-Step "feat(recipes): add recipe tables and model" @("$B/src/models/recipeModel.js")
Commit-Step "feat(recipes): add near-expiry suggestion matcher" @("$B/src/utils/recipeMatcher.js")
Commit-Step "feat(recipes): add recipe controller and routes" @("$B/src/controllers/recipeController.js", "$B/src/routes/recipeRoutes.js")
Commit-Step "feat(analytics): add food rescued and savings endpoint" @("$B/src/controllers/analyticsController.js", "$B/src/routes/analyticsRoutes.js")
Commit-Step "feat(admin): add admin model, controller and routes" @("$B/src/models/adminModel.js", "$B/src/controllers/adminController.js", "$B/src/routes/adminRoutes.js")
Commit-Step "feat(admin): add user and admin helper scripts" @("$B/src/scripts")
Commit-Step "feat(profile): add avatar upload middleware" @("$B/src/middleware/upload.js")
Commit-Step "feat(profile): add profile controller and routes" @("$B/src/controllers/profileController.js", "$B/src/routes/profileRoutes.js")

# ---------- frontend ----------
Commit-Step "build(frontend): set up react, vite and tailwind" @("$F/package.json", "$F/package-lock.json", "$F/vite.config.js", "$F/eslint.config.js", "$F/index.html", "$F/public/favicon.svg", "$F/src/main.jsx", "$F/src/index.css")
Commit-Step "feat(ui): add button, card and alert components" @("$F/src/components/ui/Button.jsx", "$F/src/components/ui/Card.jsx", "$F/src/components/ui/Alert.jsx")
Commit-Step "feat(ui): add input, password and avatar components" @("$F/src/components/ui/Input.jsx", "$F/src/components/ui/PasswordInput.jsx", "$F/src/components/ui/Avatar.jsx")
Commit-Step "feat(layout): add container, navbar, footer and layout" @("$F/src/components/layout")
Commit-Step "feat(api): add api client and auth context" @("$F/src/api", "$F/src/context")
Commit-Step "feat(validation): add form validators" @("$F/src/utils")
Commit-Step "feat(landing): add hero, features and welcome screen picture" @("$F/src/components/landing/Hero.jsx", "$F/src/components/landing/FeatureCard.jsx", "$F/src/components/landing/Features.jsx", "$F/src/components/landing/PhoneMock.jsx")
Commit-Step "feat(landing): add how it works steps and call to action" @("$F/src/components/landing/HowItWorksSteps.jsx", "$F/src/components/landing/CommunityCta.jsx")
Commit-Step "feat(pages): add landing and how it works pages" @("$F/src/pages/Landing.jsx", "$F/src/pages/HowItWorks.jsx")
Commit-Step "feat(auth): add auth card and route guards" @("$F/src/components/auth")
Commit-Step "feat(auth): add login and register pages" @("$F/src/pages/Login.jsx", "$F/src/pages/Register.jsx")
Commit-Step "feat(auth): add forgot password page" @("$F/src/pages/ForgotPassword.jsx")
Commit-Step "feat(terms): add terms and conditions page" @("$F/src/pages/TermsAndConditions.jsx")
Commit-Step "feat(pages): add not found page" @("$F/src/pages/NotFound.jsx")
Commit-Step "feat(dashboard): add freshness badge and pantry section" @("$F/src/components/dashboard/FreshnessBadge.jsx", "$F/src/components/dashboard/PantrySection.jsx")
Commit-Step "feat(dashboard): add add-item form and recipes section" @("$F/src/components/dashboard/AddItemForm.jsx", "$F/src/components/dashboard/RecipesSection.jsx")
Commit-Step "feat(dashboard): add impact and preferences sections" @("$F/src/components/dashboard/ImpactSection.jsx", "$F/src/components/dashboard/PreferencesSection.jsx")
Commit-Step "feat(dashboard): add user dashboard page" @("$F/src/pages/Dashboard.jsx")
Commit-Step "feat(admin): add admin dashboard components" @("$F/src/components/admin")
Commit-Step "feat(admin): add admin dashboard page" @("$F/src/pages/AdminDashboard.jsx")
Commit-Step "feat(profile): add profile page with required picture" @("$F/src/pages/Profile.jsx")
Commit-Step "feat(routing): wire up routes and guards" @("$F/src/App.jsx")
Commit-Step "feat(landing): add fridge shelf illustration" @("$F/public/images")

# ---------- docs ----------
Commit-Step "docs(api): add api test requests" @("api-tests.http", "$B/api-tests.http")
Commit-Step "docs(readme): add project readme" @("README.md", "$B/README.md", "$F/README.md")

# ---------- anything left over ----------
git add -A
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
    git commit -q -m "chore(project): add remaining project files"
    Write-Host "committed: chore(project): add remaining project files" -ForegroundColor Green
}

$count = (git rev-list --count HEAD)
Write-Host ""
Write-Host "Done. The repo now has $count commits." -ForegroundColor Cyan
Write-Host "Check the history with:  git log --oneline"
Write-Host "Then publish it with:    git push"
Write-Host "Check 'git status' first: .env and node_modules must not be listed." -ForegroundColor Yellow

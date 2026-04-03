# Windows PowerShell Setup Script

# Colors for output
$Green = "Green"
$Yellow = "Yellow"
$Red = "Red"

Write-Host "================================" -ForegroundColor $Green
Write-Host "Event Requirement Posting Setup" -ForegroundColor $Green
Write-Host "================================" -ForegroundColor $Green

# Check prerequisites
Write-Host "`nChecking prerequisites..." -ForegroundColor $Yellow

# Check Node.js
if (Get-Command node -ErrorAction SilentlyContinue) {
    $nodeVersion = node --version
    Write-Host "✓ Node.js found: $nodeVersion" -ForegroundColor $Green
} else {
    Write-Host "✗ Node.js not found. Please install from https://nodejs.org/" -ForegroundColor $Red
    exit 1
}

# Check npm
if (Get-Command npm -ErrorAction SilentlyContinue) {
    $npmVersion = npm --version
    Write-Host "✓ npm found: $npmVersion" -ForegroundColor $Green
} else {
    Write-Host "✗ npm not found" -ForegroundColor $Red
    exit 1
}

# Setup Frontend
Write-Host "`n================================" -ForegroundColor $Yellow
Write-Host "Setting up Frontend..." -ForegroundColor $Yellow
Write-Host "================================" -ForegroundColor $Yellow

cd frontend

Write-Host "Installing frontend dependencies..." -ForegroundColor $Yellow
npm install

if (!(Test-Path .env.local)) {
    Write-Host "Creating .env.local..." -ForegroundColor $Yellow
    "NEXT_PUBLIC_API_URL=http://localhost:5000" | Out-File .env.local -Encoding UTF8
    Write-Host "✓ Created .env.local" -ForegroundColor $Green
} else {
    Write-Host "✓ .env.local already exists" -ForegroundColor $Green
}

cd ..

# Setup Backend
Write-Host "`n================================" -ForegroundColor $Yellow
Write-Host "Setting up Backend..." -ForegroundColor $Yellow
Write-Host "================================" -ForegroundColor $Yellow

cd backend

Write-Host "Installing backend dependencies..." -ForegroundColor $Yellow
npm install

if (!(Test-Path .env)) {
    Write-Host "Creating .env..." -ForegroundColor $Yellow
    @"
MONGODB_URI=mongodb://localhost:27017/event_requirements
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
"@ | Out-File .env -Encoding UTF8
    Write-Host "✓ Created .env" -ForegroundColor $Green
} else {
    Write-Host "✓ .env already exists" -ForegroundColor $Green
}

cd ..

# Summary
Write-Host "`n================================" -ForegroundColor $Green
Write-Host "Setup Complete!" -ForegroundColor $Green
Write-Host "================================" -ForegroundColor $Green

Write-Host "`nNext steps:" -ForegroundColor $Yellow
Write-Host "1. Ensure MongoDB is running (local or Atlas)"
Write-Host "2. Start backend in Terminal 1:"
Write-Host "   cd backend && npm run dev"
Write-Host "3. Start frontend in Terminal 2:"
Write-Host "   cd frontend && npm run dev"
Write-Host "4. Open http://localhost:3000 in browser"
Write-Host ""
Write-Host "For more details, see QUICKSTART.md" -ForegroundColor $Green

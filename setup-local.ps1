# Keep Notes - Local Setup Script
# This script sets up and runs the application locally (without Docker)

Write-Host "Keep Notes - Local Setup" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check MySQL connection
Write-Host "Checking MySQL database..." -ForegroundColor Yellow
$mysqlPassword = Read-Host "Enter MySQL root password" -AsSecureString
$BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($mysqlPassword)
$plainPassword = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)

# Create database
Write-Host "Creating database 'keepnotes'..." -ForegroundColor Yellow
mysql -u root -p"$plainPassword" -e "CREATE DATABASE IF NOT EXISTS keepnotes;" 2>$null

if ($LASTEXITCODE -eq 0) {
    Write-Host "[OK] Database created successfully" -ForegroundColor Green
    Write-Host ""
    
    # Update .env file with correct password
    $envContent = Get-Content "backend\.env" -Raw
    $envContent = $envContent -replace 'mysql\+pymysql://root:.*?@localhost', "mysql+pymysql://root:$plainPassword@localhost"
    Set-Content "backend\.env" -Value $envContent
    
} else {
    Write-Host "[ERROR] Failed to connect to MySQL. Please check your password and try again." -ForegroundColor Red
    exit 1
}

# Setup Backend
Write-Host "Setting up Python backend..." -ForegroundColor Yellow
Set-Location backend

if (-not (Test-Path "venv")) {
    Write-Host "Creating virtual environment..." -ForegroundColor Gray
    python -m venv venv
}

Write-Host "Activating virtual environment..." -ForegroundColor Gray
.\venv\Scripts\Activate.ps1

Write-Host "Installing Python dependencies..." -ForegroundColor Gray
pip install -q -r requirements.txt

Write-Host "[OK] Backend setup complete" -ForegroundColor Green
Write-Host ""

# Setup Frontend
Set-Location ..\frontend
Write-Host "Setting up Next.js frontend..." -ForegroundColor Yellow

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing npm dependencies..." -ForegroundColor Gray
    npm install --silent
}

Write-Host "[OK] Frontend setup complete" -ForegroundColor Green
Write-Host ""

Set-Location ..

Write-Host "================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "To start the application, run:" -ForegroundColor Yellow
Write-Host "  .\run-local.ps1" -ForegroundColor Cyan
Write-Host ""

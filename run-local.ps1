# Keep Notes - Local Run Script
# Starts both backend and frontend servers in separate windows

Write-Host "Starting Keep Notes Application" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

# Create .env.local for frontend if it doesn't exist
if (-not (Test-Path "frontend\.env.local")) {
    Write-Host "Creating frontend .env.local..." -ForegroundColor Yellow
    Set-Content "frontend\.env.local" -Value "NEXT_PUBLIC_API_URL=http://localhost:8000"
}

# Get current directory
$currentDir = Get-Location

# Start Backend in new window
Write-Host "Starting FastAPI Backend on http://localhost:8000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$currentDir\backend'; & .\venv\Scripts\python.exe -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"

Start-Sleep -Seconds 3

# Start Frontend in new window
Write-Host "Starting Next.js Frontend on http://localhost:3000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$currentDir\frontend'; npm run dev"

Start-Sleep -Seconds 2

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "[OK] Application Started!" -ForegroundColor Green
Write-Host ""
Write-Host "Access the application at:" -ForegroundColor Yellow
Write-Host "  Frontend: " -NoNewline; Write-Host "http://localhost:3000" -ForegroundColor Cyan
Write-Host "  Backend:  " -NoNewline; Write-Host "http://localhost:8000" -ForegroundColor Cyan
Write-Host "  API Docs: " -NoNewline; Write-Host "http://localhost:8000/docs" -ForegroundColor Cyan
Write-Host ""
Write-Host "Two PowerShell windows have been opened:" -ForegroundColor Yellow
Write-Host "  - Backend server (FastAPI)" -ForegroundColor Gray
Write-Host "  - Frontend server (Next.js)" -ForegroundColor Gray
Write-Host ""
Write-Host "To stop the servers, close the PowerShell windows or press Ctrl+C in each." -ForegroundColor Yellow
Write-Host ""

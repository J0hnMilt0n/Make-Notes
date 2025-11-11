# Start Frontend Server
Write-Host "Starting Next.js Frontend..." -ForegroundColor Cyan

Set-Location frontend

if (-not (Test-Path ".env.local")) {
    Write-Host "Creating .env.local file..." -ForegroundColor Yellow
    Set-Content ".env.local" -Value "NEXT_PUBLIC_API_URL=http://localhost:8000"
}

Write-Host "Starting server on http://localhost:3000" -ForegroundColor Green
Write-Host "" 

npm run dev

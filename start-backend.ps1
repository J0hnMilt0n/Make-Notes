# Start Backend Server
Write-Host "Starting FastAPI Backend..." -ForegroundColor Cyan

Set-Location backend
.\venv\Scripts\Activate.ps1

Write-Host "Starting server on http://localhost:8000" -ForegroundColor Green
Write-Host "API Documentation: http://localhost:8000/docs" -ForegroundColor Yellow
Write-Host "" 

uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

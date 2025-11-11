# Keep Notes - Quick Start Guide

This is a simplified guide to get the application running quickly.

## Prerequisites

- Docker Desktop installed and running

## Quick Start (3 steps)

### 1. Clone and Navigate

```bash
git clone <your-repo-url>
cd CRUD
```

### 2. Start Docker Containers

```bash
docker-compose up --build
```

Wait for all services to start (approximately 2-3 minutes). You'll see messages indicating:

- MySQL is ready
- Backend is running on port 8000
- Frontend is running on port 3000

### 3. Access the Application

Open your browser and go to: **http://localhost:3000**

## First Use

1. Click **"Sign Up"**
2. Create your account (username, email, password)
3. Log in with your credentials
4. Start creating notes!

## Stopping the Application

Press `Ctrl+C` in the terminal, then run:

```bash
docker-compose down
```

## Troubleshooting

**Problem**: Port already in use  
**Solution**: Stop the conflicting service or change ports in `docker-compose.yml`

**Problem**: Database connection error  
**Solution**: Wait longer for MySQL to initialize (first run takes more time)

**Problem**: Frontend can't connect to backend  
**Solution**: Ensure backend is running at http://localhost:8000/health

## What's Running?

- **Frontend**: http://localhost:3000 (Next.js app)
- **Backend API**: http://localhost:8000 (FastAPI)
- **API Docs**: http://localhost:8000/docs (Swagger UI)
- **Database**: localhost:3306 (MySQL)

## Default Credentials for Testing

You'll create your own account on first use. There are no default users.

## Need More Details?

See the main [README.md](README.md) for comprehensive documentation.

---

**Enjoy using Keep Notes! 📝**

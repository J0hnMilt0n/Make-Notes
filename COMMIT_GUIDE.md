# Git Commit Guide

This document provides a guide for maintaining clean commit history. Here are recommended commit messages for this project:

## Initial Commits

```bash
# Initialize repository
git add .gitignore README.md
git commit -m "chore: initialize repository with gitignore and readme"

# Frontend setup
git add frontend/
git commit -m "feat: initialize Next.js frontend with TypeScript and Tailwind CSS"

git add frontend/package.json
git commit -m "feat: add Redux Toolkit, Axios, and Framer Motion dependencies"

# Backend setup
git add backend/requirements.txt backend/Dockerfile backend/app/__init__.py
git commit -m "feat: initialize FastAPI backend structure"

git add backend/app/config.py backend/app/database.py
git commit -m "feat: add database configuration and connection setup"

git add backend/app/models.py backend/app/schemas.py
git commit -m "feat: create User and Note database models and schemas"

# Authentication
git add backend/app/auth.py
git commit -m "feat: implement JWT authentication utilities"

git add backend/app/routers/auth_router.py
git commit -m "feat: add authentication endpoints (login, signup, get user)"

git add frontend/store/ frontend/lib/api.ts
git commit -m "feat: set up Redux store and API client with interceptors"

git add frontend/services/
git commit -m "feat: create authentication and notes API services"

# UI Components
git add frontend/components/Header.tsx
git commit -m "feat: create header component with navigation"

git add frontend/components/Modal.tsx
git commit -m "feat: create modal component with Framer Motion animations"

git add frontend/components/NoteCard.tsx
git commit -m "feat: create note card component with edit/delete actions"

# Pages
git add frontend/app/page.tsx frontend/app/layout.tsx
git commit -m "feat: create home page and root layout with Quicksand font"

git add frontend/app/login/
git commit -m "feat: create login page with authentication flow"

git add frontend/app/signup/
git commit -m "feat: create signup page with form validation"

git add frontend/app/notes/
git commit -m "feat: create notes dashboard with CRUD operations"

# Backend API
git add backend/app/routers/notes_router.py
git commit -m "feat: implement CRUD endpoints for notes"

git add backend/app/main.py
git commit -m "feat: create main FastAPI application with CORS and routers"

# Docker
git add backend/Dockerfile
git commit -m "feat: add Dockerfile for backend service"

git add frontend/Dockerfile frontend/next.config.ts
git commit -m "feat: add Dockerfile for frontend with standalone output"

git add docker-compose.yml
git commit -m "feat: add Docker Compose configuration for all services"

# Environment & Configuration
git add frontend/.env.local backend/.env
git commit -m "chore: add environment configuration files"

# Documentation
git add README.md
git commit -m "docs: add comprehensive README with setup instructions"

git add DESIGN_DECISIONS.md
git commit -m "docs: document design decisions and trade-offs"

git add COMMIT_GUIDE.md
git commit -m "docs: add git commit guide"
```

## Commit Message Convention

We follow the Conventional Commits specification:

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, semicolons, etc.)
- **refactor**: Code refactoring without feature changes
- **perf**: Performance improvements
- **test**: Adding or updating tests
- **chore**: Maintenance tasks, dependency updates

### Examples

```bash
# Feature additions
feat(auth): add JWT token refresh endpoint
feat(notes): implement note search functionality
feat(ui): add dark mode toggle

# Bug fixes
fix(auth): resolve token expiration edge case
fix(notes): correct timestamp formatting in note cards
fix(api): handle empty note content validation

# Documentation
docs(readme): update installation instructions
docs(api): add API endpoint examples
docs: fix typo in setup guide

# Refactoring
refactor(auth): simplify password hashing logic
refactor(components): extract reusable button component
refactor(api): optimize database queries

# Performance
perf(frontend): implement lazy loading for note cards
perf(backend): add database query caching
perf(api): optimize note list endpoint

# Tests
test(auth): add unit tests for login flow
test(notes): add integration tests for CRUD operations
test(api): add endpoint validation tests

# Chores
chore(deps): update dependencies to latest versions
chore(docker): optimize Docker image sizes
chore: update .gitignore with additional patterns
```

## Best Practices

1. **Commit Often**: Make small, focused commits
2. **Write Clear Messages**: Explain what and why, not how
3. **Use Present Tense**: "add feature" not "added feature"
4. **Reference Issues**: Include issue numbers if applicable
5. **Keep Commits Atomic**: One logical change per commit

## Branching Strategy

For larger projects, use feature branches:

```bash
# Create feature branch
git checkout -b feat/rich-text-editor

# Work on feature
git add ...
git commit -m "feat(notes): add rich text editor"

# Merge to main
git checkout main
git merge feat/rich-text-editor
```

## Typical Development Workflow

```bash
# Start new feature
git checkout -b feat/my-feature

# Make changes and commit regularly
git add <files>
git commit -m "feat: implement part 1"
git commit -m "feat: implement part 2"
git commit -m "test: add tests for new feature"

# Update documentation
git commit -m "docs: update README with new feature"

# Merge to main
git checkout main
git merge feat/my-feature

# Tag release
git tag -a v1.0.0 -m "Release version 1.0.0"
```

## Commit Frequency Guideline

As per assignment requirements, commit at least every 2-3 hours of work:

- After completing a major component
- After fixing a significant bug
- After adding new features
- Before taking breaks
- At the end of work sessions

## Example Timeline

**Hour 0-2**: Project Setup

- Initial commit
- Frontend setup
- Backend setup

**Hour 3-5**: Database & Models

- Database configuration
- User model
- Note model
- Schemas

**Hour 6-8**: Authentication

- JWT implementation
- Auth endpoints
- Frontend auth services

**Hour 9-11**: UI Components

- Header component
- Modal component
- Note card component

**Hour 12-14**: Pages

- Login page
- Signup page
- Notes dashboard

**Hour 15-17**: Integration

- Connect frontend to backend
- Test CRUD operations
- Bug fixes

**Hour 18-20**: Docker & Deployment

- Dockerfiles
- Docker Compose
- Testing

**Hour 21-22**: Documentation

- README
- Design decisions
- Final testing

---

Remember: Good commit messages are a gift to your future self and your team!

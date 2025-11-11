# Keep Notes - Full Stack CRUD Application

A beautiful and minimalist note-taking application built with Next.js (frontend) and FastAPI (backend), featuring JWT authentication, MySQL database, and a soft pastel-themed UI.

## 🎨 Features

- **Beautiful UI**: Soft pastel colors with smooth Framer Motion animations
- **Secure Authentication**: JWT-based authentication system
- **CRUD Operations**: Create, Read, Update, and Delete notes
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **State Management**: Redux Toolkit for predictable state management
- **Dockerized**: Complete Docker setup for easy deployment
- **SEO Optimized**: Meta tags for better search engine visibility

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS (hand-crafted components, no UI libraries)
- **Animations**: Framer Motion
- **Font**: Quicksand (Google Fonts)

### Backend
- **Framework**: FastAPI (Python)
- **Database**: MySQL 8.0
- **ORM**: SQLAlchemy
- **Authentication**: JWT (python-jose)
- **Password Hashing**: Passlib with bcrypt
- **Database Driver**: PyMySQL

### DevOps
- **Containerization**: Docker & Docker Compose
- **Version Control**: Git

## 📋 Prerequisites

- Docker Desktop (Windows/Mac) or Docker Engine + Docker Compose (Linux)
- Git

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd CRUD
```

### 2. Environment Configuration

The project includes default environment files for development:

**Backend** (`backend/.env`):
```env
DATABASE_URL=mysql+pymysql://root:password@db:3306/keepnotes
SECRET_KEY=keep-notes-secret-key-change-this-in-production-must-be-at-least-32-characters-long
```

**Frontend** (`frontend/.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

> ⚠️ **Security Note**: Change the `SECRET_KEY` in production! It must be at least 32 characters long.

### 3. Run with Docker

Build and start all services:

```bash
docker-compose up --build
```

This will start:
- **MySQL Database** on port 3306
- **FastAPI Backend** on port 8000
- **Next.js Frontend** on port 3000

Wait for all services to start (the backend will automatically create database tables).

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## 📱 Usage

### First Time Setup

1. Navigate to http://localhost:3000
2. Click "Sign Up" and create an account
3. Log in with your credentials
4. Start creating notes!

### Creating Notes

1. Click the floating **+** button (bottom-right corner)
2. Enter a title and content
3. Click "Add"

### Editing Notes

1. Click "Edit" on any note card
2. Modify the title or content
3. Click "Save"

### Deleting Notes

- Click "Delete" on a note card, or
- Click "Delete" in the edit modal

## 🏗️ Project Structure

```
CRUD/
├── frontend/                 # Next.js application
│   ├── app/                 # App router pages
│   │   ├── login/          # Login page
│   │   ├── signup/         # Signup page
│   │   ├── notes/          # Notes dashboard
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Home page
│   │   └── providers.tsx   # Redux provider
│   ├── components/          # Reusable components
│   │   ├── Header.tsx
│   │   ├── Modal.tsx
│   │   └── NoteCard.tsx
│   ├── store/              # Redux store
│   │   ├── slices/
│   │   │   ├── authSlice.ts
│   │   │   └── notesSlice.ts
│   │   └── store.ts
│   ├── services/           # API services
│   │   ├── authService.ts
│   │   └── notesService.ts
│   ├── lib/                # Utilities
│   │   └── api.ts         # Axios instance
│   ├── Dockerfile
│   └── package.json
│
├── backend/                # FastAPI application
│   ├── app/
│   │   ├── routers/       # API routes
│   │   │   ├── auth_router.py
│   │   │   └── notes_router.py
│   │   ├── models.py      # SQLAlchemy models
│   │   ├── schemas.py     # Pydantic schemas
│   │   ├── database.py    # Database configuration
│   │   ├── auth.py        # Authentication utilities
│   │   ├── config.py      # App configuration
│   │   └── main.py        # FastAPI app
│   ├── Dockerfile
│   └── requirements.txt
│
├── docker-compose.yml      # Docker orchestration
├── .gitignore
└── README.md
```

## 🗄️ Database Schema

### Users Table
```sql
users (
  user_id VARCHAR(36) PRIMARY KEY,
  user_name VARCHAR(255) NOT NULL,
  user_email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  last_update DATETIME,
  created_on DATETIME
)
```

### Notes Table
```sql
notes (
  note_id VARCHAR(36) PRIMARY KEY,
  note_title VARCHAR(255) NOT NULL,
  note_content VARCHAR(5000) NOT NULL,
  last_update DATETIME,
  created_on DATETIME,
  user_id VARCHAR(36) FOREIGN KEY REFERENCES users(user_id)
)
```

## 🎯 API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user (returns JWT token)
- `GET /auth/me` - Get current user info

### Notes
- `GET /notes` - Get all notes for current user
- `POST /notes` - Create a new note
- `GET /notes/{note_id}` - Get specific note
- `PUT /notes/{note_id}` - Update note
- `DELETE /notes/{note_id}` - Delete note

All notes endpoints require JWT authentication.

## 🎨 Design Decisions

### 1. **Next.js App Router**
   - Chosen for its modern approach to React development
   - Server-side rendering capabilities for better SEO
   - Built-in routing and layouts

### 2. **Redux Toolkit**
   - Simplifies Redux setup with less boilerplate
   - Built-in best practices
   - Excellent TypeScript support

### 3. **FastAPI**
   - High performance (async support)
   - Automatic API documentation (OpenAPI/Swagger)
   - Excellent type checking with Pydantic
   - Built-in validation

### 4. **MySQL Database**
   - Reliable and widely-supported relational database
   - ACID compliance for data integrity
   - Excellent for structured data like users and notes

### 5. **JWT Authentication**
   - Stateless authentication
   - Scalable (no server-side session storage)
   - Secure with proper secret key management

### 6. **Docker Compose**
   - Consistent development environment
   - Easy multi-service orchestration
   - Simplified deployment process

### 7. **Hand-Crafted UI Components**
   - Full control over styling and behavior
   - No unnecessary dependencies
   - Tailwind CSS for utility-first styling
   - Custom animations with Framer Motion

## 🔒 Security Considerations

1. **Password Hashing**: Uses bcrypt for secure password storage
2. **JWT Tokens**: Signed with HS256 algorithm
3. **CORS**: Configured to allow only frontend origin
4. **Environment Variables**: Sensitive data stored in .env files
5. **Input Validation**: Pydantic schemas validate all API inputs
6. **SQL Injection Protection**: SQLAlchemy ORM prevents SQL injection

## 🧪 Development Commands

### Frontend (without Docker)
```bash
cd frontend
npm install
npm run dev        # Development server
npm run build      # Production build
npm run start      # Start production server
```

### Backend (without Docker)
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Docker Commands
```bash
# Build and start all services
docker-compose up --build

# Start services in detached mode
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild specific service
docker-compose build backend
docker-compose up backend
```

## 🐛 Troubleshooting

### Database Connection Issues
- Ensure MySQL container is healthy: `docker-compose ps`
- Check database logs: `docker-compose logs db`
- Verify DATABASE_URL in backend/.env

### Frontend Can't Connect to Backend
- Verify NEXT_PUBLIC_API_URL in frontend/.env.local
- Check backend is running: http://localhost:8000/health
- Clear browser cache and cookies

### Port Already in Use
- Change ports in docker-compose.yml
- Stop conflicting services
- On Windows: `netstat -ano | findstr :3000`

## 📝 Code Quality & Optimization

### Frontend Optimizations
- **Code Splitting**: Next.js automatic code splitting
- **Lazy Loading**: Components loaded on demand
- **Image Optimization**: Next.js Image component
- **Caching**: Redux state prevents unnecessary API calls
- **Memoization**: React hooks (useMemo, useCallback) where needed

### Backend Optimizations
- **Database Indexing**: Indexes on email and foreign keys
- **Connection Pooling**: SQLAlchemy connection pool
- **Async Support**: FastAPI async endpoints
- **Query Optimization**: Efficient database queries

## 📊 Performance Testing

Performance testing can be done using:
- **Frontend**: Lighthouse, Web Vitals
- **Backend**: Apache Bench, Locust, or wrk

Example backend performance test:
```bash
# Install Apache Bench
# Test login endpoint
ab -n 1000 -c 10 -p login.json -T application/json http://localhost:8000/auth/login
```

## 🤝 Contributing

This is an educational project. Feel free to fork and modify for your own learning purposes.

## 📄 License

This project is created for educational purposes as part of a full-stack development assignment.

## 👨‍💻 Author

Created as a demonstration of modern full-stack development practices.

## 🙏 Acknowledgments

- **Next.js Team** - For the excellent React framework
- **FastAPI Team** - For the modern Python web framework
- **Vercel** - For Quicksand font
- **Tailwind CSS Team** - For the utility-first CSS framework

## 📞 Support

For issues or questions, please check:
1. This README
2. API documentation at http://localhost:8000/docs
3. Docker logs: `docker-compose logs`

---

**Note**: This application is designed to run in a local Docker environment. For production deployment, additional security measures and optimizations would be required (HTTPS, environment-specific secrets, database backups, monitoring, etc.).

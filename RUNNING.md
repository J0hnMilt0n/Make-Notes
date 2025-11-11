# 🚀 Keep Notes - Quick Start Guide (Local Development)

## ✅ Current Status

Both servers are running!

### Access URLs:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

---

## 📝 Important Notes

### Database Configuration

The backend is configured to connect to MySQL at:

- **Host**: localhost
- **Port**: 3306
- **Database**: keepnotes
- **User**: root
- **Password**: Check `backend\.env` file

**⚠️ Make sure:**

1. MySQL is running
2. The database `keepnotes` exists (create with: `CREATE DATABASE IF NOT EXISTS keepnotes;`)
3. The password in `backend\.env` matches your MySQL root password

---

## 🎯 How to Use the App

### 1. Create an Account

- Navigate to http://localhost:3000
- Click "Sign Up" or go to http://localhost:3000/signup
- Fill in:
  - Username
  - Email
  - Password
  - Confirm Password
- Click "Register"

### 2. Login

- After registration, you'll be redirected to login
- Enter your email and password
- Click "Login"

### 3. Create Notes

- Once logged in, you'll see the notes dashboard
- Click the **+** button (floating button at bottom-right)
- Enter:
  - Title
  - Content
- Click "Add"

### 4. Edit Notes

- Click "Edit" on any note card
- Modify title or content
- Click "Save"

### 5. Delete Notes

- Click "Delete" on any note card
- Or click "Delete" in the edit modal

---

## 🔧 Managing Servers

### View Server Logs

**Backend Terminal**:

- Check Terminal ID: `d5fb7a64-244d-49dd-8122-84a106ed1465`
- Look for any database connection errors

**Frontend Terminal**:

- Check Terminal ID: `772dc037-61ca-4407-ac26-43e66814ca0b`
- Look for any compilation errors

### Stop Servers

Press `Ctrl + C` in each terminal window

### Restart Servers

**Backend**:

```powershell
cd D:\CRUD\backend
.\venv\Scripts\python.exe -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

**Frontend**:

```powershell
cd D:\CRUD\frontend
npm run dev
```

---

## 🐛 Troubleshooting

### Database Connection Error

If you see `Can't connect to MySQL server`:

1. Check MySQL is running:

   ```powershell
   mysql -u root -p -e "SELECT 1;"
   ```

2. Create database if missing:

   ```powershell
   mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS keepnotes;"
   ```

3. Update password in `backend\.env`:

   ```env
   DATABASE_URL=mysql+pymysql://root:YOUR_PASSWORD@localhost:3306/keepnotes
   ```

4. Restart backend server

### Frontend Can't Connect to Backend

- Verify backend is running at http://localhost:8000
- Check `frontend\.env.local` contains:
  ```env
  NEXT_PUBLIC_API_URL=http://localhost:8000
  ```
- Restart frontend server

### Port Already in Use

If port 3000 or 8000 is in use:

**Find process**:

```powershell
netstat -ano | findstr :3000
netstat -ano | findstr :8000
```

**Kill process**:

```powershell
taskkill /PID <PID> /F
```

---

## 📊 Testing the API

### Using Swagger UI

1. Go to http://localhost:8000/docs
2. Try the endpoints:
   - **POST /auth/signup** - Create account
   - **POST /auth/login** - Get JWT token
   - **GET /notes** - List notes (requires auth)
   - **POST /notes** - Create note (requires auth)

### Using curl

**Register**:

```powershell
curl -X POST "http://localhost:8000/auth/signup" `
  -H "Content-Type: application/json" `
  -d '{\"user_name\":\"John Doe\",\"user_email\":\"john@example.com\",\"password\":\"password123\"}'
```

**Login**:

```powershell
curl -X POST "http://localhost:8000/auth/login" `
  -H "Content-Type: application/json" `
  -d '{\"username\":\"john@example.com\",\"password\":\"password123\"}'
```

---

## 🎨 UI Features

The app has a beautiful pastel design:

- **Soft beige background** (#F9F4E6)
- **Teal header** (#A9D6D2)
- **Smooth animations** with Framer Motion
- **Responsive modals** for login, signup, and notes
- **Draggable note cards** with timestamps

---

## 💾 Database Schema

### Users Table

```sql
CREATE TABLE users (
  user_id VARCHAR(36) PRIMARY KEY,
  user_name VARCHAR(255) NOT NULL,
  user_email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  last_update DATETIME,
  created_on DATETIME
);
```

### Notes Table

```sql
CREATE TABLE notes (
  note_id VARCHAR(36) PRIMARY KEY,
  note_title VARCHAR(255) NOT NULL,
  note_content VARCHAR(5000) NOT NULL,
  last_update DATETIME,
  created_on DATETIME,
  user_id VARCHAR(36),
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);
```

Tables are created automatically when the backend starts!

---

## 🔒 Security Features

- ✅ **Password Hashing**: bcrypt with salt
- ✅ **JWT Authentication**: Secure token-based auth
- ✅ **CORS Protection**: Only frontend origin allowed
- ✅ **Input Validation**: Pydantic schemas
- ✅ **SQL Injection Protection**: SQLAlchemy ORM

---

## 📚 Additional Resources

- **Full README**: See `README.md` for complete documentation
- **API Documentation**: `API_DOCUMENTATION.md`
- **Design Decisions**: `DESIGN_DECISIONS.md`
- **Commit Guide**: `COMMIT_GUIDE.md`

---

## ✨ Enjoy Your Note-Taking App!

Your Keep Notes app is now running. Start by creating an account and adding your first note! 📝

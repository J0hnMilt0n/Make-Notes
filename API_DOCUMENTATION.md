# API Documentation

Complete API reference for the Keep Notes application.

## Base URL

```
http://localhost:8000
```

## Authentication

All note endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

---

## Endpoints

### 1. Health Check

#### GET `/`

Root endpoint - API information

**Response**

```json
{
  "message": "Keep Notes API",
  "version": "1.0.0"
}
```

#### GET `/health`

Health check endpoint

**Response**

```json
{
  "status": "healthy"
}
```

---

### 2. Authentication

#### POST `/auth/signup`

Register a new user

**Request Body**

```json
{
  "user_name": "John Doe",
  "user_email": "john@example.com",
  "password": "securepassword123"
}
```

**Response** (201 Created)

```json
{
  "user_id": "123e4567-e89b-12d3-a456-426614174000",
  "user_name": "John Doe",
  "user_email": "john@example.com",
  "created_on": "2025-11-11T10:30:00",
  "last_update": "2025-11-11T10:30:00"
}
```

**Error Responses**

- `400 Bad Request`: Email already registered
- `422 Unprocessable Entity`: Invalid input data

---

#### POST `/auth/login`

Authenticate user and receive JWT token

**Request Body** (form-data)

```
username: john@example.com
password: securepassword123
```

**Response** (200 OK)

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "user_id": "123e4567-e89b-12d3-a456-426614174000",
    "user_name": "John Doe",
    "user_email": "john@example.com",
    "created_on": "2025-11-11T10:30:00",
    "last_update": "2025-11-11T10:30:00"
  }
}
```

**Error Responses**

- `401 Unauthorized`: Incorrect email or password
- `422 Unprocessable Entity`: Invalid input data

---

#### GET `/auth/me`

Get current authenticated user information

**Headers**

```
Authorization: Bearer <token>
```

**Response** (200 OK)

```json
{
  "user_id": "123e4567-e89b-12d3-a456-426614174000",
  "user_name": "John Doe",
  "user_email": "john@example.com",
  "created_on": "2025-11-11T10:30:00",
  "last_update": "2025-11-11T10:30:00"
}
```

**Error Responses**

- `401 Unauthorized`: Invalid or missing token

---

### 3. Notes

#### GET `/notes`

Get all notes for the authenticated user

**Headers**

```
Authorization: Bearer <token>
```

**Response** (200 OK)

```json
[
  {
    "note_id": "456e7890-e89b-12d3-a456-426614174001",
    "note_title": "My First Note",
    "note_content": "This is the content of my first note.",
    "created_on": "2025-11-11T11:00:00",
    "last_update": "2025-11-11T11:00:00"
  },
  {
    "note_id": "456e7890-e89b-12d3-a456-426614174002",
    "note_title": "Shopping List",
    "note_content": "- Milk\n- Bread\n- Eggs",
    "created_on": "2025-11-11T12:00:00",
    "last_update": "2025-11-11T12:00:00"
  }
]
```

**Notes**:

- Notes are ordered by `last_update` descending (most recent first)
- Empty array if user has no notes

**Error Responses**

- `401 Unauthorized`: Invalid or missing token

---

#### POST `/notes`

Create a new note

**Headers**

```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body**

```json
{
  "note_title": "My New Note",
  "note_content": "This is the content of my new note."
}
```

**Response** (201 Created)

```json
{
  "note_id": "789e0123-e89b-12d3-a456-426614174003",
  "note_title": "My New Note",
  "note_content": "This is the content of my new note.",
  "created_on": "2025-11-11T13:00:00",
  "last_update": "2025-11-11T13:00:00"
}
```

**Error Responses**

- `401 Unauthorized`: Invalid or missing token
- `422 Unprocessable Entity`: Invalid input data (missing title or content)

---

#### GET `/notes/{note_id}`

Get a specific note by ID

**Headers**

```
Authorization: Bearer <token>
```

**URL Parameters**

- `note_id`: UUID of the note

**Response** (200 OK)

```json
{
  "note_id": "789e0123-e89b-12d3-a456-426614174003",
  "note_title": "My New Note",
  "note_content": "This is the content of my new note.",
  "created_on": "2025-11-11T13:00:00",
  "last_update": "2025-11-11T13:00:00"
}
```

**Error Responses**

- `401 Unauthorized`: Invalid or missing token
- `404 Not Found`: Note not found or doesn't belong to user

---

#### PUT `/notes/{note_id}`

Update an existing note

**Headers**

```
Authorization: Bearer <token>
Content-Type: application/json
```

**URL Parameters**

- `note_id`: UUID of the note

**Request Body**

```json
{
  "note_title": "Updated Title",
  "note_content": "Updated content of the note."
}
```

**Notes**:

- Both fields are optional
- Only provided fields will be updated
- `last_update` is automatically updated

**Response** (200 OK)

```json
{
  "note_id": "789e0123-e89b-12d3-a456-426614174003",
  "note_title": "Updated Title",
  "note_content": "Updated content of the note.",
  "created_on": "2025-11-11T13:00:00",
  "last_update": "2025-11-11T14:00:00"
}
```

**Error Responses**

- `401 Unauthorized`: Invalid or missing token
- `404 Not Found`: Note not found or doesn't belong to user
- `422 Unprocessable Entity`: Invalid input data

---

#### DELETE `/notes/{note_id}`

Delete a note

**Headers**

```
Authorization: Bearer <token>
```

**URL Parameters**

- `note_id`: UUID of the note

**Response** (204 No Content)

```
(empty response body)
```

**Error Responses**

- `401 Unauthorized`: Invalid or missing token
- `404 Not Found`: Note not found or doesn't belong to user

---

## Error Response Format

All error responses follow this format:

```json
{
  "detail": "Error message description"
}
```

### Common Error Codes

- `400 Bad Request`: Invalid request data
- `401 Unauthorized`: Missing or invalid authentication
- `404 Not Found`: Resource not found
- `422 Unprocessable Entity`: Validation error
- `500 Internal Server Error`: Server error

---

## Interactive Documentation

FastAPI provides interactive API documentation:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

These interfaces allow you to:

- Explore all endpoints
- Try out API calls
- See request/response schemas
- Test authentication

---

## Example Usage

### Using cURL

#### Register User

```bash
curl -X POST http://localhost:8000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "user_name": "John Doe",
    "user_email": "john@example.com",
    "password": "securepass123"
  }'
```

#### Login

```bash
curl -X POST http://localhost:8000/auth/login \
  -F "username=john@example.com" \
  -F "password=securepass123"
```

#### Create Note (with token)

```bash
curl -X POST http://localhost:8000/notes \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "note_title": "My Note",
    "note_content": "Note content here"
  }'
```

#### Get All Notes

```bash
curl -X GET http://localhost:8000/notes \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using JavaScript (Axios)

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

// Login
const loginResponse = await api.post(
  "/auth/login",
  new URLSearchParams({
    username: "john@example.com",
    password: "securepass123",
  })
);

const token = loginResponse.data.access_token;

// Set token for future requests
api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

// Create note
const note = await api.post("/notes", {
  note_title: "My Note",
  note_content: "Note content",
});

// Get all notes
const notes = await api.get("/notes");
```

### Using Python

```python
import requests

BASE_URL = "http://localhost:8000"

# Register
response = requests.post(f"{BASE_URL}/auth/signup", json={
    "user_name": "John Doe",
    "user_email": "john@example.com",
    "password": "securepass123"
})

# Login
response = requests.post(f"{BASE_URL}/auth/login", data={
    "username": "john@example.com",
    "password": "securepass123"
})
token = response.json()["access_token"]

# Create note
headers = {"Authorization": f"Bearer {token}"}
response = requests.post(f"{BASE_URL}/notes",
    headers=headers,
    json={
        "note_title": "My Note",
        "note_content": "Note content"
    }
)

# Get all notes
response = requests.get(f"{BASE_URL}/notes", headers=headers)
notes = response.json()
```

---

## Rate Limiting

Currently, there is no rate limiting implemented. For production, consider adding:

- Rate limiting middleware
- Request throttling
- IP-based restrictions

---

## Security Considerations

1. **HTTPS**: Use HTTPS in production
2. **Token Expiration**: Tokens expire after 7 days
3. **Password Requirements**: Implement strong password requirements
4. **CORS**: Configure CORS for production domains
5. **Input Validation**: All inputs are validated via Pydantic schemas

---

## Changelog

### v1.0.0 (Initial Release)

- User registration and authentication
- CRUD operations for notes
- JWT-based security
- Interactive API documentation

# Design Decisions & Trade-offs

## Architecture Decisions

### 1. Monorepo Structure

**Decision**: Single repository with frontend and backend as separate directories.

**Rationale**:

- Simplified development and deployment
- Easier to maintain Docker Compose setup
- Version control in sync for both parts
- Better for small to medium projects

**Trade-off**: For very large projects, separate repositories might be better for team independence.

---

### 2. Next.js App Router vs Pages Router

**Decision**: Used App Router (Next.js 13+)

**Rationale**:

- Modern React features (Server Components)
- Better data fetching patterns
- Improved routing and layouts
- Future-proof approach

**Trade-off**: Slightly steeper learning curve, but better long-term benefits.

---

### 3. Redux Toolkit vs Zustand/Recoil

**Decision**: Redux Toolkit

**Rationale**:

- Industry standard with extensive ecosystem
- Excellent TypeScript support
- Powerful DevTools for debugging
- Great for complex state management
- Well-documented and mature

**Trade-off**: More boilerplate than Zustand, but better for larger applications.

---

### 4. FastAPI vs Django/Flask

**Decision**: FastAPI

**Rationale**:

- **Performance**: Async/await support, one of the fastest Python frameworks
- **Type Safety**: Pydantic models provide runtime validation
- **Auto Documentation**: OpenAPI/Swagger UI out of the box
- **Modern**: Built on modern Python standards (type hints, async)
- **Easy Testing**: Built-in test client

**Trade-off**: Smaller ecosystem than Django, but perfect for API-focused applications.

---

### 5. MySQL vs MongoDB

**Decision**: MySQL (Relational Database)

**Rationale**:

- **Data Structure**: Notes and users have clear relationships
- **ACID Compliance**: Ensures data integrity
- **Transactions**: Important for user-note relationships
- **Mature Ecosystem**: Well-tested, widely supported
- **Query Complexity**: Relational queries are straightforward with SQL

**Trade-off**: MongoDB might be faster for simple document retrieval, but MySQL is better for this use case due to:

- User-note relationships (foreign keys)
- Need for data integrity
- Simple, structured schema
- Better for future feature additions (tags, categories, sharing)

---

### 6. JWT vs Session-Based Authentication

**Decision**: JWT (JSON Web Tokens)

**Rationale**:

- **Stateless**: No server-side session storage needed
- **Scalability**: Easy to scale horizontally
- **Mobile-Friendly**: Works well with mobile apps
- **Microservices**: Can be shared across services
- **Performance**: No database lookup on each request

**Trade-off**: Cannot invalidate tokens easily (solved by short expiration times).

---

### 7. Hand-Crafted UI vs Component Library

**Decision**: Hand-crafted components with Tailwind CSS

**Rationale**:

- **Assignment Requirement**: No pre-made UI libraries allowed
- **Customization**: Complete control over design
- **Learning**: Better understanding of component architecture
- **Bundle Size**: Only include what you need
- **Design Consistency**: Matches exact UI specifications

**Trade-off**: More initial development time, but results in cleaner, more maintainable code.

---

### 8. Framer Motion for Animations

**Decision**: Framer Motion (optional extra points)

**Rationale**:

- **Declarative**: Easy to understand and maintain
- **Performance**: Hardware-accelerated animations
- **Rich Features**: Gestures, layout animations, variants
- **React Integration**: Built specifically for React
- **Small Learning Curve**: Intuitive API

**Trade-off**: Adds to bundle size, but improves user experience significantly.

---

## Security Decisions

### 1. Password Hashing

**Implementation**: Bcrypt via Passlib

**Rationale**:

- Industry standard for password hashing
- Adaptive hashing (can increase rounds over time)
- Built-in salt generation
- Resistant to rainbow table attacks

### 2. Token Storage

**Implementation**: localStorage for JWT

**Rationale**:

- Persists across browser sessions
- Easy to access in client-side code
- Works with SSR (checked for window object)

**Trade-off**: Vulnerable to XSS attacks, mitigated by:

- Content Security Policy
- Input sanitization
- Short token expiration
- HTTPS only in production

### 3. CORS Configuration

**Implementation**: Whitelist specific origins

**Rationale**:

- Prevents unauthorized API access
- Configurable for different environments
- Allows credentials (cookies, auth headers)

---

## Performance Optimizations

### Frontend

1. **Next.js Standalone Output**: Reduces Docker image size
2. **Code Splitting**: Automatic by Next.js
3. **Font Optimization**: Google Fonts via next/font
4. **State Management**: Redux prevents unnecessary re-renders
5. **API Client**: Axios with interceptors for token management

### Backend

1. **Database Connection Pooling**: SQLAlchemy manages connections efficiently
2. **Async Endpoints**: FastAPI's async support
3. **Indexed Columns**: Email and user_id indexed for faster queries
4. **Response Models**: Pydantic serialization is fast
5. **Dependency Injection**: FastAPI's DI system caches database sessions

---

## Development Experience

### 1. TypeScript

**Decision**: TypeScript for frontend

**Rationale**:

- Catch errors at compile time
- Better IDE support (autocomplete, refactoring)
- Self-documenting code
- Easier to maintain
- Industry best practice

### 2. Docker Development

**Decision**: Docker Compose for local development

**Rationale**:

- Consistent environment across team members
- No "works on my machine" issues
- Easy to onboard new developers
- Matches production environment
- Includes all dependencies (database, etc.)

---

## Testing Approach

### Recommended Testing Strategy

**Frontend**:

- Unit Tests: Jest + React Testing Library
- Integration Tests: Test API interactions
- E2E Tests: Playwright or Cypress

**Backend**:

- Unit Tests: pytest
- Integration Tests: TestClient from FastAPI
- API Tests: Test all endpoints

**Performance Tests**:

- Frontend: Lighthouse, Web Vitals
- Backend: Apache Bench, Locust

---

## Future Improvements

1. **Rich Text Editor**: Implement Tiptap or Slate.js for formatted notes
2. **Note Categories**: Add tags/categories for organization
3. **Search Functionality**: Full-text search across notes
4. **Sharing**: Allow users to share notes with others
5. **Export**: Export notes as PDF or Markdown
6. **Attachments**: Support file uploads
7. **Dark Mode**: Theme toggle
8. **Mobile App**: React Native or Flutter app
9. **Real-time Sync**: WebSocket for multi-device sync
10. **Backup**: Automated database backups

---

## References & Resources

### Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)

### Learning Resources

- [SQLAlchemy ORM Tutorial](https://docs.sqlalchemy.org/en/14/orm/tutorial.html)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

### Design Inspiration

- Original UI specification (Keep Notes design reference)
- Pastel color palette from requirement document

---

This document provides insight into the technical decisions made during development. Each choice was made considering performance, security, maintainability, and alignment with project requirements.

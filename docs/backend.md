# MetricMind — Backend

## 1. Overview

The MetricMind backend is implemented using **FastAPI**.

It provides:

- Authentication
- User management
- Analytics APIs
- AI-agent integration
- Database access
- API routing

The backend normally runs on:

```text
http://localhost:8000
```

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| FastAPI | REST API framework |
| Python | Backend language |
| SQLAlchemy | Database ORM |
| PostgreSQL | Application database |
| Pydantic | Request/response validation |
| JWT | Authentication |
| bcrypt/passlib-compatible hashing | Password hashing |
| HTTPX | Service-to-service HTTP communication |

## 3. Backend Structure

Typical structure:

```text
backend/
├── main.py
├── database.py
├── config.py
├── requirements.txt
├── .gitignore
├── models/
│   ├── query.py
│   └── user.py
├── routes/
│   ├── ai.py
│   ├── auth.py
│   ├── analytics.py
│   ├── health.py
│   ├── integration.py
│   ├── query.py
│   ├── summary.py
│   └── users.py
├── services/
│   ├── ai_service.py
│   ├── data_service.py
│   ├── integration_service.py
│   └── logging_service.py
├── schemas/
│   └── user.py
├── utils/
│   ├── auth.py
│   └── error_handler.py
└── tests/
    └── test_api.py
```

## 4. Authentication

MetricMind uses JWT-based authentication.

The authentication flow is:

```text
User
 ↓
Login Form
 ↓
POST /auth/login
 ↓
FastAPI
 ↓
Verify email + password
 ↓
Create JWT
 ↓
Frontend stores access token
```

The login endpoint uses FastAPI's `OAuth2PasswordRequestForm`.

The frontend sends the user's email through the OAuth2 `username` field.

## 5. Registration

Endpoint:

```text
POST /auth/register
```

The backend validates:

- Username uniqueness
- Email uniqueness
- Password length
- User role

The password is hashed before it is stored.

Plain-text passwords are never stored in PostgreSQL.

## 6. Forgot Password

Endpoint:

```text
POST /auth/forgot-password
```

The backend:

1. Finds the user by email.
2. Generates a secure random reset token.
3. Stores the token in PostgreSQL.
4. Sets a 15-minute expiration time.
5. Returns the token during local development.

Database fields:

```text
reset_token
reset_token_expires
```

For production, the reset token should be delivered through email instead of being returned directly by the API.

## 7. Reset Password

Endpoint:

```text
POST /auth/reset-password
```

The backend:

1. Validates the new password.
2. Finds the user using the reset token.
3. Checks token expiration.
4. Hashes the new password.
5. Updates `hashed_password`.
6. Removes the reset token.
7. Saves the changes.

After a successful reset:

```text
reset_token = NULL
reset_token_expires = NULL
```

## 8. User Profile

The backend provides a user profile endpoint:

```text
GET /users/me
```

The endpoint uses the authenticated user from the JWT.

## 9. Analytics

The backend provides analytics routes for application-level analytics functionality.

Examples include:

```text
/sales
/profit
/orders
```

The backend can also communicate with the AI agent for natural-language analytics requests.

## 10. AI Agent Integration

The backend sends analytics questions to the AI agent.

General flow:

```text
Frontend
   ↓
Backend
   ↓
AI Agent :8001
   ↓
Semantic Layer :4000
   ↓
PostgreSQL
```

The backend handles communication between the frontend and AI service.

## 11. Environment Variables

Sensitive configuration should be stored in `.env`.

Typical values include:

```env
DATABASE_URL=postgresql://postgres:<password>@localhost:5432/metricmind
AI_AGENT_URL=http://localhost:8001
```

Never commit real secrets to GitHub.

## 12. Running the Backend

Install dependencies:

```bash
pip install -r requirements.txt
```

Run:

```bash
uvicorn main:app --reload --port 8000
```

Swagger documentation:

```text
http://localhost:8000/docs
```

## 13. Testing

Run the test suite with:

```bash
pytest
```

Swagger can also be used for manual API testing.

## 14. Summary

The FastAPI backend acts as the main application API and integration layer for MetricMind. It connects authentication, database operations, analytics services, and the AI agent.

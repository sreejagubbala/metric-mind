# MetricMind — Frontend

## 1. Overview

The MetricMind frontend is built using **Next.js and React**.

It provides the user interface for:

- Authentication
- Dashboard
- Chat
- Analytics
- Reports
- History
- Settings
- Password reset

The frontend normally runs on:

```text
http://localhost:3000
```

If port 3000 is occupied, Next.js may run on another port such as 3001.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend framework |
| React | UI components |
| TypeScript | Type-safe frontend development |
| Recharts | Analytics visualization |
| CSS/inline styling | UI styling |
| Fetch API | Backend communication |

## 3. Frontend Structure

Typical structure:

```text
frontend/
│
├── app/
│   ├── register/
│   │   └── page.tsx
│   ├── reports/
│   │   └── page.tsx
│   ├── reset-password/
│   │   └── page.tsx
│   ├── settings/
│   │   └── page.tsx
│   ├── chat/
│   │   └── page.tsx
│   ├── analytics/
│   │   └── page.tsx
│   ├── dashboard/
│   │   └── page.tsx
│   ├── history/
│   │   └── page.tsx
│   ├── forgot-password/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── ChartRenderer.tsx
│   ├── ChatHistory.tsx
│   ├── ChatInput.tsx
│   ├── DashboardLayout.tsx
│   ├── LoginForm.tsx
│   ├── Logo.tsx
│   ├── NotificationSettings.tsx
│   ├── ThemeSettings.tsx
│   └── UserProfile.tsx
│├── services/
│   └── ...
│├── public/
│   └── ...
│├── package.json
├── package-lock.json
├── next.config.ts
├── next-env.d.ts
└── tsconfig.json
```

The exact component list can vary depending on the current implementation.

## 4. Login

The login form collects:

```text
Email
Password
```

The frontend sends an OAuth2 form request to:

```text
POST /auth/login
```

The backend returns a JWT access token.

The frontend stores the token locally for authenticated application usage.

## 5. Registration

The registration page collects user information and sends it to:

```text
POST /auth/register
```

After successful registration, the user can log in using the registered email and password.

## 6. Forgot Password

The login page contains:

```text
Forgot password?
```

Clicking it navigates to:

```text
/forgot-password
```

The user enters their email.

The frontend sends:

```text
POST /auth/forgot-password
```

For local development, the backend returns a reset token and the frontend navigates to:

```text
/reset-password?token=<token>
```

## 7. Reset Password

The reset page allows the user to enter:

```text
New Password
Confirm Password
```

The frontend sends:

```text
POST /auth/reset-password
```

After a successful reset, the user is redirected to:

```text
/login
```

## 8. Dashboard

The dashboard provides a central overview of the analytics application.

It can display business metrics and links to major MetricMind modules.

## 9. Chat

The chat page is the main natural-language analytics interface.

Example:

```text
User:
show me sales by regions

MetricMind AI:
Returns regional sales analytics and visualization.
```

Another example:

```text
User:
give total profit

MetricMind AI:
Total Profit: ...
```

The frontend sends the question through the backend to the AI agent.

## 10. Analytics

The analytics page displays business analytics using charts.

The project uses Recharts for visualization.

Typical visualization types include:

- Bar charts
- Line charts
- Pie charts
- Metric cards

## 11. Reports

The reports section provides a place for users to review analytical information and generated business insights.

## 12. History

The history page is used to present previous analytics/chat activity where supported by the application.

## 13. Settings

The settings area provides user/application settings and profile-related functionality.

## 14. Authentication Storage

The frontend stores the JWT access token locally after successful login.

Example:

```text
localStorage
└── access_token
```

User profile information can also be stored for frontend display.

Do not store sensitive secrets or passwords in localStorage.

## 15. Backend Communication

The frontend communicates with the FastAPI backend.

Typical local configuration:

```text
Frontend :3000
    ↓
Backend :8000
    ↓
AI Agent :8001
    ↓
Cube :4000
```

## 16. Running the Frontend

From the frontend directory:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Production build:

```bash
npm run build
```

Start production server:

```bash
npm start
```

## 17. User Experience

The frontend provides a complete analytics workflow:

```text
Login
 ↓
Dashboard
 ↓
Chat / Analytics / Reports
 ↓
Ask business questions
 ↓
AI Agent
 ↓
Semantic Layer
 ↓
Analytics result
 ↓
Chart / Metric / Response
```

## 18. Summary

The Next.js frontend is the presentation layer of MetricMind. It provides authentication, natural-language analytics, dashboards, visualizations, reports, and user-facing interaction with the backend and AI agent.

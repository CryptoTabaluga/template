# Next.js Interview Template

A full-stack Next.js template demonstrating clean architecture, JWT authentication, and secure API integration patterns. Built with TypeScript, Material UI, and Next.js App Router.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Material UI (MUI)**
- **ESLint + Prettier**

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file (copy from `.env.example`):

```bash
cp .env.example .env.local
```

4. Update `.env.local` with your values:

```env
JWT_SECRET=your-secure-random-string-here
TORRE_API_KEY=your-api-key-here  # Optional for now
```

5. Run the development server:

```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
  app/
    layout.tsx              # Root layout with MUI theme
    page.tsx                 # Landing page (redirects to login/dashboard)
    login/page.tsx           # Login page
    dashboard/page.tsx       # Protected dashboard page
    api/
      auth/
        login/route.ts       # POST /api/auth/login
        me/route.ts          # GET /api/auth/me
      torre/
        jobs/route.ts        # GET /api/torre/jobs
  components/
    Layout/
      AppLayout.tsx          # Main app layout with header
    Auth/
      LoginForm.tsx          # Login form component
    Dashboard/
      JobsList.tsx           # Jobs list with loading/error/empty states
      JobCard.tsx            # Individual job card component
  lib/
    auth.ts                  # JWT signing/verification utilities
    apiClient.ts             # External API client (Torre - mocked)
    types.ts                 # Shared TypeScript types
  middleware.ts              # Route protection middleware
```

## Authentication

### How Login Works

1. User submits credentials via the login form at `/login`
2. Frontend sends POST request to `/api/auth/login` with email and password
3. Backend validates credentials against the in-memory user database
4. If valid, backend:
   - Signs a JWT token with user information
   - Sets an `httpOnly` cookie named `auth-token`
   - Returns success response
5. Frontend redirects to `/dashboard`

### Test Credentials

- **Email:** `test@example.com`
- **Password:** `password123`

### Protected Routes

The `middleware.ts` file protects routes starting with `/dashboard`:
- Checks for `auth-token` cookie
- Verifies JWT token validity
- Redirects to `/login` if authentication fails

### API Endpoints

- `POST /api/auth/login` - Authenticate user and set JWT cookie
- `GET /api/auth/me` - Get current authenticated user
- `GET /api/torre/jobs` - Fetch jobs (currently mocked)

## Torre API Integration

The project includes a pattern for securely calling external APIs:

### Current Implementation

- **Location:** `src/lib/apiClient.ts`
- **Status:** Mocked with sample data
- **Route Handler:** `src/app/api/torre/jobs/route.ts`

### Extending to Real Torre API

To integrate with the actual Torre API:

1. **Update `src/lib/apiClient.ts`:**
   - Replace the mock `fetchTorreJobs()` function with actual HTTP calls
   - Use `TORRE_API_KEY` from environment variables
   - Add proper error handling and retry logic

2. **Example implementation:**

```typescript
export async function fetchTorreJobs(): Promise<Job[]> {
  const response = await fetch('https://torre.co/api/jobs', {
    headers: {
      'Authorization': `Bearer ${TORRE_API_KEY}`,
      'Content-Type': 'application/json',
    },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch jobs from Torre API');
  }
  
  const data = await response.json();
  return data.jobs.map((job: any) => ({
    id: job.id,
    title: job.title,
    company: job.company,
    location: job.location,
  }));
}
```

3. **Key Security Points:**
   - API keys are stored in `.env.local` (never committed)
   - All external API calls are made from server-side route handlers
   - Client-side components call `/api/torre/jobs`, not the external API directly
   - This prevents API keys from being exposed to the browser

## Code Quality

### Linting

```bash
npm run lint
```

### Formatting

```bash
npm run format
```

## Features Demonstrated

- ✅ Clean project structure and separation of concerns
- ✅ JWT-based authentication with httpOnly cookies
- ✅ Route protection via Next.js middleware
- ✅ Secure external API integration pattern
- ✅ Loading, error, and empty states
- ✅ Responsive UI with Material UI
- ✅ TypeScript throughout
- ✅ ESLint + Prettier configuration

## Notes

- The user database is in-memory for demonstration purposes
- In production, replace with a real database (PostgreSQL, MongoDB, etc.)
- JWT tokens expire after 7 days
- The Torre API integration is currently mocked with sample data


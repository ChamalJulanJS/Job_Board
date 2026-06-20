# Job Application Platform

A modern, full-stack job board application built for the Full-Stack Development Assessment. 

## Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** SQLite (Local) via Prisma ORM
- **Authentication:** NextAuth.js (v5 Beta) with Credentials Provider

## Features
- **Role-Based Access Control:** Separate dashboards and functionalities for Candidates, Recruiters, and Admins.
- **Candidates:** Register, complete profiles (Skills, Experience, CV links), browse jobs, search jobs, apply with one click, and track application statuses.
- **Recruiters:** Post job listings, view applicants in a pipeline, and update candidate statuses (Applied, Shortlisted, Interview, Offered, Rejected).
- **Admins:** View platform analytics, active jobs count, and recent user registrations.

## Getting Started

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up the environment variables:
   Create a `.env` file in the root directory and add:
   ```env
   AUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   ```
4. Push the database schema:
   ```bash
   npx prisma db push
   ```
5. Run the development server:
   ```bash
   npm run dev
   ```

## Test Credentials

We have removed the ability for regular users to select the "Admin" role during registration for security purposes. A default Admin account is pre-created in the database.

**Admin Credentials:**
- **Email:** `admin@jobboard.com`
- **Password:** `admin123`

To test the application:
1. Log in using the Admin credentials above to view platform analytics.
2. Register a new user as a **Recruiter** to post jobs.
3. Register a new user as a **Candidate** to apply for the jobs posted by the recruiter.

*Passwords are hashed securely using bcryptjs.*

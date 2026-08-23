# IssueFlow

**Keep engineering work moving.**

IssueFlow is a focused full-stack issue and project management application for small software teams. It provides the practical parts of Jira-style work tracking - projects, issue workflows, priorities, comments, activity, search, filters, and progress - without enterprise complexity.

![IssueFlow landing page](docs/screenshots/landing.jpg)

## Product screenshots

| Dashboard | Issue workspace |
| --- | --- |
| ![IssueFlow dashboard](docs/screenshots/dashboard.jpg) | ![IssueFlow issue list](docs/screenshots/issues.jpg) |

![IssueFlow issue detail](docs/screenshots/issue-detail.jpg)

## Features

- GitHub OAuth sign-in with JWT sessions
- protected dashboard, project, and issue routes
- project create, read, update, and delete
- issue create, read, update, and delete
- Open -> In Progress -> Review -> Resolved workflow
- Bug, Feature, and Task issue types
- Low, Medium, High, and Critical priorities
- search, filtering, sorting, and list/board views
- persistent comments and activity history
- MongoDB-backed dashboard counts and project progress
- server-side authentication, validation, and ownership checks
- responsive desktop, tablet, and mobile layouts

## Stack

- JavaScript
- React 19
- Next.js 16 App Router
- Tailwind CSS 3
- Server Components and Server Actions
- NextAuth with GitHub OAuth and JWT sessions
- MongoDB and Mongoose
- Vercel-ready deployment configuration

## Architecture

```text
Browser UI
  -> Next.js App Router
  -> Server Action
  -> session and ownership checks
  -> server-side validation
  -> Mongoose
  -> MongoDB
  -> revalidation / redirect
  -> updated Server Component UI
```

The application has two first-class collections:

- `Project` stores the name, description, authenticated owner, and timestamps.
- `Issue` stores its project reference, workflow fields, embedded comments, embedded activity, authenticated owner, and timestamps.

All protected reads and mutations are scoped to the authenticated GitHub account. A valid record ID alone is not sufficient; the record must also match the current user's `ownerId`.

## Local setup

### Requirements

- Node.js 20 or newer
- MongoDB Atlas or another reachable MongoDB deployment
- a GitHub OAuth App

### Install and run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add these values to `.env.local`:

```text
MONGODB_URI=mongodb+srv://...
NEXTAUTH_SECRET=a-long-random-secret
NEXTAUTH_URL=http://localhost:3000
GITHUB_ID=...
GITHUB_SECRET=...
```

For local GitHub OAuth configuration:

```text
Homepage URL:            http://localhost:3000
Authorization callback: http://localhost:3000/api/auth/callback/github
```

Open `http://localhost:3000`, sign in with GitHub, create a project, and then create its first issue.

## Available scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Deployment

The project is ready to import into Vercel after configuring the five environment variables from `.env.example`. Set `NEXTAUTH_URL` and the GitHub OAuth callback to the final production URL, and allow the deployment to reach MongoDB Atlas.

The repository does not contain secrets, generated build output, dependencies, private learning notes, or interview-preparation material.

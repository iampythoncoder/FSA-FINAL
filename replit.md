# Future Scholars Association (FSA)

## Overview
A crowdfunding platform for classroom projects where teachers can submit funding requests and donors can support educational initiatives. The platform showcases projects, handles project submissions, and has an admin dashboard for moderation.

## Tech Stack
- **Frontend**: React 19 with TypeScript, Vite, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS with custom themes

## Project Structure
```
├── src/                    # Frontend React application
│   ├── components/         # Reusable UI components
│   │   └── ui/            # shadcn/ui components
│   ├── contexts/          # React contexts (Auth)
│   ├── data/              # Static data files
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utilities and API client
│   │   ├── api.ts         # API client for backend
│   │   └── utils.ts       # Utility functions
│   └── pages/             # Page components
├── server/                # Backend Express server
│   ├── db.ts              # Database connection
│   └── index.ts           # Express routes and server
├── shared/                # Shared types and schema
│   └── schema.ts          # Drizzle database schema
└── drizzle/               # Database migrations
```

## Key Features
- **Home Page**: Hero section, stats, featured events
- **Projects Page**: Browse and filter classroom projects
- **Project Detail**: Individual project view with donation link
- **Submit Project**: Teachers can submit funding requests
- **Admin Dashboard**: Approve/reject project submissions
- **Authentication**: User signup/login with local session storage

## Database Schema
- `users`: User accounts with email/password authentication
- `user_roles`: Role assignments (admin, teacher, user)
- `projects`: Crowdfunding projects with status tracking
- `donations`: Donation records
- `project_notifications`: Notification system

## Running the Project
- Frontend: `npm run dev` (port 5000)
- Backend: `npm run server` (port 3001)
- Database push: `npm run db:push`

## API Endpoints
- `GET /api/projects` - List projects (filterable by status)
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create new project
- `PATCH /api/projects/:id` - Update project status
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `GET /api/auth/check-admin/:userId` - Check admin status

## Recent Changes
- Migrated from Supabase to Neon PostgreSQL with Drizzle ORM
- Created Express backend to replace Supabase client
- Implemented local authentication with session storage
- Configured Vite proxy for API calls

## User Preferences
- Clean, professional UI with primary blue/teal color scheme
- Mobile-responsive design
- Simple user experience for non-technical users

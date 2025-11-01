# TaskFlow - Personal Task Manager

A full-stack task management application built with Next.js 16, TypeScript, Tailwind CSS, Prisma, and Neon PostgreSQL.

## Features

- User authentication with NextAuth.js and secure password hashing
- Create, read, update, and delete tasks
- Filter tasks by category and priority
- Mark tasks as complete/incomplete
- Responsive design with Tailwind CSS
- Real-time task synchronization
- Built for Vercel deployment

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, NextAuth.js
- **Database**: Prisma ORM with Neon PostgreSQL
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Neon PostgreSQL database account (free tier available)

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo>
cd taskflow
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Update `.env.local` with your values:
   - `NEON_NEON_DATABASE_URL`: Your Neon database connection string
   - `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
   - `NEXTAUTH_URL`: Your app URL (http://localhost:3000 for development)

### Database Setup

1. Push the schema to your Neon database:
\`\`\`bash
npm run db:push
\`\`\`

Or if you prefer migrations:
\`\`\`bash
npm run db:migrate
\`\`\`

2. Generate Prisma client:
\`\`\`bash
npm run db:generate
\`\`\`

### Running Locally

\`\`\`bash
npm run dev
\`\`\`

The app will be available at `http://localhost:3000`

### Building for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Deployment to Vercel

### Option 1: Using Vercel CLI

\`\`\`bash
npm install -g vercel
vercel
\`\`\`

Follow the prompts to connect your GitHub repository and configure environment variables.

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com)
3. Click "Add New" → "Project"
4. Select your GitHub repository
5. Add environment variables:
   - `NEON_DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` (your Vercel domain)
6. Deploy

### Setting Up Neon Database

1. Create a free account at [Neon](https://neon.tech)
2. Create a new PostgreSQL project
3. Copy the connection string (looks like `postgresql://...`)
4. Add it to your Vercel environment variables as `NEON_DATABASE_URL`

## Database Schema

### User Model
- `id`: UUID primary key
- `name`: User's name
- `email`: Unique email address
- `password`: Hashed password
- `createdAt`: Account creation timestamp
- `updatedAt`: Last update timestamp

### Task Model
- `id`: UUID primary key
- `title`: Task title
- `description`: Task description (optional)
- `category`: Task category (General, Work, Personal, Shopping, Health)
- `priority`: Task priority (Low, Medium, High, Urgent)
- `completed`: Boolean completion status
- `userId`: Foreign key to User
- `createdAt`: Task creation timestamp
- `updatedAt`: Last update timestamp

## API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks (with optional category/priority filters)
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/[id]` - Update a task
- `DELETE /api/tasks/[id]` - Delete a task

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/signin` - Sign in (via NextAuth)
- `GET /api/auth/session` - Get current session

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEON_DATABASE_URL` | Neon PostgreSQL connection string | `postgresql://user:pass@host/db` |
| `NEXTAUTH_SECRET` | Secret key for JWT signing | (generated via openssl) |
| `NEXTAUTH_URL` | Your application URL | `http://localhost:3000` or `https://yourdomain.com` |

## Project Structure

\`\`\`
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/route.ts
│   │   │   └── register/route.ts
│   │   └── tasks/
│   │       ├── route.ts
│   │       └── [id]/route.ts
│   ├── dashboard/
│   │   └── page.tsx
│   ├── login/
│   │   └── page.tsx
│   ├── register/
│   │   └── page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── auth/
│   │   ├── login-form.tsx
│   │   └── register-form.tsx
│   ├── dashboard/
│   │   ├── add-task-form.tsx
│   │   ├── filter-bar.tsx
│   │   └── task-card.tsx
│   └── ui/
│       ├── button.tsx
│       ├── card.tsx
│       ├── checkbox.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       ├── select.tsx
│       ├── textarea.tsx
│       └── ...
├── lib/
│   ├── auth.ts
│   ├── auth-middleware.ts
│   ├── auth-utils.ts
│   ├── prisma.ts
│   └── utils.ts
├── prisma/
│   └── schema.prisma
└── scripts/
    └── setup-database.js
\`\`\`

## Troubleshooting

### Database Connection Issues

If you get connection errors:
1. Verify your `NEON_DATABASE_URL` is correct
2. Check that Neon project is active
3. Ensure all environment variables are set in Vercel

### Authentication Errors

1. Verify `NEXTAUTH_SECRET` is set and consistent
2. Check that `NEXTAUTH_URL` matches your deployment URL
3. Clear browser cookies if experiencing session issues

### Migration Issues

If Prisma migrations fail:
\`\`\`bash
npm run db:generate
npm run db:push
\`\`\`

## License

MIT

## Support

For issues or questions, please open a GitHub issue or contact support.

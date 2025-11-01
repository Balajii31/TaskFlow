# Deployment Guide

This guide will walk you through deploying TaskFlow to Vercel with Neon PostgreSQL.

## Prerequisites

- GitHub account
- Vercel account (free)
- Neon account (free tier available)

## Step 1: Set Up Neon Database

1. Go to [neon.tech](https://neon.tech) and sign up
2. Create a new PostgreSQL project
3. Copy your connection string (you'll see it in the dashboard)
4. Save it for the next step

## Step 2: Deploy to Vercel

### Using GitHub (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com/dashboard)
3. Click "Add New" → "Project"
4. Select your repository
5. In the environment variables section, add:
   - **Key**: `NEON_NEON_DATABASE_URL`
   - **Value**: Your Neon connection string
   - **Key**: `NEXTAUTH_SECRET`
   - **Value**: Generate with: `openssl rand -base64 32`
   - **Key**: `NEXTAUTH_URL`
   - **Value**: Your Vercel domain (e.g., `https://taskflow-abc123.vercel.app`)
6. Click "Deploy"

### Using Vercel CLI

\`\`\`bash
npm install -g vercel
cd your-project-directory
vercel
\`\`\`

Follow the interactive prompts to:
1. Link to your project
2. Set environment variables
3. Deploy

## Step 3: Set Up Database

Once deployed to Vercel, the database schema will be automatically created via the build script.

To verify:
\`\`\`bash
# View your Neon dashboard to confirm the tables were created
\`\`\`

## Step 4: Configure Production URL

After your Vercel deployment is live:

1. Copy your Vercel domain
2. Go to Vercel Environment Variables
3. Update `NEXTAUTH_URL` to your production domain

## Step 5: Test Your Deployment

1. Visit your Vercel URL
2. Register a new account
3. Create and manage tasks
4. Verify everything works

## Monitoring

- Monitor your database at [neon.tech](https://neon.tech)
- View logs in [Vercel Dashboard](https://vercel.com/dashboard)
- Check application health regularly

## Scaling Considerations

- Neon free tier provides sufficient resources for personal use
- For production, consider upgrading Neon plan
- Monitor API usage and database performance

## Support

For deployment issues, check:
- [Next.js Deployment](https://nextjs.org/docs/app/building-your-application/deploying)
- [Neon Documentation](https://neon.tech/docs)
- [Vercel Documentation](https://vercel.com/docs)

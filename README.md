# Sageroots International

Production-ready website and CMS for Sageroots International, a UK education consultancy helping international students apply to UK universities.

## 1. Project Overview

This monorepo contains:

- `web`: Next.js 14 App Router site deployed to Vercel
- `studio`: Sanity v3 Studio for content management
- Tailwind CSS with Sageroots design tokens
- Framer Motion animations
- React Hook Form and Zod contact form validation
- Resend email delivery
- Sanity image URL builder with `next/image`
- GitHub Actions CI for lint and build checks

## 2. Quick Start

```bash
git clone <repo-url>
cd sageroots/web
npm install
cp .env.local.example .env.local
npm run dev
```

Fill these values in `web/.env.local`:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_write_token
RESEND_API_KEY=your_resend_key
CONTACT_EMAIL=info@sagerootsinternational.co.uk
```

Open `http://localhost:3000`.

## 3. Sanity Studio Setup

```bash
cd ../studio
npm install
npx sanity init --env
npm run dev
```

During setup, connect the Studio to your Sanity project and use the `production` dataset. The local Studio runs at `http://localhost:3333`.

## 4. Deploying to Vercel

1. Push the repository to GitHub.
2. Import the repository on [vercel.com](https://vercel.com).
3. Set the Root Directory to `web`.
4. Add all environment variables from `web/.env.local`.
5. Deploy.

Vercel will redeploy automatically on every push to `main`.

## 5. Deploying Sanity Studio to Vercel

Option A: Create a second Vercel project with Root Directory set to `studio`.

Option B: Deploy Studio as part of the web app at `/studio` after embedding or proxying the Studio build into the web project. The included `studio/sanity.config.ts` uses `basePath: '/studio'`.

## 6. Connecting Sanity to Vercel

In Sanity project settings, add CORS origins for:

- `http://localhost:3000`
- `http://localhost:3333`
- Your Vercel production URL
- Any Vercel preview domains you plan to use

Enable credentials only if your implementation needs authenticated browser requests.

## 7. Content Management

Use Sanity Studio to manage:

- Site Settings: phone numbers, social links, homepage hero and CTA copy
- Services: admissions, visa support, accommodation, jobs and career counselling
- Testimonials: student success quotes and featured homepage items
- Scholarships: university awards and eligibility details
- Foundation Courses: pathway programmes and partner universities
- Team Members: advisor profiles
- Blog Posts: student guidance articles and updates

## 8. Adding Blog Posts

1. Open Sanity Studio.
2. Select `Blog Posts`.
3. Click `Create`.
4. Add a title and generate the slug.
5. Add author, publish date, categories, excerpt and main image.
6. Write the post body using Portable Text blocks and images.
7. Add optional SEO title and description.
8. Publish.

The post appears on `/blog` and at `/blog/{slug}`.

## Scripts

From `web`:

```bash
npm run dev
npm run build
npm run lint
```

From `studio`:

```bash
npm run dev
npm run build
npm run deploy
```


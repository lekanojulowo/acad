# Native AI Engineer Academy — MVP

A dependency-free, browser-based learning platform prototype for training AI-native engineers.

## What is included

- Responsive learning dashboard
- 12-week professional curriculum
- 36 lessons and labs
- Four portfolio projects
- Progress tracking using browser local storage
- Native AI Engineer readiness assessment
- ChatGPT mentor prompt studio
- No build system or package installation required

## Run locally

1. Extract the ZIP file.
2. Open `index.html` in a modern web browser.

For a local development server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Important product boundary

This MVP uses ChatGPT as an external learning and development tool through reusable prompts. It does not embed a ChatGPT Pro account inside the platform.

A production platform that generates AI responses inside the learner interface should use a separately billed API account and must implement authentication, quotas, logging, safety controls, and cost management.

## Recommended production architecture

- Frontend: Next.js or another modern React framework
- Authentication and database: Supabase/PostgreSQL
- Course content: MDX or a headless CMS
- Video: Mux, Vimeo, or unlisted YouTube
- Payments: Paystack for Nigeria and Stripe for international users
- AI services: separately billed model API
- File storage: object storage
- Analytics: PostHog or equivalent
- Deployment: Vercel, Cloudflare, or container hosting

## Core production entities

- users
- cohorts
- courses
- modules
- lessons
- enrolments
- lesson_progress
- assessments
- submissions
- projects
- mentor_sessions
- certificates
- payments

## Suggested next engineering milestones

1. Replace local storage with authenticated database persistence.
2. Add admin content management.
3. Add cohort enrolment, deadlines, and instructor feedback.
4. Add code submission and automated test execution in isolated sandboxes.
5. Add project rubrics and human review.
6. Add a separately billed AI mentor API with per-user quotas.
7. Add payments, email notifications, certificates, and analytics.
8. Add organization dashboards for employers and training partners.

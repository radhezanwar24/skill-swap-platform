# Skill Swap Platform

Skill Swap is a learning marketplace prototype where users can list skills, find people to learn from, message matches, browse video content, and explore job recommendations. It combines a Next.js frontend with mock API routes, a small Express compatibility server for the old PHP-style endpoints, and a FastAPI service for job recommendation experiments.

I built this as a full-stack project to practice product flows around skill discovery, dashboards, messaging, and AI-assisted career features.

## Features

- Landing page with authentication entry points
- Dashboard with skill highlights, matches, videos, rewards, and job tools
- Search experience for discovering people and skills
- Messaging UI with recent conversations
- Reels/video pages for learning content
- Mock API endpoints for skills, users, jobs, matching, and authentication
- FastAPI ML service for job recommendations
- SQL schema for the original database-backed API design

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Radix UI components
- Node.js and Express
- Python FastAPI
- MySQL schema
- Google Generative AI SDK

## Installation

Install frontend dependencies:

```bash
npm install
```

Set up the Python service:

```bash
cd ml_service
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/skillswap-api
NEXT_PUBLIC_ML_API_URL=http://localhost:8000
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

For LinkedIn-related endpoints, copy `env.template` values into your local environment and replace the placeholders.

## Usage

Run the frontend:

```bash
npm run dev
```

Run the mock PHP-compatible API server:

```bash
npm run php-server
```

Run the ML service:

```bash
npm run ml-service
```

Run all services together:

```bash
npm run dev-all
```

Create a production build:

```bash
npm run build
```

## Folder Structure

```text
.
├── app/                 # Next.js app routes and API routes
├── components/          # Reusable UI and feature components
├── context/             # Client-side auth context
├── docs/                # PRD, SRS, and project description
├── hooks/               # Shared React hooks
├── lib/                 # Utilities
├── ml_service/          # FastAPI job recommendation service
├── pages/               # Legacy pages-router route
├── public/              # Static assets
├── skillswap-api/       # Original PHP API files
├── styles/              # Global styles
├── database_setup.sql   # MySQL schema
└── php-server.js        # Express mock server for PHP-style endpoints
```

## Future Improvements

- Replace mock authentication with a persistent auth provider.
- Move job search and recommendation data behind a single service boundary.
- Add automated tests for auth, search, and dashboard flows.
- Replace placeholder images with uploaded user content.
- Remove the legacy pages-router route after migrating it into `app/`.
- Add database migrations instead of a single SQL setup file.

## License

This project is licensed under the MIT License.

## Author

Radhe Zanwar

# Dutt Upadhyay — Developer Portfolio

A developer portfolio built with Next.js App Router, TypeScript, and Tailwind CSS. The site reads repository metadata and project documentation from the GitHub REST API and is configured for a static export.

## Features

- GitHub-backed project discovery and repository metadata
- Client-side project search and filtering
- README rendering with Markdown features and project assets
- Responsive interface with dark/light theme support
- GitHub Actions deployment workflow

## Local development

### Requirements
- Node.js and npm
- A GitHub personal access token is optional for local development, but recommended for higher API rate limits.

### Configure environment

Create `.env.local` from `.env.example` and set:

```env
GITHUB_TOKEN=your_personal_access_token
GITHUB_USERNAME=DJUpadhyay2008
```

Never commit a real token. Keep credentials in local environment files or repository secrets.

### Install and run

```bash
npm install --legacy-peer-deps
npm run dev
```

Open http://localhost:3000.

### Build

```bash
npm run build
```

The build also verifies the configured static export.

## Deployment

The repository includes a GitHub Actions deployment workflow. If you configure cross-repository rebuild triggers, use the correct repository path: `DJUpadhyay2008/portfolio`.

Store any required personal access token as a GitHub Actions secret. Do not place tokens in workflow source files.

## Project structure

```text
app/                  Next.js routes and layouts
components/           Shared UI components
lib/                  GitHub API and data-fetching utilities
types/                TypeScript types
public/               Static assets
.github/workflows/    CI and deployment workflows
```

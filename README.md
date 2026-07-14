# Dutt Upadhyay - Developer Portfolio

A production-quality developer portfolio built using Next.js (App Router), TypeScript, and Tailwind CSS. The website fetches all repository details, languages, stars, forks, license info, and READMEs directly from the GitHub REST API at build time, exporting a fully static website deployable to GitHub Pages.

This design requires **zero manual maintenance** — GitHub is the single source of truth.

---

## Key Features

- **GitHub as Single Source of Truth**: All repositories, topics, stars, and readme details are fetched dynamically during compilation.
- **Dynamic Search & Filtering**: Instant client-side search across names, descriptions, and topics. Filters are compiled automatically based on active GitHub topics.
- **Full README Rendering**: Complete rendering of each project's README, including tables, task lists, code formatting, blockquotes, and automatic resolution of relative image/link assets.
- **Clean Responsive Layout**: A dark/light-mode compatible aesthetic inspired by Vercel, Linear, and Apple design guidelines.
- **Automated Deployments**: Continuous integration setup using GitHub Actions for seamless deployment to GitHub Pages.

---

## Local Setup

### 1. Environment Configuration

Create a `.env.local` file in the root directory (based on `.env.example`):

```bash
GITHUB_TOKEN=your_personal_access_token_here
GITHUB_USERNAME=duttupadhyay
```

> [!NOTE]  
> While a `GITHUB_TOKEN` is optional for local development, it is highly recommended to avoid GitHub's API rate limits (60 requests/hr for unauthenticated vs. 5000 requests/hr for authenticated requests).

### 2. Install Dependencies

```bash
npm install --legacy-peer-deps
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

### 4. Build and Export (Static Export test)

To compile the application and verify the static export outputs (`out/` directory):

```bash
npm run build
```

---

## Architecture & Rebuild Pipeline

This portfolio is a **fully static website** with no server-side runtime, making it highly secure, performant, and hostable for free on GitHub Pages. To ensure the page displays updated statistics and new repositories without manual updates, we rebuild the site using GitHub Actions.

### Trigger Rebuild from Any Repository

To trigger the portfolio to rebuild whenever you push changes to your **other** repositories, set up a GitHub Actions workflow in each of those repositories:

1. **Generate a Personal Access Token (PAT)**:
   - Go to your GitHub Settings -> Developer Settings -> Personal Access Tokens (Classic).
   - Generate a token with `repo` or `workflow` scope.
2. **Add Secret to your Project Repositories**:
   - In each repository you want to link, go to Settings -> Secrets and variables -> Actions.
   - Create a repository secret named `PORTFOLIO_TRIGGER_TOKEN` and paste your PAT.
3. **Create Workflow File**:
   - In each of your repositories, create a workflow file at `.github/workflows/trigger-portfolio.yml`:

```yaml
name: Trigger Portfolio Rebuild

on:
  push:
    branches:
      - main
      - master

jobs:
  trigger:
    runs-on: ubuntu-latest
    steps:
      - name: Trigger Portfolio Workflow Dispatch
        run: |
          curl -X POST \
            -H "Authorization: token ${{ secrets.PORTFOLIO_TRIGGER_TOKEN }}" \
            -H "Accept: application/vnd.github.v3+json" \
            https://api.github.com/repos/duttupadhyay/portfolio/actions/workflows/deploy.yml/dispatches \
            -d '{"ref":"main"}'
```

*(Replace `/repos/duttupadhyay/portfolio/` with the path to your portfolio's repository name if different).*

---

## Folder Structure

```
├── .github/workflows/     # GitHub Actions CI/CD workflows
├── app/                   # Next.js App Router (Layouts & Pages)
│   ├── about/             # About Page
│   ├── contact/           # Contact Page
│   ├── projects/          # Projects Page & Dynamic [name] Route
│   └── globals.css        # Tailwind V4 styles
├── components/            # Reusable UI Components (Navbar, Footer, Search)
├── lib/                   # API clients and data fetching logic
├── types/                 # TypeScript interfaces
├── public/                # Static assets (images, icons)
├── next.config.ts         # Static export configuration
└── tsconfig.json          # TypeScript configuration
```

# Phoenix BioNaturals

React + TypeScript website scaffold for a professional wellness landing page.

## Run locally

1. `npm install`
2. `npm run dev`

## Build

`npm run build`

## GitHub Pages

This project includes a GitHub Actions workflow that builds the app and deploys the `docs/` output to GitHub Pages whenever changes are pushed to the `main` branch.

1. Push the repository to GitHub.
2. Ensure the repository uses the `main` branch.
3. The workflow file is `.github/workflows/pages.yml`.
4. After the first successful deploy, GitHub Pages will publish the site automatically.

The build output is written to the `docs/` folder so it can also be served directly from GitHub Pages source if needed.

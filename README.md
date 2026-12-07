# CI/CD Pipeline using Git

A small calculator app with a full CI/CD pipeline.

## Pipeline flow
push / pull request -> Test (Node 18, 20, 22 in parallel) -> Build -> Deploy to GitHub Pages (main only)

## Run locally
    npm test
    npm run build     # creates dist/

## Setup on GitHub
1. Create a repo and push this code to the `main` branch.
2. Repo Settings -> Pages -> Source: **GitHub Actions**.
3. Push a commit. Watch the **Actions** tab. The site URL appears in the deploy job.

## Tools
Git, GitHub Actions (`.github/workflows/ci-cd.yml`), Jenkins alternative (`Jenkinsfile`).

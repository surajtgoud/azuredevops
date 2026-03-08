# Azure DevOps + Azure + TypeScript Lab

A practical learning repo to help you build the full machine yourself:

- Git + GitHub workflow
- TypeScript + linting + formatting
- React frontend with Vite
- Node.js API with Express
- Azure Functions starter
- Azure Pipelines (CI / CD / Infra)
- Azure resource setup with Bicep

## What you are building

```text
apps/web        -> React + Vite + TypeScript
apps/api        -> Express + TypeScript
apps/functions  -> Azure Functions + TypeScript
infra           -> Bicep templates
.azuredevops    -> Azure Pipelines YAML
```

## Phase 0 - Create the GitHub repo

1. Create an empty repo in GitHub, for example `azure-devops-ts-lab`
2. Clone it locally
3. Copy these files into that folder
4. Run:

```bash
npm install
```

5. First commit:

```bash
git init
git add .
git commit -m "chore: bootstrap monorepo with web, api, functions, lint and ts"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

## Phase 1 - Learn local development

Open two terminals.

### Terminal 1 - API

```bash
npm run dev:api
```

API should run at `http://localhost:3001`

### Terminal 2 - Web

```bash
npm run dev:web
```

Web should run at `http://localhost:5173`

Open the browser. The web app will call the API health and hello endpoints.

## Phase 2 - Learn code quality gates

Run these commands often:

```bash
npm run lint
npm run typecheck
npm run build
npm run check
```

Think of them like four gatekeepers:

- lint = code style / suspicious mistakes
- typecheck = TypeScript correctness
- build = can the app be compiled for deployment?
- check = the full preflight check

## Phase 3 - Learn Git branching properly

Create branches like this:

```bash
git checkout -b feature/add-users-page
git checkout -b bugfix/fix-api-timeout
git checkout -b hotfix/fix-prod-env-var
```

Recommended flow:

1. branch from `main`
2. build feature locally
3. push branch
4. create PR in GitHub
5. let CI validate
6. merge only when green

## Phase 4 - Learn Azure Pipelines

Files live in `.azuredevops/`.

- `azure-pipelines-ci.yml` = build + lint + typecheck
- `azure-pipelines-cd.yml` = deploy API / Functions and publish web artifact
- `azure-pipelines-infra.yml` = create/update Azure resources with Bicep

### Create Azure DevOps project

1. Go to Azure DevOps
2. Create a new project
3. Pipelines -> New Pipeline
4. Connect to GitHub repo
5. Point the first pipeline to `.azuredevops/azure-pipelines-ci.yml`
6. Create another pipeline for `.azuredevops/azure-pipelines-cd.yml`
7. Create another pipeline for `.azuredevops/azure-pipelines-infra.yml`

## Phase 5 - Create Azure resources

You will need:

- 1 resource group
- 1 App Service plan
- 1 Web App for API
- 1 Function App
- 1 Storage Account (needed by Functions)
- 1 Application Insights instance

This repo includes a starter `infra/main.bicep` for those.

### Create a service connection in Azure DevOps

In Azure DevOps:

1. Project Settings
2. Service connections
3. New service connection
4. Azure Resource Manager
5. Use service principal / automatic option
6. Name it `azure-devops-ts-lab-conn`

That name is used in the pipeline YAML.

## Phase 6 - Deploy path

### CI

Triggered on push to `main` and `develop`

What it does:

- install Node
- install dependencies
- lint
- typecheck
- build web
- build api
- build functions
- publish artifacts

### CD

Manual by default.

What it does:

- deploy API to Azure Web App
- deploy Functions to Azure Function App
- publish the web build artifact so you can later connect it to Static Web Apps or another hosting option

## Lab exercises

### Exercise 1 - Break lint on purpose

Add an unused variable and run `npm run lint`.
See the gate fail. This is useful pain.

### Exercise 2 - Break TypeScript on purpose

Return the wrong type from a function and run `npm run typecheck`.
Watch TypeScript complain like a very strict librarian.

### Exercise 3 - Add a new API endpoint

In `apps/api/src/index.ts`, add `/api/time` returning the current server time.
Then call it from the web app.

### Exercise 4 - Add an Azure Function

In `apps/functions/src/hello.ts`, add another HTTP trigger and build again.

### Exercise 5 - Deploy to Azure

After the service connection and app names are created, update the CD pipeline variables and run it manually.

## Important note about the frontend deploy

This starter teaches the concepts cleanly, but the web deploy path is intentionally left simple.
For React frontend hosting in Azure, common choices are:

- Azure Static Web Apps
- Azure Storage Static Website + CDN
- Azure App Service with a custom Node host

Start by deploying API + Functions first. Once that clicks, add frontend hosting. One dragon at a time.

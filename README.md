# RecipeBank

RecipeBank is a personal recipe bank. Each user will be able to store, browse,
edit, and delete their own recipes with a phone-friendly web interface.

**Status:** in development. A test release is planned for early January 2027
and version 1.0 for the end of January 2027.

## Features

Working now:

- List recipes fetched from the backend, with loading, empty, and error states.
- Add a recipe with a name, ingredients (one per line), preparation time in
  minutes, and instructions. The backend validates the input.
- Recipes are stored in MongoDB and remain after the backend restarts.

Planned for 1.0: viewing a single recipe, editing, deleting, user accounts
(registration, login, logout), recipes visible only to their owner, name
search, and online deployment.

## Tech stack

- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express 5, TypeScript
- **Database:** MongoDB Atlas with Mongoose
- **Tests:** Vitest and Supertest
- **CI:** GitHub Actions

## Project structure

```text
RecipeBank/
├── Frontend/          React application (separate Node project)
├── Backend/           Express API (separate Node project)
├── docs/              Roadmap and progress log
├── .github/workflows/ CI configuration
└── AGENTS.md          Development workflow and current task
```

## Requirements

- Node.js 24 and npm (checked with Node.js 24.19.0)
- A MongoDB database, for example a free MongoDB Atlas cluster

## Getting started

### 1. Install dependencies

From the project root:

```sh
cd Backend
npm install
cd ../Frontend
npm install
```

### 2. Configure the backend

Create `Backend/.env` based on `Backend/.env.example`:

```sh
cd Backend
cp .env.example .env
```

Set both variables to MongoDB connection strings. In MongoDB Atlas, you find
the connection string under **Connect → Drivers**. Replace the password
placeholder with your database user's password, and add the database name after
the host name:

| Variable | Used by | Example database name |
| --- | --- | --- |
| `MONGODB_URI` | The application (`npm run dev`, `npm start`) | `.../recipebank` |
| `MONGODB_TEST_URI` | The API tests (`npm test`) | `.../recipebank-test` |

```text
MONGODB_URI="mongodb+srv://<user>:<password>@<cluster-host>.mongodb.net/recipebank"
```

The tests delete all data in the test database before each test. They refuse
to run if `MONGODB_TEST_URI` is missing or the same as `MONGODB_URI`, so the
development data stays safe. Atlas creates both databases on the first write.

`.env` contains secrets. It is ignored by Git; never commit it.

### 3. Start the application

Use two terminals.

Backend (starts on port 3001 after connecting to the database):

```sh
cd Backend
npm run dev
```

Frontend:

```sh
cd Frontend
npm run dev
```

Open the Local URL shown in the frontend terminal. In development, Vite
forwards requests starting with `/api` to the backend at
`http://localhost:3001`, so both parts must be running.

If the backend cannot start, it prints the reason (for example a missing
`MONGODB_URI` or a failed database connection) and exits.

## Scripts and checks

Backend (`Backend/`):

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server and restart it on changes |
| `npm test` | Run API tests against the test database |
| `npm run typecheck` | Type-check the source code and tests |
| `npm run build` | Compile the production build into `dist/` |
| `npm start` | Run the production build |

Frontend (`Frontend/`):

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Type-check and create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

GitHub Actions runs the backend type check, tests, and build, and the frontend
lint and build, for every pull request and push to `main`. In CI, the tests use
a temporary MongoDB container instead of Atlas. Passing checks do not replace
trying the application in a browser.

## Development workflow

- Every feature or fix is developed in its own branch created from `main`, for
  example `feat/recipe-editing` or `fix/recipe-deletion`, and merged through a
  pull request.
- Commit messages follow `type(scope): description`, for example
  `feat(recipes): add recipe model`.
- Do not commit `node_modules`, build output, logs, or real `.env` files.

The detailed workflow and the current task are in [AGENTS.md](AGENTS.md).
The roadmap is in [docs/roadmap.md](docs/roadmap.md) and the progress log in
[docs/progress-log.md](docs/progress-log.md).

## Known limitations

- There are no user accounts or access control yet. Do not store private data.
- The application has not been deployed online yet. Deployment instructions
  will be added with the test release.

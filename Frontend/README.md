# RecipeBank – frontend

RecipeBank is a personal recipe bank project. The frontend uses React,
TypeScript, and Vite. Currently, the application displays one local sample
recipe. There is no backend or database yet.

## Requirements

You need Node.js and npm. The project foundation has been checked with
Node.js 24.19.0 and npm 11.17.0.

## Running the development server

From the project root (the RecipeBank directory), run:

```sh
cd Frontend
npm install
npm run dev
```

`npm install` installs the project dependencies. Run it during initial setup
and when dependencies change.

Open the Local URL shown in the terminal in your browser. Saved changes to
source files appear in the browser automatically. Stop the server by pressing
Ctrl+C in the terminal.

If your terminal is already in the Frontend directory, skip `cd Frontend`.

## Checks

Run these commands from the Frontend directory:

```sh
npm run lint
npm run build
```

Lint checks the code against the ESLint rules. Build first runs the TypeScript
type check (`tsc -b`), then generates a production build in the `dist` directory.
Also check the page and the browser console: passing these commands alone does
not confirm that the user interface works correctly.

## Previewing the production build locally

After building, run this command from the Frontend directory:

```sh
npm run preview
```

Open the URL shown in the terminal. This is a local preview; it does not publish
the application online.

## Key files

- `src/main.tsx` mounts the React application on the HTML page.
- `src/App.tsx` contains the sample recipe type, data, and view.
- `src/index.css` contains the application-wide styles.
- `package.json` defines dependencies and npm scripts.
- `package-lock.json` locks the exact dependency versions.

Do not commit installed dependencies (`node_modules`), build output (`dist`),
or real `.env` files to Git.

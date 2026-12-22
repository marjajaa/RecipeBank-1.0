# RecipeBank – frontend

React + TypeScript + Vite user interface for RecipeBank. Setup, environment
configuration, and running the whole application are described in the
[root README](../README.md).

Run these commands in this directory:

```sh
npm install      # install dependencies
npm run dev      # start the development server (backend must also be running)
npm run lint     # check the code with ESLint
npm run build    # type-check (tsc -b) and build into dist/
npm run preview  # preview the production build locally
```

Key files:

- `src/App.tsx` – recipe list, add form, and loading and error states
- `src/components/RecipeCard.tsx` – displays one recipe
- `src/services/recipes.ts` – requests to the backend API
- `src/types/recipe.ts` – the `Recipe` type
- `vite.config.ts` – development proxy from `/api` to the backend (port 3001)

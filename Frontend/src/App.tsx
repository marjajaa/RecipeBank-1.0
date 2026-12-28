import RecipeCard from './components/RecipeCard'
import RecipeDetails from './components/RecipeDetails'
import RecipeEdit from './components/RecipeEdit'
import RecipeForm from './components/RecipeForm'
import type { Recipe } from './types/recipe'
import { useState, useEffect } from 'react'
import { Link, Route, Routes } from 'react-router'
import getRecipes from './services/recipes'
import { createRecipe } from './services/recipes'

function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    const loadRecipes = async () => {
      try {
        const data = await getRecipes()
        setRecipes(data)
      } catch {
        setLoadError('Reseptien lataaminen epäonnistui. Yritä myöhemmin uudelleen.')
      } finally {
        setLoading(false)
      }

    }

    loadRecipes()

  }, [])

  async function handleAddRecipe(newRecipe: Omit<Recipe, 'id'>) {
    // If saving fails, createRecipe throws and RecipeForm shows the error.
    const savedRecipe = await createRecipe(newRecipe)
    setRecipes((previousRecipes) => [...previousRecipes, savedRecipe])
  }

  // Replace the old version in the list, so the list shows the new name
  // without loading all recipes again.
  function handleRecipeUpdated(updatedRecipe: Recipe) {
    setRecipes((previousRecipes) =>
      previousRecipes.map((recipe) =>
        recipe.id === updatedRecipe.id ? updatedRecipe : recipe
      )
    )
  }

  return (
    <main>

      <h1>RecipeBank</h1>

      <Routes>
        <Route
          path="/"
          element={
            <>
            <RecipeForm
              title="Lisää resepti"
              submitLabel="Lisää resepti"
              onSubmit={handleAddRecipe}
              resetAfterSubmit
            />

            <h2>Reseptit</h2>
            {loading && <p>Ladataan reseptejä…</p>}
            {loadError && <p role="alert">{loadError}</p>}
            {!loading && !loadError && recipes.length === 0 && (
              <p>Ei vielä reseptejä.</p>
            )}

            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
            </>
          }
        />
        <Route path="/recipes/:id" element={<RecipeDetails />} />
        <Route
          path="/recipes/:id/edit"
          element={<RecipeEdit onRecipeUpdated={handleRecipeUpdated} />}
        />
        <Route
          path="*"
          element={
            <section>
              <h2>Sivua ei löytynyt</h2>
              <Link to="/">Takaisin reseptilistaan</Link>
            </section>
          }
        />
      </Routes>

    </main>
  )
}

export default App
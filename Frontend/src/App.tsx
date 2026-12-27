import RecipeCard from './components/RecipeCard'
import RecipeDetails from './components/RecipeDetails'
import type { Recipe } from './types/recipe'
import { useState, useEffect } from 'react'
import { Link, Route, Routes } from 'react-router'
import type { FormEvent } from 'react'
import getRecipes from './services/recipes'
import { createRecipe } from './services/recipes'

function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [name, setName] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [preparationTime, setPreparationTime] = useState('')
  const [instructions, setInstructions] = useState('')
  const [error, setError] = useState('')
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

  async function handleAddRecipe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const ingredientList = ingredients
      .split('\n')
      .map((ingredient) => ingredient.trim())
      .filter((ingredient) => ingredient !== '')

      const time = Number(preparationTime)

      if (
        name.trim() === '' ||
        ingredientList.length === 0 ||
        instructions.trim() === ''
      ) {
        setError('Täytä nimi, vähintään yksi aines ja valmistusohje.')
        return
      }

      if (!Number.isInteger(time) || time <= 0) {
        setError('Anna valmistusajaksi positiivinen kokonaisluku.')
        return
      }

      const newRecipe: Omit<Recipe, 'id'> = {
        name: name.trim(),
        ingredients: ingredientList,
        preparationTime: time,
        instructions: instructions.trim(),
      }

      try {
        const savedRecipe = await createRecipe(newRecipe)
        setRecipes((previousRecipes) => [...previousRecipes, savedRecipe])

        setError('')
        setName('')
        setIngredients('')
        setPreparationTime('')
        setInstructions('')

      } catch {
        setError('Reseptin tallentaminen epäonnistui.')
      }
  }

  return (
    <main>

      <h1>RecipeBank</h1>

      <Routes>
        <Route
          path="/"
          element={
            <>
            <form onSubmit={handleAddRecipe}>
              <h2>Lisää resepti</h2>
              {error && <p role="alert">{error}</p>}

              <label htmlFor="recipe-name">Reseptin nimi</label>
              <input
                id="recipe-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                 />

              <div>

                <label htmlFor="recipe-ingredients">
                  Ainekset, yksi riville
                </label>
                <textarea
                  id="recipe-ingredients"
                  rows={4}
                  value={ingredients}
                  onChange={(event) => setIngredients(event.target.value)}
                />
              </div>

              <div>
                <label htmlFor="recipe-time">Valmistusaika minuutteina</label>
                <input
                  id="recipe-time"
                  type="number"
                  min="1"
                  step="1"
                  value={preparationTime}
                  onChange={(event) => setPreparationTime(event.target.value)}
                />
              </div>

              <div>
                <label htmlFor="recipe-instructions">Valmistusohje</label>
                <textarea
                  id="recipe-instructions"
                  rows={5}
                  value={instructions}
                  onChange={(event) => setInstructions(event.target.value)}
                />
              </div>
              <button type='submit'>Lisää resepti</button>
            </form>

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
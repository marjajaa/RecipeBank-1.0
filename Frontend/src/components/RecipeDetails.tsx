import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import type { Recipe } from '../types/recipe'
import { getRecipe } from '../services/recipes'

function RecipeDetails() {
  const { id } = useParams()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    if (id === undefined) {
      return
    }

    // If the component is removed (or the effect runs again) before the
    // request finishes, the old answer is ignored.
    let ignore = false

    const loadRecipe = async () => {
      try {
        const data = await getRecipe(id)
        if (ignore) {
          return
        }

        if (data === null) {
          setNotFound(true)
        } else {
          setRecipe(data)
        }
      } catch {
        if (!ignore) {
          setLoadError('Reseptin haku epäonnistui. Yritä myöhemmin uudelleen.')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadRecipe()

    return () => {
      ignore = true
    }
  }, [id])

  return (
    <section>
      <Link to="/">← Takaisin reseptilistaan</Link>

      {loading && <p>Ladataan reseptiä…</p>}
      {loadError && <p role="alert">{loadError}</p>}
      {notFound && <p>Reseptiä ei löytynyt.</p>}

      {recipe && (
        <article>
          <h2>{recipe.name}</h2>
          <Link to={`/recipes/${recipe.id}/edit`}>Muokkaa</Link>
          <p>Valmistusaika: {recipe.preparationTime} minuuttia</p>

          <h3>Ainekset</h3>
          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>

          <h3>Valmistusohje</h3>
          <p className="recipe-instructions">{recipe.instructions}</p>
        </article>
      )}
    </section>
  )
}

export default RecipeDetails

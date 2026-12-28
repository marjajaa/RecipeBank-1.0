import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import type { Recipe } from '../types/recipe'
import { getRecipe, updateRecipe } from '../services/recipes'
import RecipeForm from './RecipeForm'

type RecipeEditProps = {
  // Lets App replace the old version of the recipe in its list.
  onRecipeUpdated: (recipe: Recipe) => void
}

function RecipeEdit({ onRecipeUpdated }: RecipeEditProps) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    if (id === undefined) {
      return
    }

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

  async function handleUpdateRecipe(updatedRecipe: Omit<Recipe, 'id'>) {
    if (id === undefined) {
      return
    }

    // If saving fails, updateRecipe throws, RecipeForm shows the error
    // and we stay on this page.
    const savedRecipe = await updateRecipe(id, updatedRecipe)
    onRecipeUpdated(savedRecipe)
    navigate(`/recipes/${savedRecipe.id}`)
  }

  return (
    <section>
      <Link to={id ? `/recipes/${id}` : '/'}>← Peruuta</Link>

      {loading && <p>Ladataan reseptiä…</p>}
      {loadError && <p role="alert">{loadError}</p>}
      {notFound && <p>Reseptiä ei löytynyt.</p>}

      {recipe && (
        <RecipeForm
          title="Muokkaa reseptiä"
          submitLabel="Tallenna muutokset"
          initialRecipe={recipe}
          onSubmit={handleUpdateRecipe}
        />
      )}
    </section>
  )
}

export default RecipeEdit

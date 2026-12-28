import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Recipe } from '../types/recipe'

type RecipeFormProps = {
  title: string
  submitLabel: string
  // Values to show in the fields at the start (when editing).
  initialRecipe?: Omit<Recipe, 'id'>
  // Saves the recipe. If it throws, the form shows an error and keeps the fields.
  onSubmit: (recipe: Omit<Recipe, 'id'>) => Promise<void>
  // Empty the fields after a successful save (when adding a new recipe).
  resetAfterSubmit?: boolean
}

function RecipeForm({
  title,
  submitLabel,
  initialRecipe,
  onSubmit,
  resetAfterSubmit = false,
}: RecipeFormProps) {
  const [name, setName] = useState(initialRecipe?.name ?? '')
  const [ingredients, setIngredients] = useState(
    initialRecipe?.ingredients.join('\n') ?? ''
  )
  const [preparationTime, setPreparationTime] = useState(
    initialRecipe ? String(initialRecipe.preparationTime) : ''
  )
  const [instructions, setInstructions] = useState(initialRecipe?.instructions ?? '')
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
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

    try {
      await onSubmit({
        name: name.trim(),
        ingredients: ingredientList,
        preparationTime: time,
        instructions: instructions.trim(),
      })
    } catch {
      // The fields are not touched, so nothing the user wrote is lost.
      setError('Reseptin tallentaminen epäonnistui.')
      return
    }

    setError('')

    if (resetAfterSubmit) {
      setName('')
      setIngredients('')
      setPreparationTime('')
      setInstructions('')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{title}</h2>
      {error && <p role="alert">{error}</p>}

      <div>
        <label htmlFor="recipe-name">Reseptin nimi</label>
        <input
          id="recipe-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="recipe-ingredients">Ainekset, yksi riville</label>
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

      <button type="submit">{submitLabel}</button>
    </form>
  )
}

export default RecipeForm

import RecipeCard from './components/RecipeCard'
import type { Recipe } from './types/recipe'
import { useState } from 'react'
import type { FormEvent } from 'react'

const initialRecipes: Recipe[] = [{
  id: '1',
  name: 'Tomaattipasta',
  ingredients: ['tomaatti', 'pasta'],
  preparationTime: 10,
  instructions: 'laita tomaatit ja pastat kulhoon'
},
{
  id: '2',
  name: 'keitto',
  ingredients: ['tomaatti', 'peruna'],
  preparationTime: 15,
  instructions: 'laita tomaatit ja perunat kulhoon'
}
]



function App() {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes)
  const [name, setName] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [preparationTime, setPreparationTime] = useState('')
  const [instructions, setInstructions] = useState('')
  const [error, setError] = useState('')

  function handleAddRecipe(event: FormEvent<HTMLFormElement>) {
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

      const newRecipe: Recipe = {
        id: crypto.randomUUID(),
        name: name.trim(),
        ingredients: ingredientList,
        preparationTime: time,
        instructions: instructions.trim(),
      }

      setRecipes((previousRecipes) => [...previousRecipes, newRecipe])

      setError('')
      setName('')
      setIngredients('')
      setPreparationTime('')
      setInstructions('')
  }

  return (
    <main>

      <h1>RecipeBank</h1>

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

    {recipes.map((recipe) => (
      <RecipeCard key={recipe.id} recipe={recipe} />
    ))}

    </main>
  )
}

export default App
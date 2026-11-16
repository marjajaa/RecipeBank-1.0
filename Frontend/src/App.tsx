type Recipe = {
  id: string
  name: string
  ingredients: string[]
  preparationTime: number
  instructions: string
}

const recipe: Recipe = {
  id: '1',
  name: 'Tomaattipasta',
  ingredients: ['tomaatti', 'pasta'],
  preparationTime: 10,
  instructions: 'laita tomaatit ja pastat kulhoon'
}

function App() {
  return (
    <main>
      <h1>RecipeBank</h1>

      <h2>{recipe.name}</h2>
      <p>Valmistusaika: {recipe.preparationTime} minuuttia</p>

      <h3>Ainekset</h3>
      <ul>
        {recipe.ingredients.map((ingredient) => (
          <li key={ingredient}>{ingredient}</li>
          ))}
      </ul>

      <h3>Valmistusohje</h3>
      <p>
        {recipe.instructions}
      </p>
    </main>
  )
}

export default App
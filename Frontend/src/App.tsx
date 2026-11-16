import RecipeCard from "./components/RecipeCard"
import type { Recipe } from './types/recipe'

const recipes: Recipe[] = [{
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
  return (
    <main>
      <h1>RecipeBank</h1>

    {recipes.map((recipe) => (
      <RecipeCard key={recipe.id} recipe={recipe} />
    ))}
    </main>
  )
}

export default App
import type { Recipe } from '../types/recipe'

type RecipeCardProps = {
  recipe: Recipe
}

function RecipeCard({ recipe }: RecipeCardProps) {
    return (
        <article>
          <h2>{recipe.name}</h2>
          <p>Valmistusaika: {recipe.preparationTime} minuuttia</p>

          <h3>Ainekset</h3>
          <ul>
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>

          <h3>Valmistusohje</h3>
          <p>{recipe.instructions}</p>
        </article>
    )
}

export default RecipeCard
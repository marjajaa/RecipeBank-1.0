import { Link } from 'react-router'
import type { Recipe } from '../types/recipe'

type RecipeCardProps = {
  recipe: Recipe
}

function RecipeCard({ recipe }: RecipeCardProps) {
    return (
        <article>
          <h3>
            <Link to={`/recipes/${recipe.id}`}>{recipe.name}</Link>
          </h3>
          <p>Valmistusaika: {recipe.preparationTime} minuuttia</p>
        </article>
    )
}

export default RecipeCard

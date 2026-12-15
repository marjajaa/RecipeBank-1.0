import type { Recipe } from '../types/recipe'

const getRecipes = async (): Promise<Recipe[]> => {

    const response = await fetch('/api/recipes')

    if (!response.ok) {
        throw new Error(`Error. Status ${response.status}`)
    }

    const data = await response.json()

    return data

}

export default getRecipes
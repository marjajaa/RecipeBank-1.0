import type { Recipe } from '../types/recipe'

const getRecipes = async (): Promise<Recipe[]> => {

    const response = await fetch('/api/recipes')

    if (!response.ok) {
        throw new Error(`Error. Status ${response.status}`)
    }

    const data = await response.json()

    return data

}

export const createRecipe = async (
  newRecipe: Omit<Recipe, 'id'>
): Promise<Recipe> => {
  const response = await fetch('/api/recipes', {
    method: 'post',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newRecipe),
  })

  if (!response.ok) {
    throw new Error(`Error. Status ${response.status}`)
  }

  return await response.json()

}

export default getRecipes
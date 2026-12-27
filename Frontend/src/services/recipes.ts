import type { Recipe } from '../types/recipe'

const getRecipes = async (): Promise<Recipe[]> => {

    const response = await fetch('/api/recipes')

    if (!response.ok) {
        throw new Error(`Error. Status ${response.status}`)
    }

    const data = await response.json()

    return data

}

// Returns null when the recipe does not exist. For the user, an unknown id
// (404) and a malformed id (400) mean the same thing: there is no such recipe.
export const getRecipe = async (id: string): Promise<Recipe | null> => {
  const response = await fetch(`/api/recipes/${encodeURIComponent(id)}`)

  if (response.status === 404 || response.status === 400) {
    return null
  }

  if (!response.ok) {
    throw new Error(`Error. Status ${response.status}`)
  }

  return await response.json()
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
import express from 'express'
import mongoose from 'mongoose'
import Recipe from './models/recipe.js'

const app = express()
app.use(express.json())

type RecipeInput = {
    name: string
    ingredients: string[]
    preparationTime: number
    instructions: string
}

// Checks a recipe sent by the client and returns either an error message
// or the cleaned recipe (text trimmed). POST and PUT use the same rules.
const validateRecipe = (body: unknown): { error: string } | { recipe: RecipeInput } => {
    const { name, ingredients, preparationTime, instructions } = (body ?? {}) as Record<string, unknown>

    if (typeof name !== 'string' || name.trim() === '') {
        return { error: 'name is required' }
    }

    if (
        !Array.isArray(ingredients) ||
        ingredients.length === 0 ||
        !ingredients.every(
            (ingredient) => typeof ingredient === 'string' && ingredient.trim() !== ''
        )
    ) {
        return { error: 'there has to be at least one ingredient' }
    }

    if (typeof preparationTime !== 'number' || !Number.isInteger(preparationTime) || preparationTime <= 0) {
        return { error: 'preparation time has to be a positive integer' }
    }

    if (typeof instructions !== 'string' || instructions.trim() === '') {
        return { error: 'instructions are required' }
    }

    return {
        recipe: {
            name: name.trim(),
            ingredients: ingredients.map((ingredient: string) => ingredient.trim()),
            preparationTime,
            instructions: instructions.trim(),
        },
    }
}

app.get('/api/health', (request, response) => {
    response.json({ status: 'ok' })
})

app.get('/api/recipes', async (request, response) => {
    const recipes = await Recipe.find()
    response.json(recipes)
})

app.get('/api/recipes/:id', async (request, response) => {
    const { id } = request.params

    // A MongoDB id is a 24-character hex string. Anything else cannot
    // belong to any recipe, so it is a malformed request (400), not a
    // missing recipe (404).
    if (!mongoose.isObjectIdOrHexString(id)) {
        response.status(400).json({ error: 'malformed recipe id' })
        return
    }

    const recipe = await Recipe.findById(id)

    if (recipe === null) {
        response.status(404).json({ error: 'recipe not found' })
        return
    }

    response.json(recipe)
})

app.post('/api/recipes', async (request, response) => {
    const result = validateRecipe(request.body)

    if ('error' in result) {
        response.status(400).json({ error: result.error })
        return
    }

    const recipe = new Recipe(result.recipe)
    const savedRecipe = await recipe.save()

    response.status(201).json(savedRecipe)
})

app.put('/api/recipes/:id', async (request, response) => {
    const { id } = request.params

    if (!mongoose.isObjectIdOrHexString(id)) {
        response.status(400).json({ error: 'malformed recipe id' })
        return
    }

    const result = validateRecipe(request.body)

    if ('error' in result) {
        response.status(400).json({ error: result.error })
        return
    }

    // returnDocument: 'after' returns the recipe as it is after the update.
    // runValidators: true makes the schema rules apply to updates too.
    const updatedRecipe = await Recipe.findByIdAndUpdate(id, result.recipe, {
        returnDocument: 'after',
        runValidators: true,
    })

    if (updatedRecipe === null) {
        response.status(404).json({ error: 'recipe not found' })
        return
    }

    response.json(updatedRecipe)
})

export default app

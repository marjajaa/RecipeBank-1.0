import express from 'express'
import Recipe from './models/recipe.js'

const app = express()
app.use(express.json())

app.get('/api/health', (request, response) => {
    response.json({ status: 'ok' })
})

app.get('/api/recipes', async (request, response) => {
    const recipes = await Recipe.find()
    response.json(recipes)
})

app.post('/api/recipes', async (request, response) => {
    const { name, ingredients, preparationTime, instructions } = request.body ?? {}

    if (typeof name !== 'string' || name.trim() === '') {
        response.status(400).json({ error: 'name is required'})
        return
    }

    if (
        !Array.isArray(ingredients) ||
        ingredients.length === 0 ||
        !ingredients.every(
            (ingredient) => typeof ingredient === 'string' && ingredient.trim() !== ''
        )
    ) {
        response.status(400).json({ error: 'there has to be at least one ingredient'})
        return
    }

    if (!Number.isInteger(preparationTime) || preparationTime <= 0) {
        response.status(400).json({ error: 'preparation time has to be a positive integer'})
        return
    }

    if (typeof instructions !== 'string' || instructions.trim() === '') {
        response.status(400).json({ error: 'instructions are required'})
        return
    }

    const recipe = new Recipe({
        name: name.trim(),
        ingredients: ingredients.map((ingredient) => ingredient.trim()),
        preparationTime: preparationTime,
        instructions: instructions.trim(),
    })

    const savedRecipe = await recipe.save()

    response.status(201).json(savedRecipe)
})

export default app

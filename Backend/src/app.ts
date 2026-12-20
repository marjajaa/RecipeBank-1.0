import express from 'express'
import type { Recipe } from './types/recipe.js'
import { randomUUID } from 'node:crypto' 

const recipes: Recipe[] = [
    {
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

const app = express()
app.use(express.json())

app.get('/api/health', (request, response) => {
    response.json({ status: 'ok' })
})

app.get('/api/recipes', (request, response) => {
    response.json(recipes)
})

app.post('/api/recipes', (request, response) => {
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

    const recipe: Recipe = {
        id: randomUUID(),
        name: name.trim(),
        ingredients: ingredients.map((ingredient) => ingredient.trim()),
        preparationTime: preparationTime,
        instructions: instructions.trim(),
    }

    recipes.push(recipe)

    response.status(201).json(recipe)
})

export default app

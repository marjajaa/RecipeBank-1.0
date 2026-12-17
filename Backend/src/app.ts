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

    const recipe: Recipe = {
        id: randomUUID(),
        name: request.body.name,
        ingredients: request.body.ingredients,
        preparationTime: request.body.preparationTime,
        instructions: request.body.instructions,
    }

    recipes.push(recipe)

    response.status(201).json(recipe)
})

export default app

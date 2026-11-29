import express from 'express'
import type { Recipe } from './types/recipe.js'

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

app.get('/api/health', (request, response) => {
    response.json({ status: 'ok' })
})

app.get('/api/recipes', (request, response) => {
    response.json(recipes)
})


export default app

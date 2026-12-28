import app from '../app.js'
import Recipe from '../models/recipe.js'
import mongoose from 'mongoose'
import { expect, test, describe } from 'vitest'
import request from 'supertest'

describe('GET /api/health', () => {
    test('returns status 200', async () => {
        const response = await request(app).get('/api/health')

        expect(response.statusCode).toBe(200)
    })
})

describe('GET /api/recipes', () => {
    test('returns an empty list when there are no recipes', async () => {
        const response = await request(app).get('/api/recipes')

        expect(response.statusCode).toBe(200)
        expect(response.body).toEqual([])
    })

    test('returns saved recipes as JSON with the agreed fields', async () => {
        await Recipe.create([
            {
                name: 'Tomaattipasta',
                ingredients: ['tomaatti', 'pasta'],
                preparationTime: 10,
                instructions: 'Keitä pasta ja lisää tomaatit.',
            },
            {
                name: 'Keitto',
                ingredients: ['tomaatti', 'peruna'],
                preparationTime: 15,
                instructions: 'Keitä perunat ja lisää tomaatit.',
            },
        ])

        const response = await request(app).get('/api/recipes')
        expect(response.statusCode).toBe(200)

        expect(response.headers['content-type']).toMatch('json')
        expect(response.body).toHaveLength(2)
        expect(response.body[0].id).not.toBe(response.body[1].id)

        for (const recipe of response.body) {
            expect(typeof recipe.id).toBe('string')
            expect(recipe).toHaveProperty('name')
            expect(recipe).toHaveProperty('ingredients')
            expect(recipe).toHaveProperty('preparationTime')
            expect(recipe).toHaveProperty('instructions')
            expect(recipe).toHaveProperty('createdAt')
            expect(recipe).toHaveProperty('updatedAt')
            expect(recipe).not.toHaveProperty('_id')
            expect(recipe).not.toHaveProperty('__v')
        }
    })
})

describe('GET /api/recipes/:id', () => {
    test('returns the recipe with the agreed fields', async () => {
        const recipe = await Recipe.create({
            name: 'Tomaattipasta',
            ingredients: ['tomaatti', 'pasta'],
            preparationTime: 10,
            instructions: 'Keitä pasta ja lisää tomaatit.',
        })

        const response = await request(app).get(`/api/recipes/${recipe.id}`)

        expect(response.statusCode).toBe(200)
        expect(response.headers['content-type']).toMatch('json')
        expect(response.body).toMatchObject({
            id: recipe.id,
            name: 'Tomaattipasta',
            ingredients: ['tomaatti', 'pasta'],
            preparationTime: 10,
            instructions: 'Keitä pasta ja lisää tomaatit.',
        })
        expect(response.body).toHaveProperty('createdAt')
        expect(response.body).toHaveProperty('updatedAt')
        expect(response.body).not.toHaveProperty('_id')
        expect(response.body).not.toHaveProperty('__v')
    })

    test('returns 404 for a well-formed id that does not exist', async () => {
        const unknownId = new mongoose.Types.ObjectId().toString()

        const response = await request(app).get(`/api/recipes/${unknownId}`)

        expect(response.statusCode).toBe(404)
        expect(response.body).toHaveProperty('error')
    })

    test('returns 400 for a malformed id', async () => {
        for (const malformedId of ['not-an-id', '123', '123456789012']) {
            const response = await request(app).get(`/api/recipes/${malformedId}`)

            expect(response.statusCode).toBe(400)
            expect(response.body).toHaveProperty('error')
        }
    })
})

describe('POST /api/recipes', () => {
    const validRecipe = {
        name: 'Pannukakku',
        ingredients: ['maito', 'jauhot'],
        preparationTime: 30,
        instructions: 'Sekoita ja paista.',
    }

    const getRecipeCount = async () => {
        const response = await request(app).get('/api/recipes')
        return response.body.length
    }

    test('creates a recipe with a server-generated id and trimmed text', async () => {
        const response = await request(app)
            .post('/api/recipes')
            .send({
                ...validRecipe,
                id: 'hack',
                name: '  Pannukakku  ',
                ingredients: [' maito ', 'jauhot'],
            })

        expect(response.statusCode).toBe(201)
        expect(response.headers['content-type']).toMatch('json')
        expect(response.body.id).not.toBe('hack')
        expect(response.body.name).toBe('Pannukakku')
        expect(response.body.ingredients).toEqual(['maito', 'jauhot'])
        expect(response.body).not.toHaveProperty('_id')
        expect(response.body).not.toHaveProperty('__v')

        const savedRecipe = await Recipe.findById(response.body.id)
        expect(savedRecipe?.name).toBe('Pannukakku')
    })

    test('rejects a recipe with an empty name', async () => {
        const countBefore = await getRecipeCount()

        const response = await request(app)
            .post('/api/recipes')
            .send({ ...validRecipe, name: '   ' })

        expect(response.statusCode).toBe(400)
        expect(response.body).toHaveProperty('error')
        expect(await getRecipeCount()).toBe(countBefore)
    })

    test('rejects a recipe with an empty ingredient', async () => {
        const countBefore = await getRecipeCount()

        const response = await request(app)
            .post('/api/recipes')
            .send({ ...validRecipe, ingredients: ['maito', ''] })

        expect(response.statusCode).toBe(400)
        expect(response.body).toHaveProperty('error')
        expect(await getRecipeCount()).toBe(countBefore)
    })

    test('rejects a preparation time that is not a positive integer', async () => {
        const countBefore = await getRecipeCount()

        for (const preparationTime of [0, -5, 2.5, '30']) {
            const response = await request(app)
                .post('/api/recipes')
                .send({ ...validRecipe, preparationTime })

            expect(response.statusCode).toBe(400)
        }

        expect(await getRecipeCount()).toBe(countBefore)
    })

    test('rejects a request without a body', async () => {
        const response = await request(app).post('/api/recipes')

        expect(response.statusCode).toBe(400)
        expect(response.body).toHaveProperty('error')
    })
})

describe('PUT /api/recipes/:id', () => {
    const originalRecipe = {
        name: 'Pannukakku',
        ingredients: ['maito', 'jauhot'],
        preparationTime: 30,
        instructions: 'Sekoita ja paista.',
    }

    const updatedRecipe = {
        name: 'Uunipannukakku',
        ingredients: ['maito', 'jauhot', 'muna'],
        preparationTime: 45,
        instructions: 'Sekoita.\nPaista uunissa.',
    }

    test('updates the recipe and returns it', async () => {
        const recipe = await Recipe.create(originalRecipe)

        const response = await request(app)
            .put(`/api/recipes/${recipe.id}`)
            .send({ ...updatedRecipe, name: '  Uunipannukakku  ', id: 'hack' })

        expect(response.statusCode).toBe(200)
        expect(response.body).toMatchObject({ ...updatedRecipe, id: recipe.id })
        expect(response.body).not.toHaveProperty('_id')
        expect(response.body).not.toHaveProperty('__v')
        expect(new Date(response.body.updatedAt).getTime())
            .toBeGreaterThan(recipe.updatedAt.getTime())

        const savedRecipe = await Recipe.findById(recipe.id)
        expect(savedRecipe?.name).toBe('Uunipannukakku')
        expect(savedRecipe?.ingredients).toEqual(['maito', 'jauhot', 'muna'])
    })

    test('rejects invalid input and keeps the saved recipe unchanged', async () => {
        const recipe = await Recipe.create(originalRecipe)

        const response = await request(app)
            .put(`/api/recipes/${recipe.id}`)
            .send({ ...updatedRecipe, ingredients: [] })

        expect(response.statusCode).toBe(400)
        expect(response.body).toHaveProperty('error')

        const savedRecipe = await Recipe.findById(recipe.id)
        expect(savedRecipe?.name).toBe('Pannukakku')
        expect(savedRecipe?.ingredients).toEqual(['maito', 'jauhot'])
    })

    test('returns 404 for a well-formed id that does not exist', async () => {
        const unknownId = new mongoose.Types.ObjectId().toString()

        const response = await request(app)
            .put(`/api/recipes/${unknownId}`)
            .send(updatedRecipe)

        expect(response.statusCode).toBe(404)
        expect(response.body).toHaveProperty('error')
        expect(await Recipe.countDocuments()).toBe(0)
    })

    test('returns 400 for a malformed id', async () => {
        const response = await request(app)
            .put('/api/recipes/not-an-id')
            .send(updatedRecipe)

        expect(response.statusCode).toBe(400)
        expect(response.body).toHaveProperty('error')
    })
})

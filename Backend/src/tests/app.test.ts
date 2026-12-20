import app from '../app.js'
import { expect, test, describe } from 'vitest'
import request from 'supertest'

describe('GET /api/health', () => {
    test('returns status 200', async () => {
        const response = await request(app).get('/api/health')

        expect(response.statusCode).toBe(200)
    })
})

describe('GET /api/recipes', () => {
    test('returns two recipes as JSON with the agreed fields and different ids', async () => {
        const response = await request(app).get('/api/recipes')
        expect(response.statusCode).toBe(200)

        expect(response.headers['content-type']).toMatch('json')
        expect(response.body).toHaveLength(2)
        expect(response.body[0].id).not.toBe(response.body[1].id)

        for (const recipe of response.body) {
            expect(recipe).toHaveProperty('id')
            expect(recipe).toHaveProperty('name')
            expect(recipe).toHaveProperty('ingredients')
            expect(recipe).toHaveProperty('preparationTime')
            expect(recipe).toHaveProperty('instructions')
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

        const listResponse = await request(app).get('/api/recipes')
        const ids = listResponse.body.map((recipe: { id: string }) => recipe.id)
        expect(ids).toContain(response.body.id)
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

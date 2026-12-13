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

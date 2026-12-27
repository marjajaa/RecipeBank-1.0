import mongoose from 'mongoose'
import { afterAll, beforeAll, beforeEach } from 'vitest'

const testUri = process.env.MONGODB_TEST_URI

// The tests delete all data between tests. Refuse to run against
// a missing database address or the development database.
if (typeof testUri !== 'string' || testUri.trim() === '') {
    throw new Error('MONGODB_TEST_URI is required to run the tests')
}

if (testUri === process.env.MONGODB_URI) {
    throw new Error('MONGODB_TEST_URI must point to a different database than MONGODB_URI')
}

beforeAll(async () => {
    await mongoose.connect(testUri)
})

// Every test starts with an empty database.
beforeEach(async () => {
    for (const collection of Object.values(mongoose.connection.collections)) {
        await collection.deleteMany({})
    }
})

afterAll(async () => {
    await mongoose.disconnect()
})

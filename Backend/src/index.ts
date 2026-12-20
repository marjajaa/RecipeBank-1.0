import app from './app.js'
import mongoose from 'mongoose'

const PORT = 3001

const start = async () => {
    const MONGODB_URI = process.env.MONGODB_URI

    if (typeof MONGODB_URI !== 'string' || MONGODB_URI.trim() === '') {
        console.error('MONGODB_URI is required')
        process.exit(1)
    }

    try {
        await mongoose.connect(MONGODB_URI)

        app.listen(PORT, () => {
            console.log('Server running on port 3001')
        })

    } catch (error) {
        console.error('Yhteydenmuodostaminen tietokantaan epäonnistui.')
        if (error instanceof Error) {
            console.error(error.message)
        }
        process.exit(1)
    }
}

start()

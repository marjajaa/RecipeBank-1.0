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

        // Express 5 passes a startup error (for example a port that is
        // already in use) to this callback.
        app.listen(PORT, (error) => {
            if (error) {
                console.error(`Palvelimen käynnistys portissa ${PORT} epäonnistui.`)
                console.error(error.message)
                process.exit(1)
            }

            console.log(`Server running on port ${PORT}`)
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

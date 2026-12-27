import { Schema, model } from 'mongoose'

const recipeSchema = new Schema(
    {
        name: { type: String, required: true },
        ingredients: { type: [String], required: true },
        preparationTime: { type: Number, required: true },
        instructions: { type: String, required: true },
    },
    {   timestamps: true,
        toJSON: {
            transform: (document, returnedObject) => {
                const { _id, __v, ...rest } = returnedObject
                return { ...rest, id: _id.toString() }
            },
        },
    }
)

const Recipe = model('Recipe', recipeSchema)

export default Recipe

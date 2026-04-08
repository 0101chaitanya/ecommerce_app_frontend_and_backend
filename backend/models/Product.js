
// mongoose schema for products

const mongoose = require('mongoose')

const ProductSchema = new mongoose.Schema({
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "seller"
    },
    name: String,
    description: String,
    price: Number,
    category: String,
    stock: Number,
    images: [
        {
            type: mongoose.Schema.Types.ObjectId
        }
    ]
}, { timestamps: true })

module.exports = mongoose.model('product', ProductSchema)

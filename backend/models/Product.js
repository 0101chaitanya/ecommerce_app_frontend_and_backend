
// mongoose schema for products

const mongoose = require('mongoose')

const ProductSchema = mongoose.Schema({
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Seller"
    },
    name: String,
    description: String,
    price: Number,
    category: String,
    stock: Number,
    image: [
        {
            type: mongoose.Schema.Types.ObjectId
        }
    ]
}, { timestamps: true })

module.exports = mongoose.model('product', ProductSchema)

const mongoose = require('mongoose')

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    category: { type: String },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    country: { type: String },
    image: { type: String },

    // Seller information
    sellerId: { type: String, default: '' },
    sellerName: { type: String, default: '' },
    sellerEmail: { type: String, default: '' },
    sellerRole: { type: String, default: '' },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Product', productSchema)

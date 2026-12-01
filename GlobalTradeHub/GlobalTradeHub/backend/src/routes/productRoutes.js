
const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const Product = require('../models/Product')

// Authentication middleware
const protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Please login first' })
    }

    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    req.user = decoded
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' })
  }
}

// Test route
router.get('/', (req, res) => {
  res.send('Product API is working!')
})

// Get all products
router.get('/all', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 })
    res.json(products)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to fetch products' })
  }
})

// Add product
router.post('/', protect, async (req, res) => {
  try {
    const userId = req.user.id || req.user._id || req.user.userId

    if (!userId) {
      return res.status(401).json({ message: 'User ID missing in token' })
    }

    const newProduct = await Product.create({
      ...req.body,
      sellerId: String(userId),
      sellerName: req.body.sellerName || req.user.name || '',
      sellerEmail: req.body.sellerEmail || req.user.email || '',
      sellerRole: req.body.sellerRole || req.user.role || '',
    })

    res.status(201).json(newProduct)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to add product' })
  }
})

// Delete product - owner only
router.delete('/:id', protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    const userId = String(req.user.id || req.user._id || req.user.userId)

    if (String(product.sellerId) !== userId) {
      return res.status(403).json({
        message: 'You can only delete your own products',
      })
    }

    await Product.findByIdAndDelete(req.params.id)

    res.json({ message: 'Product deleted successfully' })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to delete product' })
  }
})

// Edit product - owner only
router.put('/:id', protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    const userId = String(req.user.id || req.user._id || req.user.userId)

    if (String(product.sellerId) !== userId) {
      return res.status(403).json({
        message: 'You can only edit your own products',
      })
    }

    const allowedFields = [
      'name',
      'description',
      'category',
      'price',
      'quantity',
      'country',
      'image',
    ]

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field]
      }
    })

    const updatedProduct = await product.save()

    res.json({
      message: 'Product updated successfully',
      product: updatedProduct,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to update product' })
  }
})

module.exports = router

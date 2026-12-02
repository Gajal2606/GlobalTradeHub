
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

// Import routes
const productRoutes = require('./routes/productRoutes')
const inquiryRoutes = require('./routes/inquiryRoutes')
const authRoutes = require('./routes/authRoutes')
const notificationRoutes = require('./routes/notificationRoutes')
const shipmentRoutes = require('./routes/shipmentRoutes')

// Create Express app
const app = express()

// CORS CONFIGURATION
app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      'http://10.14.3.213:5173',
      'http://localhost:5174',
      'http://127.0.0.1:5174',
      'http://10.14.3.213:5174',
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
)

// Middleware
app.use(express.json())

// TEST ROUTE
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Global Trade Hub Backend is Running!',
  })
})

// API ROUTES
app.use('/api/products', productRoutes)
app.use('/api/inquiries', inquiryRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/shipments', shipmentRoutes)

// SERVER CONFIGURATION
const PORT = process.env.PORT || 5000

console.log('Product routes:', typeof productRoutes)
console.log('Inquiry routes:', typeof inquiryRoutes)
console.log('Auth routes:', typeof authRoutes)
console.log('Notification routes:', typeof notificationRoutes)
console.log('Shipment routes:', typeof shipmentRoutes)

// MONGODB CONNECTION
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully')

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on port ${PORT}`)
      console.log(`Local: http://localhost:${PORT}`)
      console.log(`Mobile: http://10.14.3.213:${PORT}`)
    })
  })
  .catch((error) => {
    console.error('MongoDB Connection Error:', error)
  })

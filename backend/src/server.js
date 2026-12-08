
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
const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5174',
  'https://globaltradehub-bm6y.netlify.app',
  process.env.FRONTEND_URL,
].filter(Boolean)

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests without an Origin header
    if (!origin) {
      return callback(null, true)
    }

    // Allow exact registered origins
    if (allowedOrigins.includes(origin)) {
      return callback(null, true)
    }

    // Allow Netlify deploy-preview URLs for this site
    if (
      /^https:\/\/[a-z0-9-]+--globaltradehub-bm6y\.netlify\.app$/.test(origin)
    ) {
      return callback(null, true)
    }

    console.log('Blocked CORS origin:', origin)
    return callback(new Error('Origin not allowed by CORS'))
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))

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

// MONGODB CONNECTION
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully')

    app.listen(PORT, '0.0.0.0', () => {
      console.log('Global Trade Hub Backend Started')
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.error('MongoDB Connection Error:', error)
  })

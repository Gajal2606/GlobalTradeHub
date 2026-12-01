
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

const productRoutes = require('./routes/productRoutes')
const inquiryRoutes = require('./routes/inquiryRoutes')
const authRoutes = require('./routes/authRoutes')
const notificationRoutes = require('./routes/notificationRoutes')

// Check which routes are correctly exported
console.log('Product routes:', typeof productRoutes)
console.log('Inquiry routes:', typeof inquiryRoutes)
console.log('Auth routes:', typeof authRoutes)
console.log('Notification routes:', typeof notificationRoutes)

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Global Trade Hub Backend is Running!')
})

app.use('/api/products', productRoutes)
app.use('/api/inquiries', inquiryRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/notifications', notificationRoutes)

const PORT = process.env.PORT || 5000

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully')

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.error('MongoDB Connection Error:', error.message)
  })

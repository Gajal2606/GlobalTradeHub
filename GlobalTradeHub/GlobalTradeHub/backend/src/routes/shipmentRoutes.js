
const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')

const Shipment = require('../models/Shipment')
const User = require('../models/User')

// Verify login
const auth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ message: 'Login required' })
    }

    req.user = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' })
  }
}

// Admin only
const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access only' })
  }
  next()
}

// CREATE SHIPMENT - Admin
router.post('/', auth, adminOnly, async (req, res) => {
  try {
    const {
      orderId,
      trackingId,
      dealerEmail,
      productName,
      origin,
      destination,
      transportMethod,
      dispatchDate,
      expectedDelivery,
    } = req.body

    if (
      !orderId || !trackingId || !dealerEmail ||
      !productName || !origin || !destination
    ) {
      return res.status(400).json({
        message: 'Please fill all required shipment fields',
      })
    }

    const dealer = await User.findOne({
      email: dealerEmail.trim().toLowerCase(),
      role: 'dealer',
    })

    if (!dealer) {
      return res.status(404).json({
        message: 'Dealer account not found. Check the email and role.',
      })
    }

    const shipment = await Shipment.create({
      orderId,
      trackingId,
      dealer: dealer._id,
      productName,
      origin,
      destination,
      transportMethod,
      dispatchDate,
      expectedDelivery,
    })

    res.status(201).json({
      message: 'Shipment created successfully',
      shipment,
    })
  } catch (error) {
    console.error('Create shipment error:', error)
    res.status(500).json({ message: error.message })
  }
})

// VIEW ALL SHIPMENTS - Admin
router.get('/all', auth, adminOnly, async (req, res) => {
  try {
    const shipments = await Shipment.find()
      .populate('dealer', 'name email companyName')
      .sort({ createdAt: -1 })

    res.json(shipments)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// VIEW OWN SHIPMENTS - Dealer
router.get('/my', auth, async (req, res) => {
  try {
    if (!['dealer', 'buyer'].includes(req.user.role)) {
      return res.status(403).json({
        message: 'Dealer access only',
      })
    }

    const shipments = await Shipment.find({
      dealer: req.user.id,
    }).sort({ createdAt: -1 })

    res.json(shipments)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// UPDATE SHIPMENT STATUS - Admin
router.put('/:id/status', auth, adminOnly, async (req, res) => {
  try {
    const allowedStatuses = [
      'Pending',
      'Dispatched',
      'In Transit',
      'Delivered',
    ]

    const { status } = req.body

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: 'Invalid shipment status',
      })
    }

    const shipment = await Shipment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )

    if (!shipment) {
      return res.status(404).json({
        message: 'Shipment not found',
      })
    }

    res.json({
      message: 'Shipment status updated',
      shipment,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router

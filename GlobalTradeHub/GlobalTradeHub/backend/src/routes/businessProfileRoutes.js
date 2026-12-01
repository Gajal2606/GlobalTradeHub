
const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const BusinessProfile = require('../models/BusinessProfile')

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

// Get own business profile
router.get('/:userId', protect, async (req, res) => {
  try {
    const loggedInUserId = String(
      req.user.id || req.user._id || req.user.userId
    )

    if (loggedInUserId !== req.params.userId) {
      return res.status(403).json({
        message: 'You can only view your own business profile',
      })
    }

    const profile = await BusinessProfile.findOne({
      userId: loggedInUserId,
    })

    if (!profile) {
      return res.status(404).json({ message: 'Business profile not found' })
    }

    res.json(profile)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// Create or update own business profile
router.post('/', protect, async (req, res) => {
  try {
    const userId = String(
      req.user.id || req.user._id || req.user.userId
    )

    if (!userId || userId === 'undefined') {
      return res.status(401).json({ message: 'User ID missing in token' })
    }

    const {
      businessName,
      role,
      email,
      country,
      phone,
      description,
    } = req.body

    if (!businessName || !role || !email || !country) {
      return res.status(400).json({
        message: 'Business name, role, email and country are required',
      })
    }

    const profile = await BusinessProfile.findOneAndUpdate(
      { userId },
      {
        userId,
        businessName,
        role,
        email,
        country,
        phone,
        description,
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    )

    res.status(200).json({
      message: 'Business profile saved successfully!',
      profile,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router

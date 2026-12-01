
const express = require('express')
const router = express.Router()
const Notification = require('../models/Notification')
const jwt = require('jsonwebtoken')

// Authentication middleware
const protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authentication required' })
    }

    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    req.user = decoded
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' })
  }
}

// Get notifications for logged-in user
router.get('/', protect, async (req, res) => {
  try {
    const userId = req.user.id || req.user._id

    const notifications = await Notification.find({ userId })
      .sort({ createdAt: -1 })

    res.json(notifications)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch notifications' })
  }
})

// Mark notification as read
router.patch('/:id/read', protect, async (req, res) => {
  try {
    const userId = req.user.id || req.user._id

    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, userId },
      { isRead: true },
      { new: true }
    )

    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' })
    }

    res.json({
      message: 'Notification marked as read',
      notification,
    })
  } catch (error) {
    res.status(500).json({ message: 'Failed to update notification' })
  }
})

module.exports = router

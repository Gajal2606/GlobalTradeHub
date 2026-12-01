
const express = require('express')
const router = express.Router()
const Inquiry = require('../models/Inquiry')
const Product = require('../models/Product')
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
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' })
  }
}

// Send an inquiry - logged-in buyer
router.post('/', protect, async (req, res) => {
  try {
    const { productId, productName, buyerName, buyerEmail, message } = req.body

    if (!productId || !productName || !buyerName || !buyerEmail || !message) {
      return res.status(400).json({ message: 'All fields are required' })
    }

    const buyerId = String(
      req.user.id || req.user._id || req.user.userId || ''
    )

    if (!buyerId) {
      return res.status(401).json({ message: 'Invalid user token' })
    }

    const inquiry = await Inquiry.create({
      productId,
      productName,
      buyerId,
      buyerName,
      buyerEmail,
      message,
      status: 'Pending',
    })

    res.status(201).json({
      message: 'Inquiry sent successfully',
      inquiry,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to send inquiry' })
  }
})

// Get inquiries received by the logged-in supplier
router.get('/all', protect, async (req, res) => {
  try {
    const userId = String(
      req.user.id || req.user._id || req.user.userId || ''
    )

    if (!userId) {
      return res.status(401).json({ message: 'Invalid user token' })
    }

    const products = await Product.find({ sellerId: userId }).select('_id')
    const productIds = products.map((product) => product._id)

    const inquiries = await Inquiry.find({
      productId: { $in: productIds },
    }).sort({ createdAt: -1 })

    res.json(inquiries)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to fetch inquiries' })
  }
})

// Get inquiries sent by the logged-in buyer
router.get('/my', protect, async (req, res) => {
  try {
    const buyerId = String(
      req.user.id || req.user._id || req.user.userId || ''
    )

    if (!buyerId) {
      return res.status(401).json({ message: 'Invalid user token' })
    }

    const inquiries = await Inquiry.find({ buyerId }).sort({
      createdAt: -1,
    })

    res.json(inquiries)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to fetch your inquiries' })
  }
})

// Update inquiry status - supplier owner only
router.patch('/:id/status', protect, async (req, res) => {
  try {
    const { status } = req.body

    if (!['Pending', 'Accepted', 'Rejected'].includes(status)) {
      return res.status(400).json({
        message: 'Status must be Pending, Accepted or Rejected',
      })
    }

    const inquiry = await Inquiry.findById(req.params.id)

    if (!inquiry) {
      return res.status(404).json({ message: 'Inquiry not found' })
    }

    const userId = String(
      req.user.id || req.user._id || req.user.userId || ''
    )

    const product = await Product.findById(inquiry.productId)

    if (!product) {
      return res.status(404).json({ message: 'Related product not found' })
    }

    if (String(product.sellerId) !== userId) {
      return res.status(403).json({
        message: 'You can only update inquiries for your own products',
      })
    }

    const previousStatus = inquiry.status

    inquiry.status = status
    await inquiry.save()

    // Create notification for buyer when status changes
    if (
      inquiry.buyerId &&
      status !== 'Pending' &&
      status !== previousStatus
    ) {
      const notificationMessage =
        status === 'Accepted'
          ? `Your inquiry for "${inquiry.productName}" has been accepted by the supplier.`
          : `Your inquiry for "${inquiry.productName}" has been rejected by the supplier.`

      await Notification.create({
        userId: inquiry.buyerId,
        inquiryId: inquiry._id,
        message: notificationMessage,
        type: status,
      })
    }

    res.json({
      message: 'Inquiry status updated successfully',
      inquiry,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to update inquiry status' })
  }
})

module.exports = router

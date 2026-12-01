
const express = require('express')
const router = express.Router()
const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// Test route
router.get('/', (req, res) => {
  res.send('Auth API is working!')
})

// Signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, role, companyName, country } = req.body

    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: 'All fields are required' })
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    })

    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
      name,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role,
      companyName,
      country,
    })

    res.status(201).json({
      message: 'Signup successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        companyName: user.companyName,
        country: user.country,
      },
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Signup failed' })
  }
})

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    const user = await User.findOne({
     email: email.toLowerCase().trim(),
    })

    console.log('Login user found:', !!user)

    if (!user) {
    return res.status(400).json({ message: 'Invalid email or password' })
    }

    console.log('Stored password hash exists:', !!user.password)

    const isMatch = await bcrypt.compare(password, user.password)

    console.log('Password matched:', isMatch)

    if (!isMatch) {
    return res.status(400).json({ message: 'Invalid email or password' })
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        companyName: user.companyName,
        country: user.country,
      },
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Login failed' })
  }
})

module.exports = router

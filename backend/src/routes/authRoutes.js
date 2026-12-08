
const express = require('express')
const router = express.Router()

const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const crypto = require('crypto')

// Allowed signup roles
const allowedRoles = [
  'buyer',
  'seller',
  'manufacturer',
  'dealer',
  'distributor',
]

// Auth API test
router.get('/', (req, res) => {
  res.json({ message: 'Auth API is working!' })
})

// ================= SIGNUP =================

router.post('/signup', async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      companyName,
      country,
      phone,
    } = req.body

    if (!name || !email || !password || !role) {
      return res.status(400).json({
        message: 'All required fields must be filled',
      })
    }

    const normalizedRole = String(role).trim().toLowerCase()

    if (!allowedRoles.includes(normalizedRole)) {
      return res.status(400).json({ message: 'Invalid role' })
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must contain at least 8 characters',
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const existingUser = await User.findOne({
      email: normalizedEmail,
    })

    if (existingUser) {
      return res.status(400).json({
        message: 'Email already registered',
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: normalizedRole,
      companyName,
      country,
      phone,
    })

    return res.status(201).json({
      message: 'Registration successful',
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        companyName: newUser.companyName,
        country: newUser.country,
      },
    })
  } catch (error) {
    console.error('Signup error:', error)

    return res.status(500).json({
      message: 'Signup failed',
    })
  }
})

// ================= LOGIN =================

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required',
      })
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    })

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password',
      })
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    )

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: 'Invalid email or password',
      })
    }

    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is missing')
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    return res.json({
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
    console.error('Login error:', error)

    return res.status(500).json({
      message: 'Login failed',
    })
  }
})

// ================= FORGOT PASSWORD =================

router.post('/forgot-password', async (req, res) => {
  try {
    console.log('Forgot password request received')

    const { email } = req.body

    if (!email) {
      return res.status(400).json({
        message: 'Please enter your email address',
      })
    }

    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is missing')

      return res.status(500).json({
        message: 'Email service is not configured',
      })
    }

    const frontendURL =
      process.env.FRONTEND_URL || 'http://localhost:5173'

    const normalizedEmail = email.trim().toLowerCase()

    const user = await User.findOne({
      email: normalizedEmail,
    })

    console.log(
      'Forgot password account found:',
      Boolean(user)
    )

    // Do not reveal whether an account exists
    if (!user) {
      return res.json({
        message:
          'If an account exists with this email, a reset link has been sent.',
      })
    }

    // Generate secure reset token
    const resetToken = crypto.randomBytes(32).toString('hex')

    const hashedToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex')

    user.resetPasswordToken = hashedToken
    user.resetPasswordExpires = new Date(
      Date.now() + 15 * 60 * 1000
    )

    await user.save()

    const resetURL =
      `${frontendURL.replace(/\/$/, '')}/reset-password/${resetToken}`

    console.log('Attempting to send password reset email through Resend')

    // Send email using Resend API
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Global Trade Hub <onboarding@resend.dev>',
        to: [user.email],
        subject: 'Global Trade Hub - Password Reset',
        html: `
          <div style="font-family:Arial,sans-serif;padding:20px;">
            <h2>Global Trade Hub</h2>
            <h3>Password Reset Request</h3>
            <p>Hello ${user.name},</p>
            <p>We received a request to reset your password.</p>
            <p>
              <a href="${resetURL}"
                 style="background:#2563eb;color:white;padding:12px 20px;text-decoration:none;border-radius:8px;">
                Reset Password
              </a>
            </p>
            <p>This link expires in 15 minutes.</p>
            <p>If you did not request this, ignore this email.</p>
            <p>Regards,<br/>Global Trade Hub Team</p>
          </div>
        `,
      }),
    })

    const result = await response.json()

    if (!response.ok) {
      console.error('Resend API error:', result)
      throw new Error(
        `Resend API request failed: ${JSON.stringify(result)}`
      )
    }

    console.log('Password reset email accepted by Resend:', result.id)

    return res.json({
      message:
        'If an account exists with this email, a reset link has been sent.',
    })
  } catch (error) {
    console.error('Forgot password error:', error)

    return res.status(500).json({
      message: 'Unable to send reset email. Please try again later.',
    })
  }
})

// ================= RESET PASSWORD =================

router.post('/reset-password/:token', async (req, res) => {
  try {
    const { token } = req.params
    const { password } = req.body

    if (!token) {
      return res.status(400).json({
        message: 'Reset token is missing',
      })
    }

    if (!password || password.length < 8) {
      return res.status(400).json({
        message: 'Password must contain at least 8 characters',
      })
    }

    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex')

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: new Date() },
    })

    if (!user) {
      return res.status(400).json({
        message: 'Reset link is invalid or has expired. Request a new one.',
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    user.password = hashedPassword
    user.resetPasswordToken = undefined
    user.resetPasswordExpires = undefined

    await user.save()

    return res.status(200).json({
      success: true,
      message: 'Password reset successful. You can now log in.',
    })
  } catch (error) {
    console.error('Reset password error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to reset password. Please try again.',
    })
  }
})

module.exports = router

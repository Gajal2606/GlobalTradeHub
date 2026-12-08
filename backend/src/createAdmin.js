
require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    const email = 'admin@globaltradehub.com'

    const existing = await User.findOne({ email })

    if (existing) {
      console.log('This email already exists.')
      console.log('Existing role:', existing.role)
      return
    }

    const hashedPassword = await bcrypt.hash('Admin@12345', 10)

    await User.create({
      name: 'Global Trade Admin',
      email,
      password: hashedPassword,
      role: 'admin',
    })

    console.log('Admin created successfully!')
    console.log('Email:', email)
    console.log('Password: Admin@12345')

  } catch (error) {
    console.error('Error:', error.message)
  } finally {
    await mongoose.disconnect()
  }
}

createAdmin()

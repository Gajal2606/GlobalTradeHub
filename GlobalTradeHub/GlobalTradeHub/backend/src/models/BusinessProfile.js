const mongoose = require('mongoose')

const businessProfileSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true },
    businessName: { type: String, required: true },
    role: { type: String },
    email: { type: String },
    country: { type: String },
    phone: { type: String },
    description: { type: String },
  },
  { timestamps: true }
)

module.exports = mongoose.model('BusinessProfile', businessProfileSchema)
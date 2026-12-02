
const mongoose = require('mongoose')

const shipmentSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
      trim: true,
    },
    trackingId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    dealer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    productName: {
      type: String,
      required: true,
      trim: true,
    },
    origin: {
      type: String,
      required: true,
    },
    destination: {
      type: String,
      required: true,
    },
    transportMethod: {
      type: String,
      enum: ['Air', 'Sea', 'Road', 'Rail'],
      default: 'Road',
    },
    dispatchDate: {
      type: Date,
    },
    expectedDelivery: {
      type: Date,
    },
    status: {
      type: String,
      enum: ['Pending', 'Dispatched', 'In Transit', 'Delivered'],
      default: 'Pending',
    },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Shipment', shipmentSchema)

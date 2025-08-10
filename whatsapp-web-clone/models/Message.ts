import mongoose from 'mongoose'

const MessageSchema = new mongoose.Schema({
  message_id: {
    type: String,
    required: true,
    unique: true
  },
  wa_id: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    required: true,
    default: Date.now
  },
  type: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['sent', 'delivered', 'read'],
    default: 'sent'
  },
  from_me: {
    type: Boolean,
    default: false
  },
  contact_name: {
    type: String
  }
}, {
  timestamps: true
})

MessageSchema.index({ wa_id: 1, timestamp: -1 })

export default mongoose.models.Message || mongoose.model('Message', MessageSchema)

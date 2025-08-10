const mongoose = require('mongoose')
require('dotenv').config({ path: '.env.local' })

// Connect to MongoDB
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected to MongoDB')
  } catch (error) {
    console.error('MongoDB connection error:', error)
    process.exit(1)
  }
}

// Clear database of all sample data
async function clearDatabase() {
  try {
    await connectDB()
    
    // Clear all messages
    const Message = mongoose.model('Message', new mongoose.Schema({
      message_id: String,
      wa_id: String,
      timestamp: Date,
      type: String,
      message: String,
      status: String,
      from_me: Boolean,
      contact_name: String
    }))
    
    await Message.deleteMany({})
    console.log('✅ Database cleared successfully!')
    console.log('🗑️ All sample conversations and messages have been removed.')
    console.log('📱 Your WhatsApp clone is now back to its original empty state.')
    
  } catch (error) {
    console.error('Error clearing database:', error)
  } finally {
    await mongoose.disconnect()
    console.log('\n🔌 Disconnected from MongoDB')
  }
}

// Run the script
clearDatabase()

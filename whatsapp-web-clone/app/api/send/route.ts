import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Message from '@/models/Message'

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const { wa_id, message, type = 'text' } = await request.json()

    if (!wa_id || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const messageData = {
      message_id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      wa_id,
      timestamp: new Date(),
      type,
      message,
      status: 'sent',
      from_me: true
    }

    const newMessage = await Message.create(messageData)

    // Simulate status updates
    setTimeout(async () => {
      await Message.findByIdAndUpdate(newMessage._id, { status: 'delivered' })
    }, 1000)

    setTimeout(async () => {
      await Message.findByIdAndUpdate(newMessage._id, { status: 'read' })
    }, 3000)

    return NextResponse.json(newMessage)
  } catch (error) {
    console.error('Error sending message:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

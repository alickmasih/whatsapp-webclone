import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Message from '@/models/Message'

export async function GET(
  request: NextRequest,
  { params }: { params: { wa_id: string } }
) {
  try {
    await connectDB()

    const messages = await Message.find({ wa_id: params.wa_id })
      .sort({ timestamp: 1 })
      .lean()

    // Mark messages as read
    await Message.updateMany(
      { wa_id: params.wa_id, from_me: false },
      { status: 'read' }
    )

    return NextResponse.json(messages)
  } catch (error) {
    console.error('Error fetching messages:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

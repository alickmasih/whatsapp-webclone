import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Message from '@/models/Message'

export async function GET() {
  try {
    await connectDB()

    // Aggregate conversations by wa_id
    const conversations = await Message.aggregate([
      {
        $sort: { timestamp: -1 }
      },
      {
        $group: {
          _id: '$wa_id',
          lastMessage: { $first: '$message' },
          lastMessageTime: { $first: '$timestamp' },
          name: { $first: '$contact_name' },
          unreadCount: {
            $sum: {
              $cond: [
                { $and: [{ $eq: ['$from_me', false] }, { $ne: ['$status', 'read'] }] },
                1,
                0
              ]
            }
          }
        }
      },
      {
        $project: {
          wa_id: '$_id',
          name: '$name',
          lastMessage: 1,
          lastMessageTime: 1,
          unreadCount: 1,
          _id: 0
        }
      },
      {
        $sort: { lastMessageTime: -1 }
      }
    ])

    return NextResponse.json(conversations)
  } catch (error) {
    console.error('Error fetching conversations:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

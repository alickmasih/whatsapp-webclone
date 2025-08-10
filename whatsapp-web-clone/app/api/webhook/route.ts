import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Message from '@/models/Message'
import type { WebhookPayload } from '@/types'

export async function POST(request: NextRequest) {
  try {
    await connectDB()
    
    const payload: WebhookPayload = await request.json()
    console.log('Received webhook payload:', JSON.stringify(payload, null, 2))

    if (!payload.entry || !payload.entry[0]?.changes) {
      return NextResponse.json({ error: 'Invalid payload structure' }, { status: 400 })
    }

    const changes = payload.entry[0].changes[0]
    const value = changes?.value

    if (!value) {
      return NextResponse.json({ error: 'No value in payload' }, { status: 400 })
    }

    // Process incoming messages
    if (value.messages) {
      for (const msg of value.messages) {
        let messageContent = ''
        
        switch (msg.type) {
          case 'text':
            messageContent = msg.text?.body || ''
            break
          case 'image':
            messageContent = msg.image?.caption || '[Image]'
            break
          case 'audio':
            messageContent = '[Audio]'
            break
          case 'document':
            messageContent = `[Document: ${msg.document?.filename || 'file'}]`
            break
          default:
            messageContent = `[${msg.type}]`
        }

        // Get contact name if available
        const contact = value.contacts?.find(c => c.wa_id === msg.from)
        const contactName = contact?.profile?.name

        const messageData = {
          message_id: msg.id,
          wa_id: msg.from,
          timestamp: new Date(parseInt(msg.timestamp) * 1000),
          type: msg.type,
          message: messageContent,
          status: 'delivered',
          from_me: false,
          contact_name: contactName
        }

        try {
          await Message.findOneAndUpdate(
            { message_id: msg.id },
            messageData,
            { upsert: true, new: true }
          )
          console.log('Message saved:', msg.id)
        } catch (error) {
          console.error('Error saving message:', error)
        }
      }
    }

    // Process status updates
    if (value.statuses) {
      for (const status of value.statuses) {
        try {
          const result = await Message.findOneAndUpdate(
            { message_id: status.id },
            { status: status.status },
            { new: true }
          )
          
          if (result) {
            console.log('Status updated:', status.id, status.status)
          }
        } catch (error) {
          console.error('Error updating status:', error)
        }
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Webhook processing error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

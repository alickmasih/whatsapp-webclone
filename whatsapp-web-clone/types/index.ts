export interface Message {
  _id?: string
  message_id: string
  wa_id: string
  timestamp: Date | string
  type: string
  message: string
  status: 'sent' | 'delivered' | 'read'
  from_me?: boolean
  contact_name?: string
}

export interface Conversation {
  wa_id: string
  name?: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
}

export interface WebhookPayload {
  entry?: Array<{
    changes?: Array<{
      value?: {
        messages?: Array<{
          id: string
          from: string
          timestamp: string
          type: string
          text?: { body: string }
          image?: { id: string; caption?: string }
          audio?: { id: string }
          document?: { id: string; filename?: string }
        }>
        statuses?: Array<{
          id: string
          status: string
          timestamp: string
          recipient_id: string
        }>
        contacts?: Array<{
          profile: { name: string }
          wa_id: string
        }>
      }
    }>
  }>
}

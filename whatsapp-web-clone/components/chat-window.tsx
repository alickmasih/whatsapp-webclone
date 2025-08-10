import { useState, useRef, useEffect } from 'react'
import { ArrowLeft, Send, Smile, Paperclip, MoreVertical, Phone, Video } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import type { Conversation, Message } from '@/types'

interface ChatWindowProps {
  conversation?: Conversation
  messages: Message[]
  onSendMessage: (content: string) => void
  onBack?: () => void
  isMobile?: boolean
}

export function ChatWindow({ 
  conversation, 
  messages, 
  onSendMessage, 
  onBack, 
  isMobile = false 
}: ChatWindowProps) {
  const [newMessage, setNewMessage] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim())
      setNewMessage('')
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const formatMessageTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return '✓'
      case 'delivered':
        return '✓✓'
      case 'read':
        return '✓✓'
      default:
        return '○'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'read':
        return 'text-blue-500'
      case 'delivered':
        return 'text-gray-500'
      case 'sent':
        return 'text-gray-400'
      default:
        return 'text-gray-300'
    }
  }

  if (!conversation) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-50">
        <p className="text-gray-500">Select a conversation to start chatting</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-gray-100 p-4 border-b border-gray-200 flex items-center">
        {isMobile && (
          <button
            onClick={onBack}
            className="mr-3 p-1 hover:bg-gray-200 rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        
        <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-white font-medium mr-3">
          {getInitials(conversation.name || conversation.wa_id)}
        </div>
        
        <div className="flex-1">
          <h2 className="font-medium text-gray-900">
            {conversation.name || conversation.wa_id}
          </h2>
          <p className="text-sm text-gray-500">
            {conversation.wa_id}
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-gray-200 rounded-full">
            <Video className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-200 rounded-full">
            <Phone className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-200 rounded-full">
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((message, index) => {
            const isOutgoing = message.type === 'outgoing' || message.from_me
            const showDate = index === 0 || 
              new Date(message.timestamp).toDateString() !== 
              new Date(messages[index - 1].timestamp).toDateString()

            return (
              <div key={message.message_id || index}>
                {showDate && (
                  <div className="flex justify-center mb-4">
                    <span className="bg-white px-3 py-1 rounded-full text-xs text-gray-500 shadow-sm">
                      {new Date(message.timestamp).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                )}
                
                <div className={`flex ${isOutgoing ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      isOutgoing
                        ? 'bg-green-500 text-white'
                        : 'bg-white text-gray-900 shadow-sm'
                    }`}
                  >
                    <p className="text-sm">{message.message}</p>
                    <div className={`flex items-center justify-end mt-1 space-x-1 ${
                      isOutgoing ? 'text-green-100' : 'text-gray-500'
                    }`}>
                      <span className="text-xs">
                        {formatMessageTime(message.timestamp)}
                      </span>
                      {isOutgoing && (
                        <span className={`text-xs ${getStatusColor(message.status)}`}>
                          {getStatusIcon(message.status)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="bg-gray-100 p-4 border-t border-gray-200">
        <form onSubmit={handleSend} className="flex items-center space-x-2">
          <button
            type="button"
            className="p-2 hover:bg-gray-200 rounded-full"
          >
            <Smile className="w-5 h-5 text-gray-600" />
          </button>
          
          <button
            type="button"
            className="p-2 hover:bg-gray-200 rounded-full"
          >
            <Paperclip className="w-5 h-5 text-gray-600" />
          </button>
          
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message"
            className="flex-1 px-4 py-2 bg-white rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="p-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 rounded-full transition-colors"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </form>
      </div>
    </div>
  )
}

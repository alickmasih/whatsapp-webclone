'use client'

import { useState, useEffect } from 'react'
import { ConversationList } from '@/components/conversation-list'
import { ChatWindow } from '@/components/chat-window'
import { useSocket } from '@/hooks/use-socket'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { ErrorBoundary } from '@/components/error-boundary'
import type { Conversation, Message } from '@/types'

export default function WhatsAppClone() {
  const { isLoggedIn, logout, isLoading: authLoading } = useAuth()
  const router = useRouter()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [showChat, setShowChat] = useState(false)

  const socket = useSocket()

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      router.push('/login')
    }
  }, [isLoggedIn, authLoading, router])

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (isLoggedIn && !authLoading) {
      fetchConversations()
    }
  }, [isLoggedIn, authLoading])

  useEffect(() => {
    if (!socket) return

    socket.on('new_message', (message: Message) => {
      if (selectedConversation === message.wa_id) {
        setMessages(prev => [...prev, message])
      }
      fetchConversations() // Update conversation list
    })

    socket.on('message_status_update', (update: { message_id: string; status: string }) => {
      setMessages(prev => 
        prev.map(msg => 
          msg.message_id === update.message_id 
            ? { ...msg, status: update.status }
            : msg
        )
      )
    })

    return () => {
      socket.off('new_message')
      socket.off('message_status_update')
    }
  }, [socket, selectedConversation])

  const fetchConversations = async () => {
    try {
      const response = await fetch('/api/conversations')
      const data = await response.json()
      setConversations(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error fetching conversations:', error)
      setConversations([])
    } finally {
      setLoading(false)
    }
  }

  const fetchMessages = async (waId: string) => {
    try {
      const response = await fetch(`/api/conversations/${waId}`)
      const data = await response.json()
      setMessages(data)
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }

  const handleConversationSelect = (waId: string) => {
    setSelectedConversation(waId)
    fetchMessages(waId)
    if (isMobile) {
      setShowChat(true)
    }
  }

  const handleBackToList = () => {
    setShowChat(false)
    setSelectedConversation(null)
  }

  const handleSendMessage = async (content: string) => {
    if (!selectedConversation) return

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          wa_id: selectedConversation,
          message: content,
          type: 'text'
        }),
      })

      if (response.ok) {
        const newMessage = await response.json()
        setMessages(prev => [...prev, newMessage])
        fetchConversations() // Update conversation list
      }
    } catch (error) {
      console.error('Error sending message:', error)
    }
  }

  // Show loading spinner while auth is loading
  if (authLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500"></div>
      </div>
    )
  }

  // Show loading spinner while checking authentication
  if (!isLoggedIn) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500"></div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500"></div>
      </div>
    )
  }

  return (
    <ErrorBoundary>
      <div className="flex h-screen bg-gray-100">
        {/* Desktop Layout */}
        <div className="hidden md:flex w-full">
          <div className="w-1/3 border-r border-gray-300">
            <ConversationList
              conversations={conversations}
              selectedConversation={selectedConversation}
              onConversationSelect={handleConversationSelect}
            />
          </div>
          <div className="flex-1">
            {selectedConversation ? (
              <ChatWindow
                conversation={conversations.find(c => c.wa_id === selectedConversation)}
                messages={messages}
                onSendMessage={handleSendMessage}
              />
            ) : (
              <div className="flex items-center justify-center h-full bg-gray-50">
                <div className="text-center">
                  <div className="w-64 h-64 mx-auto mb-8 opacity-20">
                    <svg viewBox="0 0 303 172" className="w-full h-full">
                      <path fill="#DDD" d="M229.565 160.229c-6.429-6.429-16.865-6.429-23.294 0l-15.714 15.714-15.714-15.714c-6.429-6.429-16.865-6.429-23.294 0s-6.429 16.865 0 23.294L167.263 199.237c6.429 6.429 16.865 6.429 23.294 0l15.714-15.714 15.714 15.714c6.429 6.429 16.865 6.429 23.294 0s6.429-16.865 0-23.294l-15.714-15.714z"/>
                    </svg>
                  </div>
                  <h2 className="text-2xl font-light text-gray-500 mb-2">WhatsApp Web</h2>
                  <p className="text-gray-400">Select a chat to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden w-full">
          {!showChat ? (
            <ConversationList
              conversations={conversations}
              selectedConversation={selectedConversation}
              onConversationSelect={handleConversationSelect}
            />
          ) : (
            <ChatWindow
              conversation={conversations.find(c => c.wa_id === selectedConversation)}
              messages={messages}
              onSendMessage={handleSendMessage}
              onBack={handleBackToList}
              isMobile={true}
            />
          )}
        </div>
      </div>
    </ErrorBoundary>
  )
}

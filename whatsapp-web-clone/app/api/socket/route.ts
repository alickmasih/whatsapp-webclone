import { NextRequest, NextResponse } from 'next/server'
import { Server as NetServer } from 'http'
import { Server as SocketIOServer } from 'socket.io'

export const dynamic = 'force-dynamic'

const ioHandler = (req: NextRequest, res: any) => {
  if (!res.socket.server.io) {
    console.log('Setting up Socket.IO server...')
    
    const httpServer: NetServer = res.socket.server as any
    const io = new SocketIOServer(httpServer, {
      path: '/api/socket',
      addTrailingSlash: false,
      cors: {
        origin: process.env.NODE_ENV === 'production' ? process.env.NEXT_PUBLIC_SITE_URL : "*",
        methods: ["GET", "POST"]
      }
    })

    io.on('connection', (socket) => {
      console.log('Client connected:', socket.id)
      
      socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id)
      })
    })

    res.socket.server.io = io
  }
  
  res.end()
}

export { ioHandler as GET, ioHandler as POST }

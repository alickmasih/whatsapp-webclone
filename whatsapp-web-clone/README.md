# WhatsApp Web Clone

A modern WhatsApp Web-like interface built with Next.js, TypeScript, and Tailwind CSS. This application provides a real-time messaging interface with webhook support for processing WhatsApp Business API messages.

## Features

- 🚀 Real-time messaging with Socket.IO
- 📱 Responsive design (mobile & desktop)
- 💬 WhatsApp-like UI/UX
- 🔄 Webhook integration for message processing
- 📊 Message status tracking (sent, delivered, read)
- 🎨 Modern UI with Tailwind CSS
- 🔧 TypeScript for type safety
- 🗄️ MongoDB for data persistence
- 🔐 User authentication system
- 📝 Login/Signup with OTP verification
- 🌍 Country selection with full names

## Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **MongoDB** (v5 or higher)
- **pnpm** (recommended) or npm

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```bash
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/whatsapp

# Next.js Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Socket.IO Configuration (optional - will default to localhost:3000)
NEXT_PUBLIC_SOCKET_URL=http://localhost:3000

# WhatsApp Business API Configuration (if integrating with real WhatsApp)
WHATSAPP_ACCESS_TOKEN=your_whatsapp_access_token_here
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id_here
WHATSAPP_VERIFY_TOKEN=your_webhook_verify_token_here

# Environment
NODE_ENV=development
```

### Required Environment Variables

- `MONGODB_URI`: MongoDB connection string (required)
- `NEXT_PUBLIC_SITE_URL`: Your site URL for production (optional for development)

### Optional Environment Variables

- `NEXT_PUBLIC_SOCKET_URL`: Custom Socket.IO server URL
- `WHATSAPP_ACCESS_TOKEN`: WhatsApp Business API access token
- `WHATSAPP_PHONE_NUMBER_ID`: WhatsApp phone number ID
- `WHATSAPP_VERIFY_TOKEN`: Webhook verification token

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd whatsapp-web-clone
```

### 2. Install Dependencies

```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install
```

### 3. Set Up Environment Variables

```bash
# Copy the example environment file
cp env.example .env.local

# Edit the .env.local file with your configuration
```

### 4. Set Up MongoDB

Make sure MongoDB is running on your system:

```bash
# Start MongoDB (if not running as a service)
mongod

# Or if using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 5. Run the Development Server

```bash
# Using pnpm
pnpm dev

# Or using npm
npm run dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
whatsapp-web-clone/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── conversations/ # Conversation endpoints
│   │   ├── send/         # Message sending endpoint
│   │   ├── socket/       # Socket.IO endpoint
│   │   └── webhook/      # Webhook processing endpoint
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page
├── components/           # React components
│   ├── chat-window.tsx   # Chat interface
│   ├── conversation-list.tsx # Conversation list
│   └── ui/              # UI components
├── hooks/               # Custom React hooks
├── lib/                 # Utility libraries
├── models/              # MongoDB models
├── styles/              # Global styles
├── types/               # TypeScript type definitions
└── scripts/             # Utility scripts
```

## API Endpoints

### Conversations
- `GET /api/conversations` - Get all conversations
- `GET /api/conversations/[wa_id]` - Get messages for a specific conversation

### Messaging
- `POST /api/send` - Send a new message

### Webhooks
- `POST /api/webhook` - Process incoming webhook payloads

### Socket.IO
- `GET/POST /api/socket` - Socket.IO connection endpoint

## Interactive Features

### Authentication System

- **Login Page**: `/login` - Sign in with phone/email + OTP
- **Signup Page**: `/signup` - Create account with name, country, phone, email
- **Country Selection**: Full country names with flags
- **OTP Verification**: Simulated OTP flow for testing

### How to Use

1. **Start the app**: `npm run dev`
2. **Login/Signup**: Use the authentication pages
3. **Experience the interface**: Navigate through the WhatsApp-like interface
4. **Test authentication**: Try the login and signup flows

## Webhook Integration

The application includes webhook support for processing WhatsApp Business API messages. To test webhooks locally:

1. Use a tool like ngrok to expose your local server
2. Configure your webhook URL in WhatsApp Business API
3. Send test messages to trigger webhooks

### Processing Webhook Files

Use the included script to process webhook JSON files:

```bash
# Place JSON files in a 'webhooks' folder
mkdir webhooks
# Add your webhook JSON files to the webhooks folder

# Run the processing script
node scripts/process-webhooks.js
```

## Development

### Available Scripts

```bash
# Development
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint

# Database
# Make sure MongoDB is running before starting the app
```

### Code Style

The project uses:
- **TypeScript** for type safety
- **ESLint** for code linting
- **Prettier** for code formatting
- **Tailwind CSS** for styling

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

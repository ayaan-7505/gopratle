import dotenv from 'dotenv'
import express, { Express } from 'express'
import cors from 'cors'
import { connectDB } from './config/database'

dotenv.config()
import { errorHandler, requestLogger, notFound } from './middlewares/errorHandler'
import requirementsRouter from './routes/requirements'

const app: Express = express()

// Environment variables
const PORT = process.env.PORT || 5000
const NODE_ENV = process.env.NODE_ENV || 'development'

// CORS configuration
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200,
}

// Middleware
app.use(cors(corsOptions))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(requestLogger)

// Health check endpoint
app.get('/health', (_req, res) => {
  res.json({ status: 'OK', message: 'Server is running' })
})

// API Routes
app.use('/api/requirements', requirementsRouter)

// 404 handler
app.use(notFound)

// Error handler (must be last)
app.use(errorHandler)

// Initialize server
const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB()

    // Start Express server
    app.listen(PORT, () => {
      console.log(`====================================`)
      console.log(`✓ Server running on port ${PORT}`)
      console.log(`✓ Environment: ${NODE_ENV}`)
      console.log(`✓ CORS origin: ${corsOptions.origin}`)
      console.log(`====================================`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\nShutting down gracefully...')
  process.exit(0)
})

export default app

// Start server if this is the main module
if (require.main === module) {
  startServer()
}

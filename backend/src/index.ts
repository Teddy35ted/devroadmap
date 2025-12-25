import express, { Application } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import dotenv from 'dotenv'
import rateLimit from 'express-rate-limit'

// Import routes
import authRoutes from './routes/auth.routes'
import projectsRoutes from './routes/projects'
import aiRoutes from './routes/ai'
import roadmapsRoutes from './routes/roadmaps'

// Import middlewares
import { errorHandler } from './middlewares/errorHandler'

// Import services
import { DatabaseInitService } from './services/databaseInitService'

// Load environment variables
dotenv.config()

const app: Application = express()
const PORT = process.env.PORT || 5000

// Security middlewares
app.use(helmet())
app.use(compression())

// CORS configuration
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000']
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
)

// Body parser
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'),
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
  message: 'Trop de requêtes depuis cette IP, veuillez réessayer plus tard.',
})
app.use(limiter)

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/projects', projectsRoutes)
app.use('/api/ai', aiRoutes)
app.use('/api/roadmaps', roadmapsRoutes)

// Error handling middleware
app.use(errorHandler)

// Initialize Firestore collections
async function initializeDatabase() {
  try {
    await DatabaseInitService.initializeCollections()
    DatabaseInitService.displayRecommendedIndexes()
  } catch (error) {
    console.error("❌ Erreur lors de l'initialisation de la base de données:", error)
  }
}

// Start server
app.listen(PORT, async () => {
  console.log(`🚀 Server is running on port ${PORT}`)
  console.log(`📝 Environment: ${process.env.NODE_ENV}`)

  // Initialize database
  await initializeDatabase()
})

export default app

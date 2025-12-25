import { Request, Response, NextFunction } from 'express'

/**
 * Middleware de gestion centralisée des erreurs
 */
export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('❌ Erreur:', error)

  // Erreurs personnalisées
  if (error.message === 'Insufficient AI credits') {
    res.status(402).json({
      success: false,
      error: 'Insufficient AI credits',
      message: "You don't have enough AI credits to perform this action",
    })
    return
  }

  if (error.message === 'Unauthorized: Not the project owner') {
    res.status(403).json({
      success: false,
      error: 'Forbidden',
      message: "You don't have permission to perform this action",
    })
    return
  }

  if (error.message.includes('not found')) {
    res.status(404).json({
      success: false,
      error: 'Not found',
      message: error.message,
    })
    return
  }

  // Erreur générique
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message:
      process.env.NODE_ENV === 'development' ? error.message : 'An unexpected error occurred',
  })
}

/**
 * Middleware pour les routes non trouvées
 */
export const notFound = (req: Request, res: Response): void => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    path: req.path,
  })
}

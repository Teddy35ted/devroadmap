import { Request, Response, NextFunction } from 'express'
import authService from '../services/authService'
import { User } from '../types'

// Extension du type Request pour inclure l'utilisateur
declare global {
  namespace Express {
    interface Request {
      user?: User
    }
  }
}

/**
 * Middleware d'authentification Firebase
 * Vérifie le token JWT dans les headers Authorization
 */
export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({
        success: false,
        error: 'Missing or invalid authorization header',
      })
      return
    }

    const token = authHeader.split('Bearer ')[1]

    if (!token) {
      res.status(401).json({
        success: false,
        error: 'No token provided',
      })
      return
    }

    // Vérifier le token avec Firebase
    const user = await authService.verifyToken(token)

    // Attacher l'utilisateur à la requête
    req.user = user

    next()
  } catch (error) {
    console.error("❌ Erreur d'authentification:", error)
    res.status(401).json({
      success: false,
      error: 'Invalid or expired token',
    })
  }
}

/**
 * Middleware optionnel d'authentification
 * N'échoue pas si le token est absent, mais l'ajoute si présent
 */
export const optionalAuthenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split('Bearer ')[1]

      if (token) {
        try {
          const user = await authService.verifyToken(token)
          req.user = user
        } catch (error) {
          // Ignorer les erreurs de token en mode optionnel
          console.log('⚠️ Token invalide (mode optionnel)')
        }
      }
    }

    next()
  } catch (error) {
    next()
  }
}

/**
 * Middleware pour vérifier que l'utilisateur a des crédits AI
 */
export const requireAICredits = (creditsRequired: number = 1) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'Authentication required',
      })
      return
    }

    if (!req.user.isPremium && req.user.aiCredits < creditsRequired) {
      res.status(402).json({
        success: false,
        error: 'Insufficient AI credits',
        requiredCredits: creditsRequired,
        availableCredits: req.user.aiCredits,
      })
      return
    }

    next()
  }
}

/**
 * Middleware pour vérifier le statut premium
 */
export const requirePremium = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.user) {
    res.status(401).json({
      success: false,
      error: 'Authentication required',
    })
    return
  }

  if (!req.user.isPremium) {
    res.status(403).json({
      success: false,
      error: 'Premium subscription required',
    })
    return
  }

  next()
}

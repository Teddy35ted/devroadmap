import { Request, Response, NextFunction } from 'express'
import { auth } from '../config/firebase'
import { AppError } from './errorHandler'

export interface AuthRequest extends Request {
  user?: {
    uid: string
    email: string
    displayName: string | null
    photoURL: string | null
    aiCredits: number
    isPremium: boolean
  }
}

export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError("Token d'authentification manquant", 401)
    }

    const token = authHeader.split('Bearer ')[1]

    try {
      const decodedToken = await auth.verifyIdToken(token)

      // Récupérer les données complètes de l'utilisateur depuis Firestore
      const { db } = await import('../config/firebase')
      const userDoc = await db.collection('users').doc(decodedToken.uid).get()

      if (!userDoc.exists) {
        throw new AppError('Utilisateur non trouvé', 404)
      }

      const userData = userDoc.data()

      req.user = {
        uid: decodedToken.uid,
        email: userData?.email || decodedToken.email || '',
        displayName: userData?.displayName || null,
        photoURL: userData?.photoURL || null,
        aiCredits: userData?.aiCredits || 0,
        isPremium: userData?.isPremium || false,
      }
      next()
    } catch (error) {
      throw new AppError('Token invalide ou expiré', 401)
    }
  } catch (error) {
    next(error)
  }
}

import { auth } from '../config/firebase'
import { db } from '../config/firebase'
import { User } from '../types'

class AuthService {
  /**
   * Crée ou met à jour un utilisateur dans Firestore après authentification
   */
  async createOrUpdateUser(firebaseUser: {
    uid: string
    email: string | null
    displayName: string | null
    photoURL: string | null
    firstName?: string | null
    lastName?: string | null
    specialty?: 'Frontend' | 'Backend' | 'Fullstack' | 'DevOps' | 'Mobile' | null
    birthDate?: Date | null
    bio?: string | null
    location?: string | null
    phone?: string | null
    linkedin?: string | null
    github?: string | null
  }): Promise<User> {
    try {
      const userRef = db.collection('users').doc(firebaseUser.uid)
      const userDoc = await userRef.get()

      const now = new Date()

      if (!userDoc.exists) {
        // Nouvel utilisateur
        const newUser: User = {
          uid: firebaseUser.uid,
          email: firebaseUser.email || '',
          displayName: firebaseUser.displayName || null,
          photoURL: firebaseUser.photoURL || null,
          firstName: firebaseUser.firstName || null,
          lastName: firebaseUser.lastName || null,
          specialty: firebaseUser.specialty || null,
          birthDate: firebaseUser.birthDate || null,
          bio: firebaseUser.bio || null,
          location: firebaseUser.location || null,
          phone: firebaseUser.phone || null,
          linkedin: firebaseUser.linkedin || null,
          github: firebaseUser.github || null,
          aiCredits: 10, // Crédits gratuits de démarrage
          isPremium: false,
          createdAt: now,
          lastLogin: now,
        }

        await userRef.set(newUser)
        console.log(`✅ Nouvel utilisateur créé: ${firebaseUser.uid}`)
        return newUser
      } else {
        // Utilisateur existant - mise à jour du lastLogin et des infos optionnelles
        const updateData: Partial<User> = {
          lastLogin: now,
          displayName: firebaseUser.displayName || null,
          photoURL: firebaseUser.photoURL || null,
        }

        if (firebaseUser.firstName !== undefined) updateData.firstName = firebaseUser.firstName
        if (firebaseUser.lastName !== undefined) updateData.lastName = firebaseUser.lastName
        if (firebaseUser.specialty !== undefined) updateData.specialty = firebaseUser.specialty
        if (firebaseUser.birthDate !== undefined) updateData.birthDate = firebaseUser.birthDate
        if (firebaseUser.bio !== undefined) updateData.bio = firebaseUser.bio
        if (firebaseUser.location !== undefined) updateData.location = firebaseUser.location
        if (firebaseUser.phone !== undefined) updateData.phone = firebaseUser.phone
        if (firebaseUser.linkedin !== undefined) updateData.linkedin = firebaseUser.linkedin
        if (firebaseUser.github !== undefined) updateData.github = firebaseUser.github

        await userRef.update(updateData)

        const userData = userDoc.data() as User
        console.log(`✅ Utilisateur connecté: ${firebaseUser.uid}`)
        return {
          ...userData,
          ...updateData,
        }
      }
    } catch (error) {
      console.error("❌ Erreur lors de la création/mise à jour de l'utilisateur:", error)
      throw new Error('Failed to create or update user')
    }
  }

  /**
   * Vérifie le token Firebase et retourne l'utilisateur
   */
  async verifyToken(token: string): Promise<User> {
    try {
      const decodedToken = await auth.verifyIdToken(token)
      const userRef = db.collection('users').doc(decodedToken.uid)
      const userDoc = await userRef.get()

      if (!userDoc.exists) {
        // L'utilisateur n'existe pas encore dans Firestore, on le crée
        console.log('⚠️ Utilisateur Firebase trouvé mais pas dans Firestore, création...')
        const now = new Date()
        const newUser: User = {
          uid: decodedToken.uid,
          email: decodedToken.email || '',
          displayName: decodedToken.name || null,
          photoURL: decodedToken.picture || null,
          aiCredits: 10,
          isPremium: false,
          createdAt: now,
          lastLogin: now,
        }
        await userRef.set(newUser)
        return newUser
      }

      return userDoc.data() as User
    } catch (error) {
      console.error('❌ Erreur lors de la vérification du token:', error)
      throw new Error('Invalid or expired token')
    }
  }

  /**
   * Récupère un utilisateur par son ID
   */
  async getUserById(uid: string): Promise<User | null> {
    try {
      const userDoc = await db.collection('users').doc(uid).get()

      if (!userDoc.exists) {
        return null
      }

      return userDoc.data() as User
    } catch (error) {
      console.error("❌ Erreur lors de la récupération de l'utilisateur:", error)
      throw new Error('Failed to get user')
    }
  }

  /**
   * Consomme des crédits AI pour un utilisateur
   */
  async consumeAICredits(uid: string, credits: number): Promise<boolean> {
    try {
      const userRef = db.collection('users').doc(uid)
      const userDoc = await userRef.get()

      if (!userDoc.exists) {
        throw new Error('User not found')
      }

      const user = userDoc.data() as User

      if (user.aiCredits < credits && !user.isPremium) {
        return false // Pas assez de crédits
      }

      // Les utilisateurs premium ont des crédits illimités
      if (!user.isPremium) {
        await userRef.update({
          aiCredits: user.aiCredits - credits,
        })
      }

      return true
    } catch (error) {
      console.error('❌ Erreur lors de la consommation des crédits:', error)
      throw new Error('Failed to consume AI credits')
    }
  }

  /**
   * Ajoute des crédits AI à un utilisateur
   */
  async addAICredits(uid: string, credits: number): Promise<void> {
    try {
      const userRef = db.collection('users').doc(uid)
      const userDoc = await userRef.get()

      if (!userDoc.exists) {
        throw new Error('User not found')
      }

      const user = userDoc.data() as User
      await userRef.update({
        aiCredits: user.aiCredits + credits,
      })

      console.log(`✅ ${credits} crédits ajoutés à l'utilisateur ${uid}`)
    } catch (error) {
      console.error("❌ Erreur lors de l'ajout de crédits:", error)
      throw new Error('Failed to add AI credits')
    }
  }

  /**
   * Active ou désactive le statut premium
   */
  async updatePremiumStatus(uid: string, isPremium: boolean): Promise<void> {
    try {
      await db.collection('users').doc(uid).update({
        isPremium,
      })

      console.log(`✅ Statut premium mis à jour pour ${uid}: ${isPremium}`)
    } catch (error) {
      console.error('❌ Erreur lors de la mise à jour du statut premium:', error)
      throw new Error('Failed to update premium status')
    }
  }

  /**
   * Met à jour les informations d'un utilisateur
   */
  async updateUser(uid: string, updateData: Partial<User>): Promise<void> {
    try {
      const userRef = db.collection('users').doc(uid)
      await userRef.update(updateData)
      console.log(`✅ Utilisateur ${uid} mis à jour`)
    } catch (error) {
      console.error("❌ Erreur lors de la mise à jour de l'utilisateur:", error)
      throw new Error('Failed to update user')
    }
  }
}

export default new AuthService()

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser,
  updateProfile,
} from 'firebase/auth'
import { auth } from '@/lib/firebase'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

export interface User {
  uid: string
  email: string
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
  aiCredits: number
  createdAt: Date
  lastLogin: Date
  lastLogout?: Date | null
}

class AuthService {
  /**
   * Inscription avec email et mot de passe
   */
  async signUpWithEmail(
    email: string,
    password: string,
    displayName: string,
    additionalData?: {
      firstName?: string
      lastName?: string
      specialty?: 'Frontend' | 'Backend' | 'Fullstack' | 'DevOps' | 'Mobile'
      birthDate?: Date
      bio?: string
      location?: string
      phone?: string
      linkedin?: string
      github?: string
    }
  ): Promise<User> {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)

      // Mettre à jour le profil
      await updateProfile(userCredential.user, { displayName })

      // Enregistrer dans notre backend
      const token = await userCredential.user.getIdToken()
      const user = await this.registerUserInBackend(userCredential.user, token, additionalData)

      return user
    } catch (error: any) {
      console.error("❌ Erreur lors de l'inscription:", error)
      throw new Error(this.getAuthErrorMessage(error.code))
    }
  }

  /**
   * Connexion avec email et mot de passe
   */
  async signInWithEmail(email: string, password: string): Promise<User> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)

      // Enregistrer/mettre à jour dans notre backend
      const token = await userCredential.user.getIdToken()
      const user = await this.registerUserInBackend(userCredential.user, token)

      return user
    } catch (error: any) {
      console.error('❌ Erreur lors de la connexion:', error)
      throw new Error(this.getAuthErrorMessage(error.code))
    }
  }

  /**
   * Connexion avec Google
   */
  async signInWithGoogle(): Promise<User> {
    try {
      const provider = new GoogleAuthProvider()
      const userCredential = await signInWithPopup(auth, provider)

      // Enregistrer/mettre à jour dans notre backend
      const token = await userCredential.user.getIdToken()
      const user = await this.registerUserInBackend(userCredential.user, token)

      return user
    } catch (error: any) {
      console.error('❌ Erreur lors de la connexion Google:', error)
      throw new Error(this.getAuthErrorMessage(error.code))
    }
  }

  /**
   * Mettre à jour la date de dernière connexion
   */
  async updateLastLogin(): Promise<void> {
    try {
      const firebaseUser = auth.currentUser
      if (!firebaseUser) return

      const token = await firebaseUser.getIdToken()
      const response = await fetch(`${API_URL}/api/auth/update-last-login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        console.warn('⚠️ Impossible de mettre à jour la date de dernière connexion')
      }
    } catch (error) {
      console.warn('⚠️ Erreur lors de la mise à jour de lastLogin:', error)
    }
  }

  /**
   * Déconnexion avec mise à jour de la date de déconnexion
   */
  async signOut(): Promise<void> {
    try {
      // Mettre à jour la date de déconnexion avant de se déconnecter
      await this.updateLastLogout()
      await firebaseSignOut(auth)
    } catch (error) {
      console.error('❌ Erreur lors de la déconnexion:', error)
      throw new Error('Erreur lors de la déconnexion')
    }
  }

  /**
   * Mettre à jour la date de dernière déconnexion
   */
  private async updateLastLogout(): Promise<void> {
    try {
      const firebaseUser = auth.currentUser
      if (!firebaseUser) return

      const token = await firebaseUser.getIdToken()
      const response = await fetch(`${API_URL}/api/auth/update-last-logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        console.warn('⚠️ Impossible de mettre à jour la date de dernière déconnexion')
      }
    } catch (error) {
      console.warn('⚠️ Erreur lors de la mise à jour de lastLogout:', error)
    }
  }

  /**
   * Enregistrer l'utilisateur dans notre backend
   */
  private async registerUserInBackend(
    firebaseUser: FirebaseUser,
    token: string,
    additionalData?: {
      firstName?: string
      lastName?: string
      specialty?: 'Frontend' | 'Backend' | 'Fullstack' | 'DevOps' | 'Mobile'
      birthDate?: Date
      bio?: string
      location?: string
      phone?: string
      linkedin?: string
      github?: string
    }
  ): Promise<User> {
    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          ...additionalData,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        console.error('❌ Erreur backend:', errorData)
        throw new Error(errorData.error || 'Failed to register user in backend')
      }

      const data = await response.json()
      return data.data
    } catch (error) {
      console.error("❌ Erreur lors de l'enregistrement backend:", error)
      throw error
    }
  }

  /**
   * Récupérer les informations de l'utilisateur connecté
   */
  async getCurrentUser(): Promise<User | null> {
    try {
      const firebaseUser = auth.currentUser

      if (!firebaseUser) {
        return null
      }

      const token = await firebaseUser.getIdToken()
      const response = await fetch(`${API_URL}/api/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        return null
      }

      const data = await response.json()
      return data.data
    } catch (error) {
      console.error("❌ Erreur lors de la récupération de l'utilisateur:", error)
      return null
    }
  }

  /**
   * Mettre à jour le profil de l'utilisateur
   */
  async updateProfile(profileData: {
    displayName?: string
    photoURL?: string
    firstName?: string
    lastName?: string
    specialty?: 'Frontend' | 'Backend' | 'Fullstack' | 'DevOps' | 'Mobile'
    birthDate?: Date
    bio?: string
    location?: string
    phone?: string
    linkedin?: string
    github?: string
  }): Promise<void> {
    try {
      const firebaseUser = auth.currentUser
      if (!firebaseUser) {
        throw new Error('Utilisateur non connecté')
      }

      console.log('📝 Mise à jour du profil avec les données:', profileData)

      // Mettre à jour le profil Firebase (seulement displayName et photoURL)
      const firebaseProfileData: { displayName?: string; photoURL?: string } = {}
      if (profileData.displayName !== undefined && profileData.displayName.trim() !== '')
        firebaseProfileData.displayName = profileData.displayName
      if (profileData.photoURL !== undefined && profileData.photoURL.trim() !== '')
        firebaseProfileData.photoURL = profileData.photoURL

      if (Object.keys(firebaseProfileData).length > 0) {
        console.log('🔥 Mise à jour Firebase:', firebaseProfileData)
        await updateProfile(firebaseUser, firebaseProfileData)
      }

      // Préparer les données pour le backend (ne pas envoyer les valeurs vides)
      const backendData = Object.fromEntries(
        Object.entries(profileData).filter(([key, value]) => {
          // Ne pas envoyer les valeurs vides ou undefined
          if (value === undefined || value === '') return false
          // Ne pas envoyer les dates invalides
          if (key === 'birthDate' && value instanceof Date && isNaN(value.getTime())) return false
          return true
        })
      )

      console.log('📡 Envoi au backend:', backendData)

      // Mettre à jour dans le backend
      const token = await firebaseUser.getIdToken()
      const response = await fetch(`${API_URL}/api/auth/update-profile`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(backendData),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        console.error('❌ Erreur backend:', errorData)
        throw new Error(errorData.error || 'Failed to update profile in backend')
      }

      console.log('✅ Profil mis à jour avec succès')
    } catch (error) {
      console.error('❌ Erreur lors de la mise à jour du profil:', error)
      throw error
    }
  }

  /**
   * Observer les changements d'authentification
   */
  onAuthStateChange(callback: (user: FirebaseUser | null) => void) {
    return onAuthStateChanged(auth, callback)
  }

  /**
   * Obtenir le token de l'utilisateur connecté
   */
  async getToken(): Promise<string | null> {
    try {
      const user = auth.currentUser
      if (!user) return null
      return await user.getIdToken()
    } catch (error) {
      console.error('❌ Erreur lors de la récupération du token:', error)
      return null
    }
  }

  /**
   * Messages d'erreur Firebase traduits
   */
  private getAuthErrorMessage(errorCode: string): string {
    const errorMessages: { [key: string]: string } = {
      'auth/email-already-in-use': 'Cet email est déjà utilisé',
      'auth/invalid-email': 'Email invalide',
      'auth/operation-not-allowed': 'Opération non autorisée',
      'auth/weak-password': 'Mot de passe trop faible (minimum 6 caractères)',
      'auth/user-disabled': 'Ce compte a été désactivé',
      'auth/user-not-found': 'Utilisateur non trouvé',
      'auth/wrong-password': 'Mot de passe incorrect',
      'auth/too-many-requests': 'Trop de tentatives, réessayez plus tard',
      'auth/popup-closed-by-user': "Popup fermée par l'utilisateur",
      'auth/cancelled-popup-request': 'Popup annulée',
    }

    return errorMessages[errorCode] || 'Une erreur est survenue'
  }
}

export default new AuthService()

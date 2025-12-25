'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { User as FirebaseUser } from 'firebase/auth'
import authService, { User } from '@/services/authService'

interface AuthContextType {
  user: User | null
  firebaseUser: FirebaseUser | null
  loading: boolean
  signUpWithEmail: (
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
    }
  ) => Promise<void>
  signInWithEmail: (email: string, password: string) => Promise<void>
  signInWithGoogle: () => Promise<void>
  signOut: () => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Observer les changements d'authentification Firebase
    const unsubscribe = authService.onAuthStateChange(async fbUser => {
      setFirebaseUser(fbUser)

      if (fbUser) {
        // Récupérer les données complètes de l'utilisateur depuis le backend
        const userData = await authService.getCurrentUser()
        setUser(userData)
      } else {
        setUser(null)
      }

      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const signUpWithEmail = async (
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
    }
  ) => {
    try {
      const userData = await authService.signUpWithEmail(
        email,
        password,
        displayName,
        additionalData
      )
      setUser(userData)
    } catch (error) {
      throw error
    }
  }

  const signInWithEmail = async (email: string, password: string) => {
    try {
      const userData = await authService.signInWithEmail(email, password)
      setUser(userData)
    } catch (error) {
      throw error
    }
  }

  const signInWithGoogle = async () => {
    try {
      const userData = await authService.signInWithGoogle()
      setUser(userData)
    } catch (error) {
      throw error
    }
  }

  const signOut = async () => {
    try {
      await authService.signOut()
      setUser(null)
      setFirebaseUser(null)
    } catch (error) {
      throw error
    }
  }

  const refreshUser = async () => {
    if (firebaseUser) {
      const userData = await authService.getCurrentUser()
      setUser(userData)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        firebaseUser,
        loading,
        signUpWithEmail,
        signInWithEmail,
        signInWithGoogle,
        signOut,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

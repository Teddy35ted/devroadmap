import { db } from '../config/firebase'
import { User } from '../types'

export const userService = {
  async createUser(uid: string, email: string, displayName: string | null): Promise<void> {
    const userData: Omit<User, 'uid'> = {
      email,
      displayName,
      photoURL: null,
      aiCredits: 10, // Crédits initiaux gratuits
      isPremium: false,
      createdAt: new Date(),
      lastLogin: new Date(),
    }

    await db.collection('users').doc(uid).set(userData)
  },

  async getUser(uid: string): Promise<User | null> {
    const doc = await db.collection('users').doc(uid).get()

    if (!doc.exists) {
      return null
    }

    return { uid, ...doc.data() } as User
  },

  async updateUser(uid: string, data: Partial<User>): Promise<void> {
    await db.collection('users').doc(uid).update(data)
  },

  async updateLastLogin(uid: string): Promise<void> {
    await db.collection('users').doc(uid).update({
      lastLogin: new Date(),
    })
  },

  async decrementCredits(uid: string, amount: number = 1): Promise<void> {
    const userRef = db.collection('users').doc(uid)
    const user = await userRef.get()

    if (!user.exists) {
      throw new Error('User not found')
    }

    const currentCredits = user.data()?.aiCredits || 0

    if (currentCredits < amount) {
      throw new Error('Insufficient AI credits')
    }

    await userRef.update({
      aiCredits: currentCredits - amount,
    })
  },

  async refillCredits(uid: string, amount: number): Promise<void> {
    const userRef = db.collection('users').doc(uid)
    const user = await userRef.get()

    if (!user.exists) {
      throw new Error('User not found')
    }

    const currentCredits = user.data()?.aiCredits || 0

    await userRef.update({
      aiCredits: currentCredits + amount,
    })
  },

  async getCredits(uid: string): Promise<number> {
    const user = await this.getUser(uid)
    return user?.aiCredits || 0
  },
}

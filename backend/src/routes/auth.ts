import { Router, Response } from 'express'
import { authenticate, AuthRequest } from '../middlewares/auth'
import { userService } from '../services/userService'
import { AppError } from '../middlewares/errorHandler'

const router = Router()

// Verify token
router.post('/verify-token', authenticate, async (req: AuthRequest, res: Response, next) => {
  try {
    const user = await userService.getUser(req.user!.uid)

    if (!user) {
      // Create user if doesn't exist
      await userService.createUser(req.user!.uid, req.user!.email || '', null)

      const newUser = await userService.getUser(req.user!.uid)
      return res.json({ user: newUser })
    }

    // Update last login
    await userService.updateLastLogin(req.user!.uid)

    res.json({ user })
  } catch (error) {
    next(error)
  }
})

// Update profile
router.post('/update-profile', authenticate, async (req: AuthRequest, res: Response, next) => {
  try {
    const { displayName, photoURL } = req.body

    const updateData: any = {}
    if (displayName !== undefined) updateData.displayName = displayName
    if (photoURL !== undefined) updateData.photoURL = photoURL

    await userService.updateUser(req.user!.uid, updateData)

    const updatedUser = await userService.getUser(req.user!.uid)

    res.json({ user: updatedUser })
  } catch (error) {
    next(error)
  }
})

export default router

import { Router, Request, Response } from 'express'
import { body } from 'express-validator'
import authService from '../services/authService'
import { validateRequest } from '../middlewares/validation.middleware'
import { authenticate } from '../middlewares/auth.middleware'
import { requireAdmin } from '../middlewares/admin.middleware'
import { User } from '../types'

const router = Router()

/**
 * POST /api/auth/register
 * Crée ou met à jour un utilisateur après authentification Firebase
 */
router.post(
  '/register',
  validateRequest([
    body('uid').isString().notEmpty(),
    body('email').isEmail(),
    body('displayName').optional({ nullable: true }).isString(),
    body('photoURL')
      .optional({ nullable: true })
      .custom(value => {
        if (value === null || value === undefined || value === '') return true
        // Vérifier que c'est une URL valide seulement si la valeur existe
        const urlPattern = /^https?:\/\/.+/
        if (!urlPattern.test(value)) {
          throw new Error('Invalid URL')
        }
        return true
      }),
    body('firstName').optional({ nullable: true }).isString(),
    body('lastName').optional({ nullable: true }).isString(),
    body('specialty')
      .optional({ nullable: true })
      .isIn(['Frontend', 'Backend', 'Fullstack', 'DevOps', 'Mobile']),
    body('birthDate').optional({ nullable: true }).isISO8601(),
    body('bio').optional({ nullable: true }).isString(),
    body('location').optional({ nullable: true }).isString(),
    body('phone').optional({ nullable: true }).isString(),
    body('linkedin').optional({ nullable: true }).isURL(),
    body('github').optional({ nullable: true }).isURL(),
  ]),
  async (req: Request, res: Response) => {
    try {
      const {
        uid,
        email,
        displayName,
        photoURL,
        firstName,
        lastName,
        specialty,
        birthDate,
        bio,
        location,
        phone,
        linkedin,
        github,
      } = req.body

      const user = await authService.createOrUpdateUser({
        uid,
        email,
        displayName: displayName || null,
        photoURL: photoURL || null,
        firstName: firstName || null,
        lastName: lastName || null,
        specialty: specialty || null,
        birthDate: birthDate ? new Date(birthDate) : null,
        bio: bio || null,
        location: location || null,
        phone: phone || null,
        linkedin: linkedin || null,
        github: github || null,
      })

      res.json({
        success: true,
        data: user,
        message: 'User registered successfully',
      })
    } catch (error) {
      console.error("❌ Erreur lors de l'enregistrement:", error)
      res.status(500).json({
        success: false,
        error: 'Failed to register user',
      })
    }
  }
)

/**
 * GET /api/auth/me
 * Récupère les informations de l'utilisateur connecté
 */
router.get('/me', authenticate, async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'Not authenticated',
      })
      return
    }

    res.json({
      success: true,
      data: req.user,
    })
  } catch (error) {
    console.error("❌ Erreur lors de la récupération de l'utilisateur:", error)
    res.status(500).json({
      success: false,
      error: 'Failed to get user',
    })
  }
})

/**
 * POST /api/auth/add-credits
 * Ajoute des crédits AI à un utilisateur (admin only)
 */
router.post(
  '/add-credits',
  authenticate,
  requireAdmin,
  validateRequest([body('uid').isString().notEmpty(), body('credits').isInt({ min: 1 })]),
  async (req: Request, res: Response) => {
    try {
      const { uid, credits } = req.body

      await authService.addAICredits(uid, credits)

      res.json({
        success: true,
        message: `${credits} credits added successfully`,
      })
    } catch (error) {
      console.error("❌ Erreur lors de l'ajout de crédits:", error)
      res.status(500).json({
        success: false,
        error: 'Failed to add credits',
      })
    }
  }
)

/**
 * PUT /api/auth/premium
 * Met à jour le statut premium d'un utilisateur (admin only)
 */
router.put(
  '/premium',
  authenticate,
  requireAdmin,
  validateRequest([body('uid').isString().notEmpty(), body('isPremium').isBoolean()]),
  async (req: Request, res: Response) => {
    try {
      const { uid, isPremium } = req.body

      await authService.updatePremiumStatus(uid, isPremium)

      res.json({
        success: true,
        message: 'Premium status updated successfully',
      })
    } catch (error) {
      console.error('❌ Erreur lors de la mise à jour du statut premium:', error)
      res.status(500).json({
        success: false,
        error: 'Failed to update premium status',
      })
    }
  }
)

/**
 * POST /api/auth/update-profile
 * Met à jour le profil de l'utilisateur
 */
router.post('/update-profile', authenticate, async (req: Request, res: Response) => {
  try {
    const {
      displayName,
      photoURL,
      firstName,
      lastName,
      specialty,
      birthDate,
      bio,
      location,
      phone,
      linkedin,
      github,
    } = req.body

    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'Not authenticated',
      })
      return
    }

    const updateData: Partial<User> = {}
    if (displayName !== undefined) updateData.displayName = displayName
    if (photoURL !== undefined) updateData.photoURL = photoURL
    if (firstName !== undefined) updateData.firstName = firstName
    if (lastName !== undefined) updateData.lastName = lastName
    if (specialty !== undefined) updateData.specialty = specialty
    if (birthDate !== undefined) updateData.birthDate = birthDate ? new Date(birthDate) : null
    if (bio !== undefined) updateData.bio = bio
    if (location !== undefined) updateData.location = location
    if (phone !== undefined) updateData.phone = phone
    if (linkedin !== undefined) updateData.linkedin = linkedin
    if (github !== undefined) updateData.github = github

    await authService.updateUser(req.user.uid, updateData)
    const updatedUser = await authService.getUserById(req.user.uid)

    res.json({
      success: true,
      data: updatedUser,
    })
  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour du profil:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to update profile',
    })
  }
})

export default router

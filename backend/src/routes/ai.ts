import { Router, Request, Response } from 'express'
import { authenticate } from '../middlewares/auth.middleware'
import { validateRequest } from '../middlewares/validation'
import { userService } from '../services/userService'
import { roadmapService } from '../services/roadmapService'
import { AppError } from '../middlewares/errorHandler'
import { z } from 'zod'

const router = Router()

// Validation schema
const generateRoadmapSchema = z.object({
  projectId: z.string().min(1),
})

// Generate roadmap
router.post(
  '/generate-roadmap',
  authenticate,
  validateRequest(generateRoadmapSchema),
  async (req: Request, res: Response, next) => {
    try {
      const { projectId } = req.body
      const userId = req.user!.uid

      // Check AI credits
      const credits = await userService.getCredits(userId)
      if (credits <= 0) {
        throw new AppError('Crédits IA insuffisants', 402)
      }

      // Generate roadmap
      const roadmapId = await roadmapService.generateAndSave(projectId, userId)

      // Decrement credits
      await userService.decrementCredits(userId, 1)

      const roadmap = await roadmapService.getRoadmap(projectId)

      res.status(201).json({
        roadmap,
        creditsRemaining: credits - 1,
      })
    } catch (error) {
      next(error)
    }
  }
)

// Get AI credits
router.get('/credits', authenticate, async (req: Request, res: Response, next) => {
  try {
    const credits = await userService.getCredits(req.user!.uid)
    res.json({ credits })
  } catch (error) {
    next(error)
  }
})

// Refill credits (premium only)
router.post('/refill-credits', authenticate, async (req: Request, res: Response, next) => {
  try {
    const user = await userService.getUser(req.user!.uid)

    if (!user?.isPremium) {
      throw new AppError('Cette fonctionnalité est réservée aux membres premium', 403)
    }

    // Refill credits (e.g., 50 for premium users)
    await userService.refillCredits(req.user!.uid, 50)

    const newCredits = await userService.getCredits(req.user!.uid)

    res.json({ credits: newCredits })
  } catch (error) {
    next(error)
  }
})

// Enhance step description with AI
const enhanceStepSchema = z.object({
  stepId: z.string().min(1),
  techStack: z.array(z.string()).min(1),
})

router.post(
  '/enhance-step',
  authenticate,
  validateRequest(enhanceStepSchema),
  async (req: Request, res: Response, next) => {
    try {
      const { stepId, techStack } = req.body
      const userId = req.user!.uid

      // Check AI credits
      const credits = await userService.getCredits(userId)
      if (credits <= 0) {
        throw new AppError('Crédits IA insuffisants', 402)
      }

      // Enhance step description using AI
      const step = await roadmapService.getStep(stepId)
      if (!step) {
        throw new AppError('Étape non trouvée', 404)
      }

      // TODO: Implement AI enhancement logic with OpenAI
      const enhancedDescription = `${step.description}\n\nRecommandations pour ${techStack.join(
        ', '
      )}:\n- Suivre les meilleures pratiques\n- Utiliser les ressources officielles\n- Tester régulièrement`

      // Decrement credits
      await userService.decrementCredits(userId, 1)

      res.json({
        success: true,
        data: {
          description: enhancedDescription,
        },
        creditsRemaining: credits - 1,
      })
    } catch (error) {
      next(error)
    }
  }
)

export default router

import { Router, Request, Response } from 'express'
import { authenticate } from '../middlewares/auth.middleware'
import { validateRequest } from '../middlewares/validation'
import { roadmapService } from '../services/roadmapService'
import { projectService } from '../services/projectService'
import { AppError } from '../middlewares/errorHandler'
import { z } from 'zod'

const router = Router()

// Validation schemas
const updateStepSchema = z.object({
  status: z.enum(['not_started', 'in_progress', 'completed']).optional(),
  startedAt: z.date().optional(),
  completedAt: z.date().optional(),
})

// Get roadmap for a project
router.get('/:projectId', authenticate, async (req: Request, res: Response, next) => {
  try {
    const { projectId } = req.params

    // Verify ownership
    const isOwner = await projectService.verifyOwnership(projectId, req.user!.uid)
    if (!isOwner) {
      throw new AppError('Non autorisé', 403)
    }

    const roadmap = await roadmapService.getRoadmap(projectId)

    if (!roadmap) {
      throw new AppError('Roadmap non trouvée', 404)
    }

    const progress = await roadmapService.calculateProgress(roadmap.id)

    res.json({ roadmap, progress })
  } catch (error) {
    next(error)
  }
})

// Update a roadmap step
router.put(
  '/steps/:stepId',
  authenticate,
  validateRequest(updateStepSchema),
  async (req: Request, res: Response, next) => {
    try {
      const { stepId } = req.params
      const updateData = req.body

      const step = await roadmapService.getStep(stepId)
      if (!step) {
        throw new AppError('Étape non trouvée', 404)
      }

      // Verify ownership through roadmap -> project
      const roadmapSnapshot = await roadmapService.getRoadmap(step.roadmapId)
      if (!roadmapSnapshot) {
        throw new AppError('Roadmap non trouvée', 404)
      }

      const isOwner = await projectService.verifyOwnership(roadmapSnapshot.projectId, req.user!.uid)
      if (!isOwner) {
        throw new AppError('Non autorisé', 403)
      }

      await roadmapService.updateStep(stepId, updateData)

      const updatedStep = await roadmapService.getStep(stepId)

      res.json({ step: updatedStep })
    } catch (error) {
      next(error)
    }
  }
)

// Export roadmap as PDF (placeholder - requires implementation)
router.post('/export-pdf', authenticate, async (req: Request, res: Response, next) => {
  try {
    const { roadmapId } = req.body

    // TODO: Implement PDF export logic
    // This would typically use a library like puppeteer or jsPDF

    res.json({
      message: "Fonctionnalité d'export PDF à venir",
      roadmapId,
    })
  } catch (error) {
    next(error)
  }
})

// Get roadmaps for a specific project
router.get('/project/:projectId', authenticate, async (req: Request, res: Response, next) => {
  try {
    const { projectId } = req.params

    // Verify ownership
    const isOwner = await projectService.verifyOwnership(projectId, req.user!.uid)
    if (!isOwner) {
      throw new AppError('Non autorisé', 403)
    }

    const roadmaps = await roadmapService.getProjectRoadmaps(projectId)

    res.json({
      success: true,
      data: roadmaps,
    })
  } catch (error) {
    next(error)
  }
})

// Get roadmap steps
router.get('/:roadmapId/steps', authenticate, async (req: Request, res: Response, next) => {
  try {
    const { roadmapId } = req.params

    const steps = await roadmapService.getSteps(roadmapId)

    // Verify ownership through roadmap -> project
    if (steps.length > 0) {
      const roadmap = await roadmapService.getRoadmapById(roadmapId)
      if (roadmap) {
        const isOwner = await projectService.verifyOwnership(roadmap.projectId, req.user!.uid)
        if (!isOwner) {
          throw new AppError('Non autorisé', 403)
        }
      }
    }

    res.json({
      success: true,
      data: steps,
    })
  } catch (error) {
    next(error)
  }
})

// Update step status (PATCH method to match frontend)
router.patch('/steps/:stepId/status', authenticate, async (req: Request, res: Response, next) => {
  try {
    const { stepId } = req.params
    const { status } = req.body

    const step = await roadmapService.getStep(stepId)
    if (!step) {
      throw new AppError('Étape non trouvée', 404)
    }

    // Verify ownership through roadmap -> project
    const roadmap = await roadmapService.getRoadmapById(step.roadmapId)
    if (!roadmap) {
      throw new AppError('Roadmap non trouvée', 404)
    }

    const isOwner = await projectService.verifyOwnership(roadmap.projectId, req.user!.uid)
    if (!isOwner) {
      throw new AppError('Non autorisé', 403)
    }

    await roadmapService.updateStep(stepId, { status })

    res.json({
      success: true,
      message: 'Step status updated successfully',
    })
  } catch (error) {
    next(error)
  }
})

// Delete a roadmap
router.delete('/:roadmapId', authenticate, async (req: Request, res: Response, next) => {
  try {
    const { roadmapId } = req.params

    const roadmap = await roadmapService.getRoadmapById(roadmapId)
    if (!roadmap) {
      throw new AppError('Roadmap non trouvée', 404)
    }

    // Verify ownership
    const isOwner = await projectService.verifyOwnership(roadmap.projectId, req.user!.uid)
    if (!isOwner) {
      throw new AppError('Non autorisé', 403)
    }

    await roadmapService.deleteRoadmap(roadmapId)

    res.json({
      success: true,
      message: 'Roadmap deleted successfully',
    })
  } catch (error) {
    next(error)
  }
})

export default router

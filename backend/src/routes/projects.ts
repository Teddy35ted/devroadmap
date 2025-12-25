import { Router, Request, Response } from 'express'
import { authenticate } from '../middlewares/auth.middleware'
import { validateRequest } from '../middlewares/validation'
import { projectService } from '../services/projectService'
import { AppError } from '../middlewares/errorHandler'
import { z } from 'zod'

const router = Router()

// Validation schemas
const createProjectSchema = z.object({
  title: z.string().min(3).max(100),
  description: z.string().min(300).max(2000),
  techStack: z.array(z.string()).min(1),
  complexity: z.enum(['débutant', 'intermédiaire', 'expert']),
  desiredOutput: z.string().min(50),
})

const updateProjectSchema = z.object({
  title: z.string().min(3).max(100).optional(),
  description: z.string().min(300).max(2000).optional(),
  techStack: z.array(z.string()).min(1).optional(),
  complexity: z.enum(['débutant', 'intermédiaire', 'expert']).optional(),
  desiredOutput: z.string().min(50).optional(),
  status: z.enum(['draft', 'in_progress', 'completed', 'archived']).optional(),
})

// Get all user projects
router.get('/', authenticate, async (req: Request, res: Response, next) => {
  try {
    const projects = await projectService.getUserProjects(req.user!.uid)
    res.json({ projects })
  } catch (error) {
    next(error)
  }
})

// Get a single project
router.get('/:id', authenticate, async (req: Request, res: Response, next) => {
  try {
    const { id } = req.params
    const project = await projectService.getProject(id)

    if (!project) {
      throw new AppError('Projet non trouvé', 404)
    }

    // Verify ownership
    if (project.userId !== req.user!.uid) {
      throw new AppError('Non autorisé', 403)
    }

    res.json({ project })
  } catch (error) {
    next(error)
  }
})

// Create a new project
router.post(
  '/',
  authenticate,
  validateRequest(createProjectSchema),
  async (req: Request, res: Response, next) => {
    try {
      const projectData = req.body
      const projectId = await projectService.createProject(req.user!.uid, projectData)

      const project = await projectService.getProject(projectId)

      res.status(201).json({ project })
    } catch (error) {
      next(error)
    }
  }
)

// Update a project
router.put(
  '/:id',
  authenticate,
  validateRequest(updateProjectSchema),
  async (req: Request, res: Response, next) => {
    try {
      const { id } = req.params
      const updateData = req.body

      // Verify ownership
      const isOwner = await projectService.verifyOwnership(id, req.user!.uid)
      if (!isOwner) {
        throw new AppError('Non autorisé', 403)
      }

      await projectService.updateProject(id, updateData)

      const project = await projectService.getProject(id)

      res.json({ project })
    } catch (error) {
      next(error)
    }
  }
)

// Delete a project
router.delete('/:id', authenticate, async (req: Request, res: Response, next) => {
  try {
    const { id } = req.params

    // Verify ownership
    const isOwner = await projectService.verifyOwnership(id, req.user!.uid)
    if (!isOwner) {
      throw new AppError('Non autorisé', 403)
    }

    await projectService.deleteProject(id)

    res.json({ message: 'Projet supprimé avec succès' })
  } catch (error) {
    next(error)
  }
})

// Update project status
router.patch('/:id/status', authenticate, async (req: Request, res: Response, next) => {
  try {
    const { id } = req.params
    const { status } = req.body

    // Verify ownership
    const isOwner = await projectService.verifyOwnership(id, req.user!.uid)
    if (!isOwner) {
      throw new AppError('Non autorisé', 403)
    }

    await projectService.updateProject(id, { status })

    const project = await projectService.getProject(id)

    res.json({
      success: true,
      data: project,
    })
  } catch (error) {
    next(error)
  }
})

export default router

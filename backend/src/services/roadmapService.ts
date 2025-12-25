import { db } from '../config/firebase'
import { Roadmap, RoadmapStep, AIRoadmapResponse } from '../types'
import { aiService } from './aiService'
import { projectService } from './projectService'

export const roadmapService = {
  async createRoadmap(
    projectId: string,
    aiResponse: AIRoadmapResponse,
    aiRequestId: string
  ): Promise<string> {
    const totalEstimatedDays = aiResponse.steps.reduce((sum, step) => sum + step.estimatedDays, 0)

    const roadmapData: Omit<Roadmap, 'id'> = {
      projectId,
      aiRequestId,
      confidenceScore: aiResponse.confidenceScore,
      totalEstimatedDays,
      generatedAt: new Date(),
    }

    const roadmapRef = await db.collection('roadmaps').add(roadmapData)

    // Create roadmap steps
    const batch = db.batch()

    aiResponse.steps.forEach((step, index) => {
      const stepRef = db.collection('roadmapSteps').doc()
      const stepData: Omit<RoadmapStep, 'id'> = {
        roadmapId: roadmapRef.id,
        title: step.title,
        description: step.description,
        position: index,
        estimatedDays: step.estimatedDays,
        dependencies: step.dependencies.map(dep => aiResponse.steps[dep]?.title || ''),
        resources: step.resources,
        status: 'not_started',
      }

      batch.set(stepRef, stepData)
    })

    await batch.commit()

    return roadmapRef.id
  },

  async getRoadmap(projectId: string): Promise<(Roadmap & { steps: RoadmapStep[] }) | null> {
    const roadmapSnapshot = await db
      .collection('roadmaps')
      .where('projectId', '==', projectId)
      .orderBy('generatedAt', 'desc')
      .limit(1)
      .get()

    if (roadmapSnapshot.empty) {
      return null
    }

    const roadmapDoc = roadmapSnapshot.docs[0]
    const roadmapData = { id: roadmapDoc.id, ...roadmapDoc.data() } as Roadmap

    // Get roadmap steps
    const stepsSnapshot = await db
      .collection('roadmapSteps')
      .where('roadmapId', '==', roadmapDoc.id)
      .orderBy('position', 'asc')
      .get()

    const steps = stepsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as RoadmapStep[]

    return { ...roadmapData, steps }
  },

  async updateStep(stepId: string, data: Partial<RoadmapStep>): Promise<void> {
    const updateData: any = { ...data }

    if (data.status === 'in_progress' && !data.startedAt) {
      updateData.startedAt = new Date()
    }

    if (data.status === 'completed' && !data.completedAt) {
      updateData.completedAt = new Date()
    }

    await db.collection('roadmapSteps').doc(stepId).update(updateData)
  },

  async getStep(stepId: string): Promise<RoadmapStep | null> {
    const doc = await db.collection('roadmapSteps').doc(stepId).get()

    if (!doc.exists) {
      return null
    }

    return { id: doc.id, ...doc.data() } as RoadmapStep
  },

  async generateAndSave(projectId: string, userId: string): Promise<string> {
    // Verify ownership
    const isOwner = await projectService.verifyOwnership(projectId, userId)
    if (!isOwner) {
      throw new Error('Unauthorized')
    }

    // Get project
    const project = await projectService.getProject(projectId)
    if (!project) {
      throw new Error('Project not found')
    }

    // Generate roadmap with AI
    const aiResponse = await aiService.generateRoadmap(project)

    // Get the latest AI request ID
    const aiRequests = await aiService.getRequestHistory(projectId)
    const latestRequestId = aiRequests[0]?.id || ''

    // Save roadmap
    const roadmapId = await this.createRoadmap(projectId, aiResponse, latestRequestId)

    // Update project status
    await projectService.updateProject(projectId, { status: 'in_progress' })

    return roadmapId
  },

  async calculateProgress(roadmapId: string): Promise<number> {
    const stepsSnapshot = await db
      .collection('roadmapSteps')
      .where('roadmapId', '==', roadmapId)
      .get()

    const totalSteps = stepsSnapshot.size
    const completedSteps = stepsSnapshot.docs.filter(
      doc => doc.data().status === 'completed'
    ).length

    return totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0
  },

  async getProjectRoadmaps(projectId: string): Promise<Roadmap[]> {
    const snapshot = await db
      .collection('roadmaps')
      .where('projectId', '==', projectId)
      .orderBy('generatedAt', 'desc')
      .get()

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Roadmap[]
  },

  async getRoadmapById(roadmapId: string): Promise<Roadmap | null> {
    const doc = await db.collection('roadmaps').doc(roadmapId).get()

    if (!doc.exists) {
      return null
    }

    return { id: doc.id, ...doc.data() } as Roadmap
  },

  async getSteps(roadmapId: string): Promise<RoadmapStep[]> {
    const snapshot = await db
      .collection('roadmapSteps')
      .where('roadmapId', '==', roadmapId)
      .orderBy('position', 'asc')
      .get()

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as RoadmapStep[]
  },

  async deleteRoadmap(roadmapId: string): Promise<void> {
    // Delete all steps first
    const stepsSnapshot = await db
      .collection('roadmapSteps')
      .where('roadmapId', '==', roadmapId)
      .get()

    const batch = db.batch()

    stepsSnapshot.docs.forEach(doc => {
      batch.delete(doc.ref)
    })

    // Delete the roadmap
    batch.delete(db.collection('roadmaps').doc(roadmapId))

    await batch.commit()
  },
}

import { db } from '../config/firebase'
import { Project } from '../types'

export const projectService = {
  async createProject(
    userId: string,
    projectData: Omit<Project, 'id' | 'userId' | 'createdAt' | 'updatedAt' | 'status'>
  ): Promise<string> {
    const newProject = {
      userId,
      ...projectData,
      status: 'draft' as const,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const docRef = await db.collection('projects').add(newProject)
    return docRef.id
  },

  async getProject(projectId: string): Promise<Project | null> {
    const doc = await db.collection('projects').doc(projectId).get()

    if (!doc.exists) {
      return null
    }

    return { id: doc.id, ...doc.data() } as Project
  },

  async getUserProjects(userId: string): Promise<Project[]> {
    const snapshot = await db.collection('projects').where('userId', '==', userId).get()

    // Trier côté application au lieu d'utiliser un index composite
    const projects = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Project[]

    // Trier par updatedAt décroissant
    projects.sort((a, b) => {
      const dateA = a.updatedAt instanceof Date ? a.updatedAt : new Date(a.updatedAt)
      const dateB = b.updatedAt instanceof Date ? b.updatedAt : new Date(b.updatedAt)
      return dateB.getTime() - dateA.getTime()
    })

    return projects
  },

  async updateProject(projectId: string, data: Partial<Project>): Promise<void> {
    await db
      .collection('projects')
      .doc(projectId)
      .update({
        ...data,
        updatedAt: new Date(),
      })
  },

  async deleteProject(projectId: string): Promise<void> {
    // Delete associated roadmaps and steps
    const roadmapsSnapshot = await db
      .collection('roadmaps')
      .where('projectId', '==', projectId)
      .get()

    const batch = db.batch()

    for (const roadmapDoc of roadmapsSnapshot.docs) {
      const stepsSnapshot = await db
        .collection('roadmapSteps')
        .where('roadmapId', '==', roadmapDoc.id)
        .get()

      stepsSnapshot.docs.forEach(stepDoc => {
        batch.delete(stepDoc.ref)
      })

      batch.delete(roadmapDoc.ref)
    }

    // Delete AI requests
    const aiRequestsSnapshot = await db
      .collection('aiRequests')
      .where('projectId', '==', projectId)
      .get()

    aiRequestsSnapshot.docs.forEach(doc => {
      batch.delete(doc.ref)
    })

    // Delete the project
    batch.delete(db.collection('projects').doc(projectId))

    await batch.commit()
  },

  async verifyOwnership(projectId: string, userId: string): Promise<boolean> {
    const project = await this.getProject(projectId)
    return project?.userId === userId
  },
}

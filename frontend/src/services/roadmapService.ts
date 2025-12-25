import apiService from './apiService'

export interface Resource {
  type: 'documentation' | 'tutorial' | 'video' | 'article' | 'course'
  url: string
  title: string
}

export interface RoadmapStep {
  id: string
  roadmapId: string
  title: string
  description: string
  position: number
  order: number // Alias pour position
  estimatedDays: number
  estimatedDuration: string // Format texte de la durée
  dependencies: string[]
  resources: Resource[]
  status: 'not_started' | 'in_progress' | 'completed'
  startedAt?: Date
  completedAt?: Date
}

export interface Roadmap {
  id: string
  projectId: string
  aiRequestId: string
  confidenceScore: number
  totalEstimatedDays: number
  estimatedDuration?: string
  createdAt?: Date
  generatedAt: Date
}

export interface GenerateRoadmapResponse {
  roadmap: Roadmap
  steps: RoadmapStep[]
}

class RoadmapService {
  /**
   * Génère une nouvelle roadmap pour un projet
   */
  async generateRoadmap(projectId: string): Promise<GenerateRoadmapResponse> {
    const response = await apiService.post<{
      success: boolean
      data: GenerateRoadmapResponse
    }>(`/api/ai/generate-roadmap`, { projectId })
    return response.data
  }

  /**
   * Récupère toutes les roadmaps d'un projet
   */
  async getProjectRoadmaps(projectId: string): Promise<Roadmap[]> {
    const response = await apiService.get<{ success: boolean; data: Roadmap[] }>(
      `/api/roadmaps/project/${projectId}`
    )
    return response.data
  }

  /**
   * Récupère une roadmap par son ID
   */
  async getRoadmapById(roadmapId: string): Promise<Roadmap> {
    const response = await apiService.get<{ success: boolean; data: Roadmap }>(
      `/api/roadmaps/${roadmapId}`
    )
    return response.data
  }

  /**
   * Récupère les étapes d'une roadmap
   */
  async getRoadmapSteps(roadmapId: string): Promise<RoadmapStep[]> {
    const response = await apiService.get<{
      success: boolean
      data: RoadmapStep[]
    }>(`/api/roadmaps/${roadmapId}/steps`)
    return response.data
  }

  /**
   * Met à jour le statut d'une étape
   */
  async updateStepStatus(stepId: string, status: RoadmapStep['status']): Promise<void> {
    await apiService.patch(`/api/roadmaps/steps/${stepId}/status`, { status })
  }

  /**
   * Améliore la description d'une étape avec l'IA
   */
  async enhanceStepDescription(stepId: string, techStack: string[]): Promise<string> {
    const response = await apiService.post<{
      success: boolean
      data: { description: string }
    }>(`/api/ai/enhance-step`, { stepId, techStack })
    return response.data.description
  }

  /**
   * Supprime une roadmap
   */
  async deleteRoadmap(roadmapId: string): Promise<void> {
    await apiService.delete(`/api/roadmaps/${roadmapId}`)
  }
}

export default new RoadmapService()

import apiService from './apiService'

export interface Project {
  id: string
  userId: string
  title: string
  description: string
  techStack: string[]
  complexity: 'débutant' | 'intermédiaire' | 'expert'
  desiredOutput: string
  status: 'draft' | 'in_progress' | 'completed' | 'archived'
  createdAt: Date
  updatedAt: Date
}

export interface CreateProjectData {
  title: string
  description: string
  techStack: string[]
  complexity: 'débutant' | 'intermédiaire' | 'expert'
  desiredOutput: string
}

export interface UpdateProjectData {
  title?: string
  description?: string
  techStack?: string[]
  complexity?: 'débutant' | 'intermédiaire' | 'expert'
  desiredOutput?: string
  status?: 'draft' | 'in_progress' | 'completed' | 'archived'
}

class ProjectService {
  /**
   * Récupère tous les projets de l'utilisateur
   */
  async getUserProjects(): Promise<Project[]> {
    const response = await apiService.get<{ success: boolean; data: Project[] }>('/api/projects')
    return response.data
  }

  /**
   * Récupère un projet par son ID
   */
  async getProjectById(projectId: string): Promise<Project> {
    const response = await apiService.get<{ success: boolean; data: Project }>(
      `/api/projects/${projectId}`
    )
    return response.data
  }

  /**
   * Crée un nouveau projet
   */
  async createProject(data: CreateProjectData): Promise<Project> {
    const response = await apiService.post<{ success: boolean; data: Project }>(
      '/api/projects',
      data
    )
    return response.data
  }

  /**
   * Met à jour un projet
   */
  async updateProject(projectId: string, data: UpdateProjectData): Promise<Project> {
    const response = await apiService.put<{ success: boolean; data: Project }>(
      `/api/projects/${projectId}`,
      data
    )
    return response.data
  }

  /**
   * Supprime un projet
   */
  async deleteProject(projectId: string): Promise<void> {
    await apiService.delete(`/api/projects/${projectId}`)
  }

  /**
   * Change le statut d'un projet
   */
  async updateProjectStatus(projectId: string, status: Project['status']): Promise<void> {
    await apiService.patch(`/api/projects/${projectId}/status`, { status })
  }
}

export default new ProjectService()

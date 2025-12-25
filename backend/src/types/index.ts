export interface User {
  uid: string
  email: string
  displayName: string | null
  photoURL: string | null
  firstName?: string | null
  lastName?: string | null
  specialty?: 'Frontend' | 'Backend' | 'Fullstack' | 'DevOps' | 'Mobile' | null
  birthDate?: Date | null
  bio?: string | null
  location?: string | null
  phone?: string | null
  linkedin?: string | null
  github?: string | null
  aiCredits: number
  isPremium: boolean
  createdAt: Date
  lastLogin: Date
}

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

export interface RoadmapStep {
  id: string
  roadmapId: string
  title: string
  description: string
  position: number
  estimatedDays: number
  dependencies: string[]
  resources: Resource[]
  status: 'not_started' | 'in_progress' | 'completed'
  startedAt?: Date
  completedAt?: Date
}

export interface Resource {
  type: 'documentation' | 'tutorial' | 'video' | 'article' | 'course'
  url: string
  title: string
}

export interface Roadmap {
  id: string
  projectId: string
  aiRequestId: string
  confidenceScore: number
  totalEstimatedDays: number
  generatedAt: Date
}

export interface AIRequest {
  id: string
  projectId: string
  inputPrompt: string
  rawOutput: string
  tokensUsed: number
  cost: number
  status: 'pending' | 'completed' | 'failed'
  createdAt: Date
}

export interface AIRoadmapResponse {
  steps: Array<{
    title: string
    description: string
    estimatedDays: number
    dependencies: number[]
    resources: Resource[]
  }>
  confidenceScore: number
}

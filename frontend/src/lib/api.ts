const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

interface RequestOptions extends RequestInit {
  token?: string
}

async function fetchAPI(endpoint: string, options: RequestOptions = {}) {
  const { token, ...init } = options

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(init.headers as Record<string, string> || {}),
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...init,
    headers,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Une erreur est survenue' }))
    throw new Error(error.message || `Erreur HTTP: ${response.status}`)
  }

  return response.json()
}

// Auth endpoints
export const authAPI = {
  verifyToken: (token: string) =>
    fetchAPI('/api/auth/verify-token', {
      method: 'POST',
      token,
    }),

  updateProfile: (token: string, data: any) =>
    fetchAPI('/api/auth/update-profile', {
      method: 'POST',
      token,
      body: JSON.stringify(data),
    }),
}

// Projects endpoints
export const projectsAPI = {
  list: (token: string) => fetchAPI('/api/projects', { token }),

  get: (token: string, id: string) => fetchAPI(`/api/projects/${id}`, { token }),

  create: (token: string, data: any) =>
    fetchAPI('/api/projects', {
      method: 'POST',
      token,
      body: JSON.stringify(data),
    }),

  update: (token: string, id: string, data: any) =>
    fetchAPI(`/api/projects/${id}`, {
      method: 'PUT',
      token,
      body: JSON.stringify(data),
    }),

  delete: (token: string, id: string) =>
    fetchAPI(`/api/projects/${id}`, {
      method: 'DELETE',
      token,
    }),
}

// AI endpoints
export const aiAPI = {
  generateRoadmap: (token: string, projectId: string) =>
    fetchAPI('/api/ai/generate-roadmap', {
      method: 'POST',
      token,
      body: JSON.stringify({ projectId }),
    }),

  getCredits: (token: string) => fetchAPI('/api/ai/credits', { token }),

  refillCredits: (token: string) =>
    fetchAPI('/api/ai/refill-credits', {
      method: 'POST',
      token,
    }),
}

// Roadmaps endpoints
export const roadmapsAPI = {
  get: (token: string, projectId: string) => fetchAPI(`/api/roadmaps/${projectId}`, { token }),

  updateStep: (token: string, stepId: string, data: any) =>
    fetchAPI(`/api/roadmaps/steps/${stepId}`, {
      method: 'PUT',
      token,
      body: JSON.stringify(data),
    }),

  exportPDF: (token: string, roadmapId: string) =>
    fetchAPI('/api/roadmaps/export-pdf', {
      method: 'POST',
      token,
      body: JSON.stringify({ roadmapId }),
    }),
}

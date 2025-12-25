const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

/**
 * Service de base pour les appels API
 */
class ApiService {
  /**
   * Effectue une requête HTTP avec gestion des erreurs
   */
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    try {
      const token = await this.getAuthToken()

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(options.headers as Record<string, string>),
      }

      if (token) {
        headers.Authorization = `Bearer ${token}`
      }

      const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({
          error: 'Une erreur est survenue',
        }))
        throw new Error(error.error || error.message || 'Erreur réseau')
      }

      return await response.json()
    } catch (error: any) {
      console.error(`❌ Erreur API [${endpoint}]:`, error)
      throw error
    }
  }

  /**
   * Récupère le token d'authentification
   */
  private async getAuthToken(): Promise<string | null> {
    try {
      const { auth } = await import('@/lib/firebase')
      const user = auth.currentUser
      if (!user) return null
      return await user.getIdToken()
    } catch (error) {
      console.error('❌ Erreur lors de la récupération du token:', error)
      return null
    }
  }

  /**
   * Méthode GET
   */
  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' })
  }

  /**
   * Méthode POST
   */
  async post<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  /**
   * Méthode PUT
   */
  async put<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  /**
   * Méthode DELETE
   */
  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' })
  }

  /**
   * Méthode PATCH
   */
  async patch<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    })
  }
}

export default new ApiService()

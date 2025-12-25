import openaiService from './openaiService'
import { db } from '../config/firebase'
import { Project, AIRoadmapResponse, AIRequest } from '../types'

const SYSTEM_PROMPT = `Tu es un expert en génération de roadmaps techniques pour le développement logiciel. 
Ton rôle est de créer des roadmaps détaillées, structurées et réalistes pour aider les développeurs à accomplir leurs projets.

Pour chaque projet, tu dois :
1. Analyser le niveau de complexité et les technologies mentionnées
2. Décomposer le projet en étapes logiques et séquentielles
3. Estimer le temps nécessaire pour chaque étape de manière réaliste
4. Identifier les dépendances entre les étapes
5. Fournir des ressources pertinentes (documentation, tutoriels, articles)
6. Donner un score de confiance sur la qualité de la roadmap générée

Réponds UNIQUEMENT avec un objet JSON valide, sans texte supplémentaire.`

export const aiService = {
  async generateRoadmap(project: Project): Promise<AIRoadmapResponse> {
    const userPrompt = `
Projet: ${project.title}

Description détaillée:
${project.description}

Technologies utilisées: ${project.techStack.join(', ')}

Niveau de complexité: ${project.complexity}

Résultat souhaité:
${project.desiredOutput}

Génère une roadmap complète avec 6 à 12 étapes. Pour chaque étape, fournis:
- Un titre clair et concis
- Une description détaillée (3-5 phrases)
- Une estimation en jours de travail
- Les dépendances (index des étapes précédentes nécessaires)
- 2-4 ressources pertinentes (documentation, tutoriels, etc.)

Format de réponse JSON:
{
  "steps": [
    {
      "title": "string",
      "description": "string",
      "estimatedDays": number,
      "dependencies": [number],
      "resources": [
        {
          "type": "documentation" | "tutorial" | "video" | "article" | "course",
          "url": "string",
          "title": "string"
        }
      ]
    }
  ],
  "confidenceScore": number (0-100)
}
`

    try {
      const roadmapData = await openaiService.generateRoadmap(
        project.description,
        project.techStack,
        project.complexity,
        project.desiredOutput
      )

      // Save AI request
      const tokensUsed = 1000 // Estimated tokens
      const cost = openaiService.calculateCost(tokensUsed)

      const aiRequestData: Omit<AIRequest, 'id'> = {
        projectId: project.id,
        inputPrompt: userPrompt,
        rawOutput: JSON.stringify(roadmapData),
        tokensUsed,
        cost,
        status: 'completed',
        createdAt: new Date(),
      }

      await db.collection('aiRequests').add(aiRequestData)

      return roadmapData
    } catch (error: any) {
      // Log error and save failed request
      const aiRequestData: Omit<AIRequest, 'id'> = {
        projectId: project.id,
        inputPrompt: userPrompt,
        rawOutput: error.message,
        tokensUsed: 0,
        cost: 0,
        status: 'failed',
        createdAt: new Date(),
      }

      await db.collection('aiRequests').add(aiRequestData)

      throw new Error(`Échec de la génération de roadmap: ${error.message}`)
    }
  },

  calculateCost(tokens: number): number {
    return openaiService.calculateCost(tokens)
  },

  async getRequestHistory(projectId: string): Promise<AIRequest[]> {
    const snapshot = await db
      .collection('aiRequests')
      .where('projectId', '==', projectId)
      .orderBy('createdAt', 'desc')
      .get()

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as AIRequest[]
  },
}

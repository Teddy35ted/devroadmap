import OpenAI from 'openai'
import { AIRoadmapResponse, Resource } from '../types'

class OpenAIService {
  private openai: OpenAI
  private model = 'gpt-4-turbo-preview'

  constructor() {
    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY is not defined in environment variables')
    }
    this.openai = new OpenAI({ apiKey })
  }

  /**
   * Génère une roadmap de projet personnalisée avec l'IA
   */
  async generateRoadmap(
    projectDescription: string,
    techStack: string[],
    complexity: string,
    desiredOutput: string
  ): Promise<AIRoadmapResponse> {
    try {
      const systemPrompt = `Tu es un expert en création de roadmaps de développement de projets. 
Tu dois créer une roadmap détaillée et réaliste pour aider un développeur à atteindre son objectif.
Ta réponse doit être au format JSON strict avec la structure suivante:
{
  "steps": [
    {
      "title": "Titre de l'étape",
      "description": "Description détaillée de l'étape",
      "estimatedDays": nombre_de_jours,
      "dependencies": [indices_des_étapes_prerequises],
      "resources": [
        {
          "type": "documentation" | "tutorial" | "video" | "article" | "course",
          "url": "URL de la ressource",
          "title": "Titre de la ressource"
        }
      ]
    }
  ],
  "confidenceScore": score_entre_0_et_1
}`

      const userPrompt = `Crée une roadmap détaillée pour le projet suivant:

**Description du projet:** ${projectDescription}

**Stack technique:** ${techStack.join(', ')}

**Niveau de complexité:** ${complexity}

**Résultat souhaité:** ${desiredOutput}

Important:
- Organise les étapes dans un ordre logique avec les dépendances appropriées
- Fournis des estimations réalistes en jours pour chaque étape
- Inclus des ressources de qualité (documentation officielle, tutoriels reconnus)
- Adapte la complexité au niveau indiqué
- Le confidenceScore doit refléter ta certitude dans la qualité de la roadmap (0.8-1.0 = excellente, 0.6-0.8 = bonne, <0.6 = incertaine)`

      const completion = await this.openai.chat.completions.create({
        model: this.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
        response_format: { type: 'json_object' },
      })

      const content = completion.choices[0]?.message?.content
      if (!content) {
        throw new Error('OpenAI returned empty response')
      }

      const response: AIRoadmapResponse = JSON.parse(content)

      // Validation de la réponse
      if (!response.steps || !Array.isArray(response.steps)) {
        throw new Error('Invalid AI response: missing steps array')
      }

      if (
        typeof response.confidenceScore !== 'number' ||
        response.confidenceScore < 0 ||
        response.confidenceScore > 1
      ) {
        response.confidenceScore = 0.7 // Valeur par défaut
      }

      return response
    } catch (error) {
      console.error('❌ Erreur lors de la génération de la roadmap:', error)
      throw new Error('Failed to generate roadmap with AI')
    }
  }

  /**
   * Améliore la description d'une étape avec des suggestions de l'IA
   */
  async enhanceStepDescription(
    stepTitle: string,
    currentDescription: string,
    techStack: string[]
  ): Promise<string> {
    try {
      const completion = await this.openai.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: 'system',
            content:
              'Tu es un expert en développement qui aide à créer des descriptions détaillées et actionables pour les étapes de projets.',
          },
          {
            role: 'user',
            content: `Améliore cette description d'étape de projet:

**Titre:** ${stepTitle}
**Description actuelle:** ${currentDescription}
**Technologies:** ${techStack.join(', ')}

Fournis une description améliorée qui:
- Est claire et actionable
- Inclut des conseils techniques spécifiques
- Mentionne les bonnes pratiques
- Reste concise (200-300 mots maximum)`,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      })

      return completion.choices[0]?.message?.content || currentDescription
    } catch (error) {
      console.error("❌ Erreur lors de l'amélioration de la description:", error)
      return currentDescription
    }
  }

  /**
   * Suggère des ressources additionnelles pour une étape
   */
  async suggestResources(stepTitle: string, techStack: string[]): Promise<Resource[]> {
    try {
      const completion = await this.openai.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: 'system',
            content: `Tu es un expert qui recommande des ressources d'apprentissage de qualité.
Réponds UNIQUEMENT avec un JSON valide au format:
{
  "resources": [
    {
      "type": "documentation" | "tutorial" | "video" | "article" | "course",
      "url": "URL réelle et fonctionnelle",
      "title": "Titre de la ressource"
    }
  ]
}`,
          },
          {
            role: 'user',
            content: `Suggère 3-5 ressources de qualité pour l'étape suivante:

**Étape:** ${stepTitle}
**Technologies:** ${techStack.join(', ')}

Privilégie:
- Documentation officielle
- Tutoriels reconnus (MDN, freeCodeCamp, etc.)
- Cours de plateformes réputées
- Articles de blogs techniques reconnus`,
          },
        ],
        temperature: 0.7,
        response_format: { type: 'json_object' },
      })

      const content = completion.choices[0]?.message?.content
      if (!content) {
        return []
      }

      const response = JSON.parse(content)
      return response.resources || []
    } catch (error) {
      console.error('❌ Erreur lors de la suggestion de ressources:', error)
      return []
    }
  }

  /**
   * Calcule le coût d'une requête OpenAI
   */
  calculateCost(tokensUsed: number): number {
    // Prix GPT-4 Turbo (estimation)
    // Input: $0.01 / 1K tokens
    // Output: $0.03 / 1K tokens
    // Estimation moyenne: $0.02 / 1K tokens
    return (tokensUsed / 1000) * 0.02
  }
}

export default new OpenAIService()

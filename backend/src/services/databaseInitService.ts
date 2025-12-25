import { db } from '../config/firebase'
import { FieldValue } from 'firebase-admin/firestore'

/**
 * Service d'initialisation de la base de données Firestore
 * Crée les collections et les documents de base si nécessaire
 */
export class DatabaseInitService {
  /**
   * Initialise toutes les collections nécessaires
   */
  static async initializeCollections(): Promise<void> {
    try {
      console.log('🔄 Initialisation des collections Firestore...')

      await this.ensureUsersCollection()
      await this.ensureProjectsCollection()
      await this.ensureRoadmapsCollection()
      await this.ensureStepsCollection()

      console.log('✅ Collections Firestore initialisées avec succès')
    } catch (error) {
      console.error("❌ Erreur lors de l'initialisation des collections:", error)
      throw error
    }
  }

  /**
   * Vérifie et crée la collection users si nécessaire
   */
  private static async ensureUsersCollection(): Promise<void> {
    const collectionRef = db.collection('users')
    const snapshot = await collectionRef.limit(1).get()

    if (snapshot.empty) {
      console.log('📝 Création de la collection "users"...')
      // Créer un document exemple (sera supprimé après le premier vrai utilisateur)
      await collectionRef.doc('_init').set({
        _placeholder: true,
        createdAt: FieldValue.serverTimestamp(),
      })
      console.log('✅ Collection "users" créée')
    } else {
      console.log('✓ Collection "users" existe déjà')
    }
  }

  /**
   * Vérifie et crée la collection projects si nécessaire
   */
  private static async ensureProjectsCollection(): Promise<void> {
    const collectionRef = db.collection('projects')
    const snapshot = await collectionRef.limit(1).get()

    if (snapshot.empty) {
      console.log('📝 Création de la collection "projects"...')
      await collectionRef.doc('_init').set({
        _placeholder: true,
        createdAt: FieldValue.serverTimestamp(),
      })
      console.log('✅ Collection "projects" créée')
    } else {
      console.log('✓ Collection "projects" existe déjà')
    }
  }

  /**
   * Vérifie et crée la collection roadmaps si nécessaire
   */
  private static async ensureRoadmapsCollection(): Promise<void> {
    const collectionRef = db.collection('roadmaps')
    const snapshot = await collectionRef.limit(1).get()

    if (snapshot.empty) {
      console.log('📝 Création de la collection "roadmaps"...')
      await collectionRef.doc('_init').set({
        _placeholder: true,
        createdAt: FieldValue.serverTimestamp(),
      })
      console.log('✅ Collection "roadmaps" créée')
    } else {
      console.log('✓ Collection "roadmaps" existe déjà')
    }
  }

  /**
   * Vérifie et crée la collection steps si nécessaire
   */
  private static async ensureStepsCollection(): Promise<void> {
    const collectionRef = db.collection('steps')
    const snapshot = await collectionRef.limit(1).get()

    if (snapshot.empty) {
      console.log('📝 Création de la collection "steps"...')
      await collectionRef.doc('_init').set({
        _placeholder: true,
        createdAt: FieldValue.serverTimestamp(),
      })
      console.log('✅ Collection "steps" créée')
    } else {
      console.log('✓ Collection "steps" existe déjà')
    }
  }

  /**
   * Supprime les documents placeholder
   */
  static async cleanupPlaceholders(): Promise<void> {
    try {
      console.log('🧹 Nettoyage des documents placeholder...')

      const collections = ['users', 'projects', 'roadmaps', 'steps']

      for (const collectionName of collections) {
        const docRef = db.collection(collectionName).doc('_init')
        const doc = await docRef.get()

        if (doc.exists && doc.data()?._placeholder) {
          await docRef.delete()
          console.log(`✅ Placeholder supprimé de "${collectionName}"`)
        }
      }

      console.log('✅ Nettoyage terminé')
    } catch (error) {
      console.error('❌ Erreur lors du nettoyage:', error)
    }
  }

  /**
   * Crée les index Firestore recommandés (à exécuter manuellement via Firebase CLI)
   */
  static getRecommendedIndexes(): string[] {
    return [
      'Collection: projects, Fields: userId (Ascending), createdAt (Descending)',
      'Collection: roadmaps, Fields: projectId (Ascending), createdAt (Descending)',
      'Collection: steps, Fields: roadmapId (Ascending), order (Ascending)',
      'Collection: users, Fields: email (Ascending)',
    ]
  }

  /**
   * Affiche les index recommandés
   */
  static displayRecommendedIndexes(): void {
    console.log('\n📋 Index Firestore recommandés :')
    this.getRecommendedIndexes().forEach((index, i) => {
      console.log(`${i + 1}. ${index}`)
    })
    console.log('\n💡 Créez ces index dans la console Firebase pour de meilleures performances\n')
  }
}

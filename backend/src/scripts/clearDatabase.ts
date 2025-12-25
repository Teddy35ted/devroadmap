import { db } from '../config/firebase'

/**
 * Script pour vider toutes les collections Firestore
 * ATTENTION: Cela supprime TOUTES les données !
 */
async function clearDatabase() {
  console.log('⚠️  ATTENTION: Ce script va supprimer TOUTES les données de Firestore')
  console.log('🔄 Début de la suppression...\n')

  const collections = ['users', 'projects', 'roadmaps', 'steps']

  for (const collectionName of collections) {
    try {
      const collectionRef = db.collection(collectionName)
      const snapshot = await collectionRef.get()

      if (snapshot.empty) {
        console.log(`✓ Collection "${collectionName}" est déjà vide`)
        continue
      }

      console.log(`🗑️  Suppression de ${snapshot.size} documents dans "${collectionName}"...`)

      const batch = db.batch()
      snapshot.docs.forEach(doc => {
        batch.delete(doc.ref)
      })

      await batch.commit()
      console.log(`✅ Collection "${collectionName}" vidée avec succès`)
    } catch (error) {
      console.error(`❌ Erreur lors de la suppression de "${collectionName}":`, error)
    }
  }

  console.log('\n✅ Base de données vidée avec succès !')
  console.log('💡 Vous pouvez maintenant créer de nouveaux utilisateurs de test\n')
  process.exit(0)
}

// Exécuter le script
clearDatabase().catch(error => {
  console.error('❌ Erreur:', error)
  process.exit(1)
})

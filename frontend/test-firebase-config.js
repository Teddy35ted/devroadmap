// Script de test rapide pour Firebase
// Exécutez: node test-firebase-config.js

require('dotenv').config({ path: '.env.local' })

console.log('\n🔍 Vérification de la configuration Firebase\n')

const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

let hasErrors = false

// Vérification de chaque clé
Object.entries(config).forEach(([key, value]) => {
  const formattedKey = `NEXT_PUBLIC_FIREBASE_${key.replace(/([A-Z])/g, '_$1').toUpperCase()}`

  if (!value) {
    console.log(`❌ ${formattedKey} est manquant`)
    hasErrors = true
  } else if (value.includes('your_') || value.includes('_here')) {
    console.log(`⚠️  ${formattedKey} contient une valeur placeholder: ${value}`)
    hasErrors = true
  } else {
    console.log(`✅ ${formattedKey} configuré`)
  }
})

console.log('\n📊 Résumé:\n')

if (hasErrors) {
  console.log('❌ Configuration Firebase INCOMPLÈTE')
  console.log('\n📝 Actions requises:')
  console.log('1. Allez sur https://console.firebase.google.com/')
  console.log('2. Sélectionnez votre projet "devroad-2161b"')
  console.log('3. Paramètres ⚙️ → Project Settings')
  console.log('4. Section "Your apps" → Ajoutez une app Web')
  console.log('5. Copiez les valeurs dans frontend/.env.local')
  console.log('\n📄 Consultez: CONFIGURATION_FIREBASE.md pour plus de détails\n')
} else {
  console.log('✅ Configuration Firebase COMPLÈTE')
  console.log('\n🚀 Vous pouvez maintenant:')
  console.log('1. Démarrer le backend: cd backend && npm run dev')
  console.log('2. Démarrer le frontend: cd frontend && npm run dev')
  console.log("3. Tester l'inscription: http://localhost:3000/register")
  console.log('\n📄 Consultez: GUIDE_TEST_AUTHENTIFICATION.md pour les tests\n')
}

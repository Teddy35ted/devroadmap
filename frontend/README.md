# SmartTraject Frontend

Application Next.js 14 pour la génération de roadmaps techniques intelligentes.

## 🚀 Technologies

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Authentication**: Firebase Auth
- **UI Components**: Shadcn/ui
- **Form Validation**: React Hook Form + Zod

## 📦 Installation

```bash
npm install
```

## ⚙️ Configuration

Créer un fichier `.env.local` à la racine du dossier frontend:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## 🏃 Développement

```bash
npm run dev
```

L'application sera accessible sur http://localhost:3000

## 🏗️ Build

```bash
npm run build
npm start
```

## 🧪 Tests

```bash
# Tests unitaires
npm test

# Tests en mode watch
npm run test:watch

# Coverage
npm run test:coverage

# Tests E2E
npm run test:e2e
```

## 📁 Structure

```
src/
├── app/                # Next.js App Router
│   ├── (auth)/        # Pages d'authentification
│   ├── dashboard/     # Dashboard utilisateur
│   └── layout.tsx     # Layout principal
├── components/
│   ├── ui/            # Composants UI (Shadcn)
│   ├── auth/          # Composants d'authentification
│   ├── project/       # Composants de projets
│   └── roadmap/       # Composants de roadmap
├── lib/
│   ├── firebase.ts    # Configuration Firebase
│   ├── api.ts         # Client API
│   ├── utils.ts       # Utilitaires
│   └── validations.ts # Schémas Zod
├── hooks/             # Custom hooks
├── contexts/          # React contexts
└── types/             # Types TypeScript
```

## 🎨 Composants UI

Les composants UI sont basés sur Shadcn/ui et Radix UI:

- Button
- Input
- Textarea
- Card
- Dialog
- Select
- Toast
- Et plus...

## 📝 Conventions de code

- Utiliser TypeScript strict
- Composants fonctionnels avec hooks
- Nommage: PascalCase pour les composants, camelCase pour les fonctions
- Utiliser les Server Components par défaut (Next.js 14)
- Ajouter "use client" uniquement si nécessaire

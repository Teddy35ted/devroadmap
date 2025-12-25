# SmartTraject

Plateforme de génération de roadmaps techniques intelligentes pour développeurs.

## 📋 Description

SmartTraject est une application fullstack qui permet aux développeurs de générer automatiquement des roadmaps de développement personnalisées grâce à l'intelligence artificielle.

## 🚀 Stack Technique

### Frontend

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Authentication**: Firebase Auth
- **UI Library**: Shadcn/ui
- **Forms**: React Hook Form + Zod

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Authentication**: Firebase Admin SDK
- **Database**: Firestore
- **Storage**: Firebase Storage
- **AI Integration**: OpenAI API

### Infrastructure

- **Frontend Hosting**: Vercel
- **Backend Hosting**: Railway/Render
- **Database**: Firebase Firestore
- **Authentication**: Firebase Authentication
- **Storage**: Firebase Storage
- **Monitoring**: Sentry + Firebase Analytics

## 📁 Structure du Projet

```
smarttraject/
├── frontend/          # Application Next.js
├── backend/           # API Express.js
├── package.json       # Workspace root
└── README.md
```

## 🛠️ Installation

### Prérequis

- Node.js >= 18.0.0
- npm >= 9.0.0
- Compte Firebase
- Clé API OpenAI

### Installation Rapide

**Méthode automatique (Recommandé)** :

```powershell
.\install.ps1
```

**Méthode manuelle** :

```bash
npm install
cd frontend && npm install
cd ../backend && npm install
```

### Configuration

1. **Frontend** - Créer `frontend/.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_API_URL=http://localhost:5000
```

2. **Backend** - Créer `backend/.env`:

```env
PORT=5000
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_client_email
FIREBASE_PRIVATE_KEY=your_private_key
OPENAI_API_KEY=your_openai_key
```

## 🚀 Développement

```bash
# Lancer le frontend et le backend simultanément
npm run dev

# Lancer uniquement le frontend
npm run dev:frontend

# Lancer uniquement le backend
npm run dev:backend
```

## 🏗️ Build

```bash
# Build tout le projet
npm run build

# Build frontend uniquement
npm run build:frontend

# Build backend uniquement
npm run build:backend
```

## 🧪 Tests

```bash
# Exécuter tous les tests
npm test

# Tests frontend uniquement
npm run test:frontend

# Tests backend uniquement
npm run test:backend
```

## 🔒 Sécurité

### État Actuel : ✅ Production-Ready

**Dernière revue** : 20 novembre 2025

#### Vulnérabilités Corrigées

- ✅ **Next.js 14.2.33** : 10 vulnérabilités critiques (Cache Poisoning, SSRF, DoS, etc.)
- ✅ **jspdf 3.0.4** : XSS corrigé

#### Vulnérabilités Acceptées (Non Exploitables)

- ⚠️ **undici** (10 modérées) : Via Firebase, non exploitable dans notre contexte
- ⚠️ **glob** (3 hautes) : Via ESLint, non exploitable (pas d'usage CLI)

**Note de sécurité** : 🟢 **8.5/10** - Excellent

Pour plus de détails, consulter :

- 📄 [README_SECURITY.md](./README_SECURITY.md) - Résumé rapide
- 📄 [EXPLICATION_VULNERABILITES.md](./EXPLICATION_VULNERABILITES.md) - Explications simples
- 📄 [DOC_SECURITY_INDEX.md](./DOC_SECURITY_INDEX.md) - Index complet

**Prochaine revue** : Mars 2026 (Migration Firebase 11.x)

## 📦 Déploiement

### Frontend (Vercel)

1. Connecter le repository GitHub à Vercel
2. Configurer les variables d'environnement
3. Le déploiement se fait automatiquement

### Backend (Railway/Render)

1. Connecter le repository GitHub
2. Configurer les variables d'environnement
3. Définir le build command: `cd backend && npm run build`
4. Définir le start command: `cd backend && npm start`

## 📊 Phases de Développement

### Phase 1: Setup et Authentification (2 semaines)

- Initialisation projet Next.js + Firebase
- Configuration Firebase Auth (email + Google)
- Pages login/register/profile
- Middleware d'authentification

### Phase 2: Gestion des Projets (3 semaines)

- CRUD projets Firestore
- Dashboard utilisateur
- Formulaires création/édition projet

### Phase 3: Intégration IA (3 semaines)

- Backend Express.js + Firebase Admin
- Service OpenAI intégration
- Parsing des réponses IA
- Gestion des crédits IA

### Phase 4: Interface Roadmap (2 semaines)

- Composants d'affichage roadmap
- Système de progression
- Export PDF/Markdown

## 💰 Coûts Estimés

- **Firebase**: ~$25-50/mois (échelle initiale)
- **OpenAI**: ~$100-200/mois (1000 générations/mois)
- **Hosting**: ~$20-50/mois

## 📝 Licence

MIT

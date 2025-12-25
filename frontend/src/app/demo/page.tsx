'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PageLayout } from '@/components/layout/PageLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FeatureCard } from '@/components/ui/FeatureCard'
import {
  Sparkles,
  ArrowRight,
  Code,
  Zap,
  Target,
  CheckCircle,
  Clock,
  Users,
  TrendingUp,
  Play,
  Star,
} from 'lucide-react'

export default function DemoPage() {
  const [activeDemo, setActiveDemo] = useState<'web' | 'mobile' | 'backend'>('web')

  const demoProjects = {
    web: {
      title: 'Application E-commerce React',
      description: 'Créer une boutique en ligne complète avec React, Node.js et MongoDB',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      duration: '3 mois',
      level: 'Intermédiaire',
      steps: 12,
    },
    mobile: {
      title: 'App iOS de Fitness',
      description: 'Développer une application de suivi fitness avec React Native et Firebase',
      tech: ['React Native', 'Firebase', 'Redux', 'Charts'],
      duration: '2 mois',
      level: 'Débutant',
      steps: 8,
    },
    backend: {
      title: 'API Microservices',
      description: 'Construire une architecture microservices avec Docker et Kubernetes',
      tech: ['Node.js', 'Docker', 'Kubernetes', 'PostgreSQL'],
      duration: '4 mois',
      level: 'Avancé',
      steps: 16,
    },
  }

  const currentProject = demoProjects[activeDemo]

  return (
    <PageLayout background="gradient">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-primary/60 bg-clip-text text-transparent mb-4">
            Découvrez SmartTraject en action
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explorez comment notre IA génère des roadmaps techniques personnalisées adaptées à vos
            projets
          </p>
        </div>

        {/* Sélecteur de démo */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-lg border border-primary/20 bg-card p-1">
            <button
              onClick={() => setActiveDemo('web')}
              className={`px-4 py-2 rounded-md transition-all ${
                activeDemo === 'web' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
              }`}
            >
              Web
            </button>
            <button
              onClick={() => setActiveDemo('mobile')}
              className={`px-4 py-2 rounded-md transition-all ${
                activeDemo === 'mobile' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
              }`}
            >
              Mobile
            </button>
            <button
              onClick={() => setActiveDemo('backend')}
              className={`px-4 py-2 rounded-md transition-all ${
                activeDemo === 'backend' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
              }`}
            >
              Backend
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Carte principale du projet */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-xl bg-gradient-to-br from-card to-card/90 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {currentProject.level}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {currentProject.duration}
                  </div>
                </div>
                <CardTitle className="text-2xl">{currentProject.title}</CardTitle>
                <CardDescription className="text-base">
                  {currentProject.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Technologies */}
                <div>
                  <h4 className="font-semibold mb-3">Technologies utilisées</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentProject.tech.map((tech, index) => (
                      <Badge key={index} variant="outline" className="border-primary/30">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Exemple de roadmap */}
                <div>
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    Exemple de roadmap générée
                  </h4>
                  <div className="space-y-3">
                    {[
                      "Configuration de l'environnement de développement",
                      "Mise en place de l'architecture de base",
                      'Implémentation des fonctionnalités principales',
                      'Tests et déploiement',
                      'Optimisation et monitoring',
                    ].map((step, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                      >
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                          {index + 1}
                        </div>
                        <span className="text-sm">{step}</span>
                        <CheckCircle className="h-4 w-4 text-green-500 ml-auto" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{currentProject.steps}</div>
                    <p className="text-xs text-muted-foreground">Étapes</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">85%</div>
                    <p className="text-xs text-muted-foreground">Précision</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">2h</div>
                    <p className="text-xs text-muted-foreground">Temps de génération</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Carte d'action */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/5 to-primary/10">
              <CardHeader>
                <CardTitle className="text-xl">Prêt à commencer ?</CardTitle>
                <CardDescription>
                  Générez votre propre roadmap personnalisée en quelques minutes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Link href="/register">
                  <Button className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Commencer gratuitement
                  </Button>
                </Link>
                <p className="text-xs text-muted-foreground text-center">
                  10 crédits IA offerts à l'inscription
                </p>
              </CardContent>
            </Card>

            {/* Fonctionnalités */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Fonctionnalités principales</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    icon: Zap,
                    title: 'Génération instantanée',
                    description: 'Roadmap en moins de 2 minutes',
                  },
                  {
                    icon: Target,
                    title: 'Personnalisé',
                    description: 'Adapté à votre niveau et stack',
                  },
                  { icon: Users, title: 'Communauté', description: 'Partagez et collaborez' },
                  { icon: TrendingUp, title: 'Suivi', description: 'Progression étape par étape' },
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <feature.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Témoignage */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/80">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  "SmartTraject m'a permis de structurer mon apprentissage et de passer de junior à
                  développeur senior en 6 mois."
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Marie D.</p>
                    <p className="text-xs text-muted-foreground">Développeuse Fullstack</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Section features */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Pourquoi les développeurs nous choisissent</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <FeatureCard
              title="IA Avancée"
              description="Notre technologie analyse des milliers de projets pour créer la roadmap parfaite"
              icon={Sparkles}
            />
            <FeatureCard
              title="Mise à jour continue"
              description="Les roadmaps évoluent avec les nouvelles technologies et tendances du marché"
              icon={TrendingUp}
            />
            <FeatureCard
              title="Résultats prouvés"
              description="Plus de 10 000 développeurs ont accéléré leur carrière avec SmartTraject"
              icon={Target}
            />
          </div>
        </div>

        {/* CTA final */}
        <div className="mt-16 text-center">
          <Card className="border-0 shadow-xl bg-gradient-to-br from-primary/5 to-primary/10">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold mb-4">
                Prêt à accélérer votre parcours de développement ?
              </h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Rejoignez des milliers de développeurs qui utilisent SmartTraject pour structurer
                leur apprentissage et atteindre leurs objectifs plus rapidement.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/register">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all"
                  >
                    <Sparkles className="mr-2 h-5 w-5" />
                    Commencer gratuitement
                  </Button>
                </Link>
                <Link href="/login">
                  <Button
                    size="lg"
                    variant="outline"
                    className="hover:bg-primary/5 hover:border-primary/50 transition-all"
                  >
                    Se connecter
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageLayout>
  )
}

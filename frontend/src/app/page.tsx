import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { PageLayout } from '@/components/layout/PageLayout'
import { FeatureCard } from '@/components/ui/FeatureCard'
import { Sparkles, Zap, Target, TrendingUp } from 'lucide-react'

export default function HomePage() {
  return (
    <PageLayout background="gradient">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="animate-float mb-6">
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-balance">
            Générez votre roadmap technique
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              en quelques minutes
            </span>
          </h1>
        </div>
        <p className="mx-auto mb-8 max-w-2xl text-xl text-muted-foreground text-balance leading-relaxed">
          SmartTraject utilise l'intelligence artificielle pour créer des roadmaps de développement
          personnalisées adaptées à vos projets.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/register">
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all animate-gradient"
            >
              Commencer gratuitement
            </Button>
          </Link>
          <Link href="/demo">
            <Button
              size="lg"
              variant="outline"
              className="border-primary/30 hover:bg-primary/5 hover:border-primary/50 transition-all"
            >
              Voir une démo
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-balance">
            Pourquoi choisir SmartTraject ?
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              title="IA Puissante"
              description="Propulsé par GPT-4 pour générer des roadmaps pertinentes et détaillées"
              icon={Sparkles}
            />
            <FeatureCard
              title="Rapidité"
              description="Obtenez votre roadmap complète en quelques secondes seulement"
              icon={Zap}
            />
            <FeatureCard
              title="Personnalisé"
              description="Adapté à votre stack technique et niveau de compétence"
              icon={Target}
            />
            <FeatureCard
              title="Suivi de Progression"
              description="Suivez votre avancement étape par étape avec des indicateurs visuels"
              icon={TrendingUp}
            />
          </div>
        </div>
      </section>
    </PageLayout>
  )
}

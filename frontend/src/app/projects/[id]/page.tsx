'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import projectService from '@/services/projectService'
import roadmapService from '@/services/roadmapService'
import { Project } from '@/types'
import { useToast } from '@/hooks/use-toast'
import {
  Sparkles,
  Calendar,
  Code,
  Target,
  Edit,
  Trash2,
  Rocket,
  ArrowLeft,
  CreditCard,
} from 'lucide-react'

export default function ProjectDetailPage() {
  const params = useParams()
  const projectId = params?.id as string
  const { user, firebaseUser, loading: authLoading } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [hasRoadmap, setHasRoadmap] = useState(false)

  useEffect(() => {
    if (!authLoading && !firebaseUser) {
      router.push('/login')
    }
  }, [authLoading, firebaseUser, router])

  useEffect(() => {
    if (firebaseUser && projectId) {
      loadProject()
      checkRoadmap()
    }
  }, [firebaseUser, projectId])

  const loadProject = async () => {
    try {
      setLoading(true)
      const data = await projectService.getProjectById(projectId)
      setProject(data)
    } catch (error: any) {
      toast({
        title: 'Erreur',
        description: error.message || 'Impossible de charger le projet',
        variant: 'destructive',
      })
      router.push('/projects')
    } finally {
      setLoading(false)
    }
  }

  const checkRoadmap = async () => {
    try {
      const roadmaps = await roadmapService.getProjectRoadmaps(projectId)
      setHasRoadmap(roadmaps.length > 0)
    } catch (error) {
      setHasRoadmap(false)
    }
  }

  const handleGenerateRoadmap = async () => {
    if (!user || user.aiCredits <= 0) {
      toast({
        title: 'Crédits insuffisants',
        description: "Vous n'avez plus de crédits IA. Veuillez en acheter.",
        variant: 'destructive',
      })
      return
    }

    setGenerating(true)
    try {
      await roadmapService.generateRoadmap(projectId)
      toast({
        title: 'Roadmap générée !',
        description: 'Votre roadmap a été générée avec succès',
      })
      router.push(`/projects/${projectId}/roadmap`)
    } catch (error: any) {
      toast({
        title: 'Erreur',
        description: error.message || 'Impossible de générer la roadmap',
        variant: 'destructive',
      })
    } finally {
      setGenerating(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) return

    try {
      await projectService.deleteProject(projectId)
      toast({
        title: 'Projet supprimé',
        description: 'Le projet a été supprimé avec succès',
      })
      router.push('/projects')
    } catch (error: any) {
      toast({
        title: 'Erreur',
        description: error.message || 'Impossible de supprimer le projet',
        variant: 'destructive',
      })
    }
  }

  if (authLoading || loading || !project) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Sparkles className="h-12 w-12 animate-pulse text-primary" />
      </div>
    )
  }

  const statusColors = {
    draft: 'bg-gray-500',
    in_progress: 'bg-primary',
    completed: 'bg-green-500',
    archived: 'bg-gray-400',
  }

  const statusLabels = {
    draft: 'Brouillon',
    in_progress: 'En cours',
    completed: 'Terminé',
    archived: 'Archivé',
  }

  const complexityColors = {
    débutant: 'bg-green-500',
    intermédiaire: 'bg-yellow-500',
    expert: 'bg-red-500',
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-gradient-to-br from-primary/5 via-background to-primary/10 py-8">
        <div className="container mx-auto max-w-4xl px-4">
          {/* Bouton retour */}
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour
          </Button>

          {/* En-tête */}
          <div className="mb-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h1 className="text-4xl font-bold">{project.title}</h1>
                  <Badge className={`${statusColors[project.status]} text-white`}>
                    {statusLabels[project.status]}
                  </Badge>
                </div>
                <p className="text-muted-foreground">
                  Créé le {new Date(project.createdAt).toLocaleDateString('fr-FR')}
                </p>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => router.push(`/projects/${projectId}/edit`)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="destructive" size="icon" onClick={handleDelete}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Contenu principal */}
          <div className="space-y-6">
            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap text-muted-foreground">{project.description}</p>
              </CardContent>
            </Card>

            {/* Technologies */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  Stack Technique
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, index) => (
                    <Badge key={index} variant="outline" className="border-primary/30 bg-primary/5">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Complexité et Résultat */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Niveau de Complexité</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge
                    className={`${
                      complexityColors[project.complexity]
                    } text-white text-lg px-4 py-2`}
                  >
                    {project.complexity}
                  </Badge>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Résultat Souhaité
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{project.desiredOutput}</p>
                </CardContent>
              </Card>
            </div>

            {/* Actions Roadmap */}
            <Card className="border-primary/50 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Roadmap IA
                </CardTitle>
                <CardDescription>
                  {hasRoadmap
                    ? 'Votre roadmap est prête !'
                    : "Générez une roadmap personnalisée avec l'IA"}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                {hasRoadmap ? (
                  <Link href={`/projects/${projectId}/roadmap`} className="flex-1">
                    <Button className="w-full" size="lg">
                      <Rocket className="mr-2 h-5 w-5" />
                      Voir la roadmap
                    </Button>
                  </Link>
                ) : (
                  <>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-sm">
                        <CreditCard className="h-4 w-4 text-primary" />
                        <span>Coût: 1 crédit IA</span>
                        <span className="text-muted-foreground">
                          (vous avez {user?.aiCredits || 0} crédits)
                        </span>
                      </div>
                    </div>
                    <Button
                      onClick={handleGenerateRoadmap}
                      disabled={generating || !user || user.aiCredits <= 0}
                      size="lg"
                    >
                      {generating ? (
                        <>
                          <Sparkles className="mr-2 h-5 w-5 animate-pulse" />
                          Génération...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 h-5 w-5" />
                          Générer la roadmap
                        </>
                      )}
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

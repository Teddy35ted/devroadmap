'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { StepCard } from '@/components/roadmap/StepCard'
import { ProgressBar } from '@/components/roadmap/ProgressBar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import projectService from '@/services/projectService'
import roadmapService from '@/services/roadmapService'
import { Project, Step } from '@/types'
import { Roadmap as RoadmapType } from '@/services/roadmapService'
import { useToast } from '@/hooks/use-toast'
import { Sparkles, ArrowLeft, Trash2, CheckCircle2, Clock, Circle } from 'lucide-react'

export default function RoadmapPage() {
  const params = useParams()
  const projectId = params?.id as string
  const { firebaseUser, loading: authLoading } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const [project, setProject] = useState<Project | null>(null)
  const [roadmap, setRoadmap] = useState<RoadmapType | null>(null)
  const [steps, setSteps] = useState<Step[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !firebaseUser) {
      router.push('/login')
    }
  }, [authLoading, firebaseUser, router])

  useEffect(() => {
    if (firebaseUser && projectId) {
      loadData()
    }
  }, [firebaseUser, projectId])

  const loadData = async () => {
    try {
      setLoading(true)
      const [projectData, roadmaps] = await Promise.all([
        projectService.getProjectById(projectId),
        roadmapService.getProjectRoadmaps(projectId),
      ])

      setProject(projectData)

      if (roadmaps.length === 0) {
        toast({
          title: 'Aucune roadmap',
          description: "Générez d'abord une roadmap pour ce projet",
          variant: 'destructive',
        })
        router.push(`/projects/${projectId}`)
        return
      }

      const currentRoadmap = roadmaps[0]
      setRoadmap(currentRoadmap)

      const stepsData = await roadmapService.getRoadmapSteps(currentRoadmap.id)
      // Convertir RoadmapStep en Step (ajout de order et estimatedDuration)
      const convertedSteps = stepsData.map(step => ({
        ...step,
        order: step.position || 0,
        estimatedDuration: step.estimatedDuration || `${step.estimatedDays || 0} jours`,
      }))
      setSteps(convertedSteps.sort((a, b) => a.order - b.order))
    } catch (error: any) {
      toast({
        title: 'Erreur',
        description: error.message || 'Impossible de charger la roadmap',
        variant: 'destructive',
      })
      router.push('/projects')
    } finally {
      setLoading(false)
    }
  }

  const handleToggleStep = async (stepId: string) => {
    const step = steps.find(s => s.id === stepId)
    if (!step) return

    let newStatus: 'not_started' | 'in_progress' | 'completed'

    if (step.status === 'not_started') {
      newStatus = 'in_progress'
    } else if (step.status === 'in_progress') {
      newStatus = 'completed'
    } else {
      newStatus = 'not_started'
    }

    try {
      await roadmapService.updateStepStatus(stepId, newStatus)
      toast({
        title: 'Statut mis à jour',
        description: `L'étape est maintenant: ${
          newStatus === 'not_started'
            ? 'À faire'
            : newStatus === 'in_progress'
            ? 'En cours'
            : 'Terminée'
        }`,
      })
      loadData()
    } catch (error: any) {
      toast({
        title: 'Erreur',
        description: error.message || 'Impossible de mettre à jour le statut',
        variant: 'destructive',
      })
    }
  }

  const handleDeleteRoadmap = async () => {
    if (!roadmap) return
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette roadmap ?')) return

    try {
      await roadmapService.deleteRoadmap(roadmap.id)
      toast({
        title: 'Roadmap supprimée',
        description: 'La roadmap a été supprimée avec succès',
      })
      router.push(`/projects/${projectId}`)
    } catch (error: any) {
      toast({
        title: 'Erreur',
        description: error.message || 'Impossible de supprimer la roadmap',
        variant: 'destructive',
      })
    }
  }

  if (authLoading || loading || !project || !roadmap) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Sparkles className="h-12 w-12 animate-pulse text-primary" />
      </div>
    )
  }

  const completedSteps = steps.filter(s => s.status === 'completed').length
  const inProgressSteps = steps.filter(s => s.status === 'in_progress').length
  const notStartedSteps = steps.filter(s => s.status === 'not_started').length

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-gradient-to-br from-primary/5 via-background to-primary/10 py-8">
        <div className="container mx-auto max-w-5xl px-4">
          {/* Bouton retour */}
          <Button
            variant="ghost"
            onClick={() => router.push(`/projects/${projectId}`)}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour au projet
          </Button>

          {/* En-tête */}
          <div className="mb-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h1 className="text-4xl font-bold mb-2">{project.title}</h1>
                <p className="text-muted-foreground">Roadmap de développement</p>
              </div>
              <Button variant="destructive" size="icon" onClick={handleDeleteRoadmap}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Statistiques de progression */}
          <div className="mb-8 grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Progression globale</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">
                  {steps.length > 0 ? Math.round((completedSteps / steps.length) * 100) : 0}%
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-sm font-medium">Terminées</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{completedSteps}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-sm font-medium">En cours</CardTitle>
                <Clock className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{inProgressSteps}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-sm font-medium">À faire</CardTitle>
                <Circle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{notStartedSteps}</div>
              </CardContent>
            </Card>
          </div>

          {/* Barre de progression */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <ProgressBar
                current={completedSteps}
                total={steps.length}
                label="Progression des étapes"
              />
            </CardContent>
          </Card>

          {/* Informations de la roadmap */}
          <Card className="mb-8 border-primary/50 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Informations de la Roadmap
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Durée estimée totale:</span>
                <span className="font-medium">
                  {roadmap.estimatedDuration || `${roadmap.totalEstimatedDays || 0} jours`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Nombre d'étapes:</span>
                <span className="font-medium">{steps.length} étapes</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Créée le:</span>
                <span className="font-medium">
                  {new Date(roadmap.createdAt || roadmap.generatedAt).toLocaleDateString('fr-FR')}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Liste des étapes */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Étapes de développement</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Cliquez sur une étape pour changer son statut (À faire → En cours → Terminée)
            </p>

            {steps.map(step => (
              <StepCard key={step.id} step={step} onToggle={handleToggleStep} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

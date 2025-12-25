'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ProjectCard } from '@/components/project/ProjectCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import projectService from '@/services/projectService'
import { Project } from '@/types'
import { Plus, Search, Sparkles, FolderOpen } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export default function ProjectsPage() {
  const { firebaseUser, loading: authLoading } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [projects, setProjects] = useState<Project[]>([])
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    if (!authLoading && !firebaseUser) {
      router.push('/login')
    }
  }, [authLoading, firebaseUser, router])

  useEffect(() => {
    if (firebaseUser) {
      loadProjects()
    }
  }, [firebaseUser])

  useEffect(() => {
    if (searchQuery) {
      const filtered = projects.filter(
        project =>
          project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          project.techStack.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()))
      )
      setFilteredProjects(filtered)
    } else {
      setFilteredProjects(projects)
    }
  }, [searchQuery, projects])

  const loadProjects = async () => {
    try {
      setLoading(true)
      const data = await projectService.getUserProjects()
      setProjects(data)
      setFilteredProjects(data)
    } catch (error: any) {
      toast({
        title: 'Erreur',
        description: error.message || 'Impossible de charger les projets',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteProject = async (projectId: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) return

    try {
      await projectService.deleteProject(projectId)
      toast({
        title: 'Projet supprimé',
        description: 'Le projet a été supprimé avec succès',
      })
      loadProjects()
    } catch (error: any) {
      toast({
        title: 'Erreur',
        description: error.message || 'Impossible de supprimer le projet',
        variant: 'destructive',
      })
    }
  }

  if (authLoading || !firebaseUser) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Sparkles className="h-12 w-12 animate-pulse text-primary" />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <div className="container mx-auto px-4 py-8">
          {/* En-tête */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold">Mes Projets</h1>
              <p className="mt-2 text-muted-foreground">
                Gérez tous vos projets en un seul endroit
              </p>
            </div>
            <Link href="/projects/new">
              <Button size="lg" className="gap-2">
                <Plus className="h-5 w-5" />
                Nouveau projet
              </Button>
            </Link>
          </div>

          {/* Barre de recherche */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Rechercher un projet..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Liste des projets */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Sparkles className="h-8 w-8 animate-pulse text-primary" />
            </div>
          ) : !filteredProjects || filteredProjects.length === 0 ? (
            <div className="rounded-lg border bg-card py-12 text-center">
              <FolderOpen className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">
                {searchQuery ? 'Aucun projet trouvé' : 'Aucun projet'}
              </h3>
              <p className="mt-2 text-muted-foreground">
                {searchQuery
                  ? "Essayez avec d'autres mots-clés"
                  : 'Commencez par créer votre premier projet'}
              </p>
              {!searchQuery && (
                <Link href="/projects/new">
                  <Button className="mt-4">
                    <Plus className="mr-2 h-4 w-4" />
                    Créer un projet
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            <>
              <div className="mb-4 text-sm text-muted-foreground">
                {filteredProjects?.length || 0} projet
                {(filteredProjects?.length || 0) > 1 ? 's' : ''} trouvé
                {(filteredProjects?.length || 0) > 1 ? 's' : ''}
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects?.map(project => (
                  <ProjectCard key={project.id} project={project} onDelete={handleDeleteProject} />
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

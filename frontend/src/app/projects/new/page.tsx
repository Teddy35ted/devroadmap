'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import projectService from '@/services/projectService'
import { TECH_STACKS, COMPLEXITY_LEVELS } from '@/lib/constants/options'
import { useToast } from '@/hooks/use-toast'
import { Sparkles, Plus, X } from 'lucide-react'
import { useEffect } from 'react'

export default function NewProjectPage() {
  const { firebaseUser, loading: authLoading } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [techStack, setTechStack] = useState<string[]>([])
  const [customTech, setCustomTech] = useState('')
  const [complexity, setComplexity] = useState<'débutant' | 'intermédiaire' | 'expert'>('débutant')
  const [desiredOutput, setDesiredOutput] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!authLoading && !firebaseUser) {
      router.push('/login')
    }
  }, [authLoading, firebaseUser, router])

  const handleAddTech = (tech: string) => {
    if (!techStack.includes(tech)) {
      setTechStack([...techStack, tech])
    }
  }

  const handleAddCustomTech = () => {
    if (customTech && !techStack.includes(customTech)) {
      setTechStack([...techStack, customTech])
      setCustomTech('')
    }
  }

  const handleRemoveTech = (tech: string) => {
    setTechStack(techStack.filter(t => t !== tech))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (techStack.length === 0) {
      toast({
        title: 'Erreur',
        description: 'Veuillez sélectionner au moins une technologie',
        variant: 'destructive',
      })
      return
    }

    setLoading(true)

    try {
      const project = await projectService.createProject({
        title,
        description,
        techStack,
        complexity,
        desiredOutput,
      })

      toast({
        title: 'Projet créé !',
        description: 'Votre projet a été créé avec succès',
      })

      router.push(`/projects/${project.id}`)
    } catch (error: any) {
      toast({
        title: 'Erreur',
        description: error.message || 'Impossible de créer le projet',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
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

      <main className="flex-1 bg-gradient-to-br from-primary/5 via-background to-primary/10 py-8">
        <div className="container mx-auto max-w-3xl px-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl">Nouveau Projet</CardTitle>
              <CardDescription>
                Décrivez votre projet pour générer une roadmap personnalisée
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Titre */}
                <div className="space-y-2">
                  <Label htmlFor="title">
                    Titre du projet <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="title"
                    placeholder="Ex: Application de gestion de tâches"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                    minLength={3}
                    maxLength={100}
                  />
                  <p className="text-sm text-muted-foreground">{title.length}/100 caractères</p>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">
                    Description détaillée <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Décrivez votre projet en détail (minimum 300 caractères)..."
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    required
                    minLength={300}
                    maxLength={2000}
                    rows={8}
                  />
                  <p className="text-sm text-muted-foreground">
                    {description.length}/2000 caractères (minimum 300)
                  </p>
                </div>

                {/* Technologies */}
                <div className="space-y-4">
                  <Label>
                    Stack technique <span className="text-destructive">*</span>
                  </Label>

                  {/* Technologies sélectionnées */}
                  {techStack.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {techStack.map(tech => (
                        <Badge key={tech} className="gap-1">
                          {tech}
                          <button
                            type="button"
                            onClick={() => handleRemoveTech(tech)}
                            className="ml-1 rounded-full hover:bg-primary-foreground/20"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Technologies suggérées */}
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Suggestions:</p>
                    <div className="flex flex-wrap gap-2">
                      {TECH_STACKS.map(tech => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className={`cursor-pointer transition-all ${
                            techStack.includes(tech)
                              ? 'bg-primary text-primary-foreground'
                              : 'hover:bg-primary/10'
                          }`}
                          onClick={() => handleAddTech(tech)}
                        >
                          <Plus className="mr-1 h-3 w-3" />
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Technologie personnalisée */}
                  <div className="flex gap-2">
                    <Input
                      placeholder="Autre technologie..."
                      value={customTech}
                      onChange={e => setCustomTech(e.target.value)}
                      onKeyPress={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault()
                          handleAddCustomTech()
                        }
                      }}
                    />
                    <Button type="button" onClick={handleAddCustomTech} variant="outline">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Niveau de complexité */}
                <div className="space-y-2">
                  <Label>
                    Niveau de complexité <span className="text-destructive">*</span>
                  </Label>
                  <div className="grid grid-cols-3 gap-4">
                    {COMPLEXITY_LEVELS.map(level => (
                      <button
                        key={level.value}
                        type="button"
                        onClick={() => setComplexity(level.value as any)}
                        className={`rounded-lg border-2 p-4 text-left transition-all ${
                          complexity === level.value
                            ? 'border-primary bg-primary/5'
                            : 'border-muted hover:border-primary/50'
                        }`}
                      >
                        <div className="font-semibold">{level.label}</div>
                        <div className="mt-1 text-sm text-muted-foreground">
                          {level.description}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Résultat souhaité */}
                <div className="space-y-2">
                  <Label htmlFor="desiredOutput">
                    Résultat souhaité <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="desiredOutput"
                    placeholder="Décrivez ce que vous souhaitez obtenir à la fin (minimum 50 caractères)..."
                    value={desiredOutput}
                    onChange={e => setDesiredOutput(e.target.value)}
                    required
                    minLength={50}
                    rows={4}
                  />
                  <p className="text-sm text-muted-foreground">
                    {desiredOutput.length} caractères (minimum 50)
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <Button type="submit" disabled={loading} className="flex-1">
                    {loading ? 'Création...' : 'Créer le projet'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.back()}
                    disabled={loading}
                  >
                    Annuler
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}

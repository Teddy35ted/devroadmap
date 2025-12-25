'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { PageLayout } from '@/components/layout/PageLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import {
  Sparkles,
  User,
  Mail,
  CreditCard,
  Calendar,
  Save,
  LogOut,
  MapPin,
  Phone,
  Linkedin,
  Github,
  Briefcase,
  Cake,
  FolderOpen,
} from 'lucide-react'
import authService from '@/services/authService'
import { safeDateToString, safeDateToLocaleString, parseFirebaseDate } from '@/lib/date-utils'

export default function ProfilePage() {
  const { user, firebaseUser, loading: authLoading, signOut, refreshUser } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    if (!authLoading && !firebaseUser) {
      router.push('/login')
    }
  }, [authLoading, firebaseUser, router])

  // Mettre à jour la date de dernière connexion lors du chargement
  useEffect(() => {
    if (firebaseUser && !authLoading) {
      authService.updateLastLogin()
    }
  }, [firebaseUser, authLoading])

  // Gérer la déconnexion automatique lors de la fermeture de l'onglet
  useEffect(() => {
    const handleBeforeUnload = () => {
      // Envoyer une requête pour mettre à jour la date de déconnexion
      if (firebaseUser) {
        navigator.sendBeacon(
          `${
            process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
          }/api/auth/update-last-logout`,
          JSON.stringify({})
        )
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [firebaseUser])

  const handleLogout = async () => {
    await signOut()
    router.push('/')
  }

  if (authLoading || !user || !firebaseUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <div className="text-center">
          <Sparkles className="mx-auto h-12 w-12 animate-pulse text-primary" />
          <p className="mt-4 text-muted-foreground">Chargement...</p>
        </div>
      </div>
    )
  }

  return (
    <PageLayout background="gradient">
      <div className="container mx-auto px-4 py-8">
        {/* Header avec avatar */}
        <div className="mb-8">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-primary/20 bg-gradient-to-br from-primary/10 to-primary/20">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'Avatar'}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                ) : (
                  <User className="h-10 w-10 text-primary" />
                )}
              </div>
              <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-green-500 border-2 border-background" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-primary/60 bg-clip-text text-transparent">
                {user.displayName || `${user.firstName} ${user.lastName}`.trim() || 'Profil'}
              </h1>
              <p className="mt-1 text-lg text-muted-foreground">{user.email}</p>
              <div className="mt-2 flex items-center gap-3">
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  {user.specialty || 'Développeur'}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Membre depuis {safeDateToLocaleString(user.createdAt)}
                </div>
                {user.lastLogout && (
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <LogOut className="h-4 w-4" />
                    Dernière visite: {safeDateToLocaleString(user.lastLogout)}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Colonne principale - Informations */}
          <div className="lg:col-span-8 space-y-6">
            {/* Carte d'affichage des informations */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  Mes informations
                </CardTitle>
                <CardDescription className="text-base">
                  Voici les informations actuellement enregistrées dans votre profil
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Informations de base */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-foreground flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    Informations de base
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">Prénom</p>
                      <p className="text-base">{user.firstName || 'Non renseigné'}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">Nom</p>
                      <p className="text-base">{user.lastName || 'Non renseigné'}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Nom d'affichage</p>
                    <p className="text-base">{user.displayName || 'Non renseigné'}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Email</p>
                    <p className="text-base">{user.email}</p>
                  </div>
                </div>

                {/* Informations professionnelles */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-foreground flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-primary" />
                    Informations professionnelles
                  </h3>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Spécialité</p>
                    <p className="text-base">{user.specialty || 'Non renseignée'}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Bio</p>
                    <p className="text-base">{user.bio || 'Non renseignée'}</p>
                  </div>
                </div>

                {/* Informations personnelles */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-foreground flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Informations personnelles
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">Date de naissance</p>
                      <p className="text-base">{safeDateToLocaleString(user.birthDate)}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">Localisation</p>
                      <p className="text-base">{user.location || 'Non renseignée'}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Téléphone</p>
                    <p className="text-base">{user.phone || 'Non renseigné'}</p>
                  </div>
                </div>

                {/* Réseaux sociaux */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-foreground flex items-center gap-2">
                    <Linkedin className="h-5 w-5 text-primary" />
                    Réseaux sociaux
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">LinkedIn</p>
                      <p className="text-base truncate">{user.linkedin || 'Non renseigné'}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">GitHub</p>
                      <p className="text-base truncate">{user.github || 'Non renseigné'}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Carte profil - Actions */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  Améliorer mon profil
                </CardTitle>
                <CardDescription className="text-base">
                  Complétez ou modifiez vos informations pour un profil plus complet
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col gap-3">
                  <Button
                    onClick={() => router.push('/profile/edit')}
                    className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all duration-300"
                    size="lg"
                  >
                    <User className="mr-2 h-5 w-5" />
                    Modifier mes informations
                  </Button>

                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">
                      Vous pouvez ajouter votre localisation, vos réseaux sociaux et plus encore
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Colonne droite - Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Carte crédits */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/5 to-primary/10 hover:shadow-xl transition-all duration-300">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
                    <CreditCard className="h-4 w-4 text-primary" />
                  </div>
                  Crédits IA
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-6xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    {user.aiCredits}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">crédits disponibles</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Génération roadmap</span>
                    <Badge variant="secondary" className="bg-primary/10">
                      1 crédit
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Amélioration étape</span>
                    <Badge variant="secondary" className="bg-primary/10">
                      1 crédit
                    </Badge>
                  </div>
                </div>

                {user.aiCredits < 5 && (
                  <div className="rounded-xl border border-yellow-500/50 bg-yellow-500/10 p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-yellow-500/20">
                        <span className="text-yellow-600 text-sm">⚠️</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-yellow-700 dark:text-yellow-400">
                          Crédits faibles
                        </p>
                        <p className="text-xs text-yellow-600 dark:text-yellow-500 mt-1">
                          Pensez à recharger vos crédits pour continuer à utiliser nos services.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Carte actions rapides */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl">Actions rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start hover:bg-primary/5 hover:border-primary/50 transition-all"
                  onClick={() => router.push('/dashboard')}
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  Dashboard
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start hover:bg-primary/5 hover:border-primary/50 transition-all"
                  onClick={() => router.push('/projects')}
                >
                  <FolderOpen className="mr-2 h-4 w-4" />
                  Mes Projets
                </Button>
                <Button
                  variant="destructive"
                  className="w-full justify-start hover:bg-destructive/90 transition-all"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Se déconnecter
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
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
  ArrowLeft,
  User,
  Mail,
  Save,
  MapPin,
  Phone,
  Linkedin,
  Github,
  Briefcase,
  Cake,
  Upload,
} from 'lucide-react'
import authService from '@/services/authService'
import { safeDateToString } from '@/lib/date-utils'

export default function EditProfilePage() {
  const { user, firebaseUser, loading: authLoading, refreshUser } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const [displayName, setDisplayName] = useState('')
  const [photoURL, setPhotoURL] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [specialty, setSpecialty] = useState<string>('')
  const [birthDate, setBirthDate] = useState('')
  const [bio, setBio] = useState('')
  const [location, setLocation] = useState('')
  const [phone, setPhone] = useState('')
  const [linkedin, setLinkedin] = useState('')
  const [github, setGithub] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!authLoading && !firebaseUser) {
      router.push('/login')
    }
  }, [authLoading, firebaseUser, router])

  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName || '')
      setPhotoURL(user.photoURL || '')
      setFirstName(user.firstName || '')
      setLastName(user.lastName || '')
      setSpecialty(user.specialty || '')
      setBirthDate(safeDateToString(user.birthDate))
      setBio(user.bio || '')
      setLocation(user.location || '')
      setPhone(user.phone || '')
      setLinkedin(user.linkedin || '')
      setGithub(user.github || '')
    }
  }, [user])

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      await authService.updateProfile({
        displayName,
        photoURL,
        firstName,
        lastName,
        specialty: specialty as any,
        birthDate: birthDate ? new Date(birthDate) : undefined,
        bio,
        location,
        phone,
        linkedin,
        github,
      })
      await refreshUser()
      toast({
        title: 'Profil mis à jour',
        description: 'Vos informations ont été sauvegardées avec succès',
      })
      router.push('/profile')
    } catch (error: any) {
      toast({
        title: 'Erreur',
        description: error.message || 'Impossible de sauvegarder le profil',
        variant: 'destructive',
      })
    } finally {
      setSaving(false)
    }
  }

  const handleBack = () => {
    router.push('/profile')
  }

  if (authLoading || !user || !firebaseUser) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-gradient-to-br from-primary/3 via-background to-primary/5">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              <Button variant="ghost" onClick={handleBack} className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Retour au profil
              </Button>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-primary/60 bg-clip-text text-transparent">
                Modifier mon profil
              </h1>
              <p className="mt-2 text-lg text-muted-foreground">
                Mettez à jour vos informations personnelles et professionnelles
              </p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/80 backdrop-blur-sm">
              <CardHeader className="pb-6">
                <CardTitle className="text-2xl">Informations du profil</CardTitle>
                <CardDescription>
                  Modifiez les informations que vous souhaitez mettre à jour
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveProfile} className="space-y-8">
                  {/* Section Informations de base */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-medium text-foreground flex items-center gap-2">
                      <User className="h-5 w-5 text-primary" />
                      Informations de base
                    </h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-sm font-medium">
                          Prénom
                        </Label>
                        <Input
                          id="firstName"
                          placeholder="John"
                          value={firstName}
                          onChange={e => setFirstName(e.target.value)}
                          className="transition-colors focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-sm font-medium">
                          Nom
                        </Label>
                        <Input
                          id="lastName"
                          placeholder="Doe"
                          value={lastName}
                          onChange={e => setLastName(e.target.value)}
                          className="transition-colors focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="displayName" className="text-sm font-medium">
                        Nom d'affichage
                      </Label>
                      <Input
                        id="displayName"
                        placeholder="Votre nom"
                        value={displayName}
                        onChange={e => setDisplayName(e.target.value)}
                        className="transition-colors focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="photoURL" className="text-sm font-medium">
                        Photo de profil (URL)
                      </Label>
                      <div className="relative">
                        <Upload className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="photoURL"
                          type="url"
                          placeholder="https://example.com/photo.jpg"
                          value={photoURL}
                          onChange={e => setPhotoURL(e.target.value)}
                          className="pl-10 transition-colors focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="text-sm font-medium flex items-center gap-2"
                      >
                        <Mail className="h-4 w-4" />
                        Email
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          value={user.email || ''}
                          disabled
                          className="pl-10 bg-muted/50 cursor-not-allowed"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        L'email ne peut pas être modifié
                      </p>
                    </div>
                  </div>

                  {/* Section Professionnel */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-medium text-foreground flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-primary" />
                      Informations professionnelles
                    </h3>
                    <div className="space-y-2">
                      <Label htmlFor="specialty" className="text-sm font-medium">
                        Spécialité
                      </Label>
                      <Select value={specialty} onValueChange={setSpecialty}>
                        <SelectTrigger className="transition-colors focus:ring-2 focus:ring-primary/20">
                          <SelectValue placeholder="Sélectionnez votre spécialité" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Frontend">Frontend Developer</SelectItem>
                          <SelectItem value="Backend">Backend Developer</SelectItem>
                          <SelectItem value="Fullstack">Fullstack Developer</SelectItem>
                          <SelectItem value="DevOps">DevOps Engineer</SelectItem>
                          <SelectItem value="Mobile">Mobile Developer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bio" className="text-sm font-medium">
                        Bio
                      </Label>
                      <Textarea
                        id="bio"
                        placeholder="Parlez-nous de vous..."
                        value={bio}
                        onChange={e => setBio(e.target.value)}
                        rows={4}
                        className="transition-colors focus:ring-2 focus:ring-primary/20 resize-none"
                      />
                    </div>
                  </div>

                  {/* Section Personnel */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-medium text-foreground flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      Informations personnelles
                    </h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label
                          htmlFor="birthDate"
                          className="flex items-center gap-2 text-sm font-medium"
                        >
                          <Cake className="h-4 w-4" />
                          Date de naissance
                        </Label>
                        <Input
                          id="birthDate"
                          type="date"
                          value={birthDate}
                          onChange={e => setBirthDate(e.target.value)}
                          className="transition-colors focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label
                          htmlFor="location"
                          className="flex items-center gap-2 text-sm font-medium"
                        >
                          <MapPin className="h-4 w-4" />
                          Localisation
                        </Label>
                        <Input
                          id="location"
                          placeholder="Paris, France"
                          value={location}
                          onChange={e => setLocation(e.target.value)}
                          className="transition-colors focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="flex items-center gap-2 text-sm font-medium"
                      >
                        <Phone className="h-4 w-4" />
                        Téléphone
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+33 6 12 34 56 78"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        className="transition-colors focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>

                  {/* Section Réseaux sociaux */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-medium text-foreground">Réseaux sociaux</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label
                          htmlFor="linkedin"
                          className="flex items-center gap-2 text-sm font-medium"
                        >
                          <Linkedin className="h-4 w-4" />
                          LinkedIn
                        </Label>
                        <Input
                          id="linkedin"
                          type="url"
                          placeholder="https://linkedin.com/in/votre-profil"
                          value={linkedin}
                          onChange={e => setLinkedin(e.target.value)}
                          className="transition-colors focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label
                          htmlFor="github"
                          className="flex items-center gap-2 text-sm font-medium"
                        >
                          <Github className="h-4 w-4" />
                          GitHub
                        </Label>
                        <Input
                          id="github"
                          type="url"
                          placeholder="https://github.com/votre-username"
                          value={github}
                          onChange={e => setGithub(e.target.value)}
                          className="transition-colors focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 pt-6">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleBack}
                      className="flex-1"
                      disabled={saving}
                    >
                      Annuler
                    </Button>
                    <Button
                      type="submit"
                      disabled={saving}
                      className="flex-1 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all"
                    >
                      <Save className="mr-2 h-5 w-5" />
                      {saving ? 'Sauvegarde...' : 'Sauvegarder les modifications'}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

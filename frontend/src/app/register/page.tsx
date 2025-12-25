'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { Sparkles, Mail, User, Calendar, MapPin, Phone, Briefcase, FileText } from 'lucide-react'

export default function RegisterPage() {
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [specialty, setSpecialty] = useState<string>('')
  const [birthDate, setBirthDate] = useState('')
  const [bio, setBio] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const { signUpWithEmail, signInWithGoogle } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const handleEmailRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      toast({
        title: 'Erreur',
        description: 'Les mots de passe ne correspondent pas',
        variant: 'destructive',
      })
      return
    }

    if (password.length < 6) {
      toast({
        title: 'Erreur',
        description: 'Le mot de passe doit contenir au moins 6 caractères',
        variant: 'destructive',
      })
      return
    }

    // Validation des champs obligatoires
    if (!displayName.trim()) {
      toast({
        title: 'Erreur',
        description: "Le nom d'affichage est obligatoire",
        variant: 'destructive',
      })
      return
    }

    if (!firstName.trim()) {
      toast({
        title: 'Erreur',
        description: 'Le prénom est obligatoire',
        variant: 'destructive',
      })
      return
    }

    if (!lastName.trim()) {
      toast({
        title: 'Erreur',
        description: 'Le nom est obligatoire',
        variant: 'destructive',
      })
      return
    }

    if (!specialty) {
      toast({
        title: 'Erreur',
        description: 'La spécialité est obligatoire',
        variant: 'destructive',
      })
      return
    }

    if (!bio.trim()) {
      toast({
        title: 'Erreur',
        description: 'La bio est obligatoire',
        variant: 'destructive',
      })
      return
    }

    if (!birthDate) {
      toast({
        title: 'Erreur',
        description: 'La date de naissance est obligatoire',
        variant: 'destructive',
      })
      return
    }

    if (!phone.trim()) {
      toast({
        title: 'Erreur',
        description: 'Le téléphone est obligatoire',
        variant: 'destructive',
      })
      return
    }

    setLoading(true)

    try {
      await signUpWithEmail(email, password, displayName, {
        firstName,
        lastName,
        specialty: specialty as any,
        birthDate: new Date(birthDate),
        bio,
        phone,
      })
      toast({
        title: 'Compte créé avec succès',
        description: 'Bienvenue sur SmartTraject ! Vous recevez 10 crédits IA gratuits.',
      })
      router.push('/dashboard')
    } catch (error: any) {
      toast({
        title: "Erreur lors de l'inscription",
        description: error.message || 'Une erreur est survenue',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleRegister = async () => {
    setLoading(true)
    try {
      await signInWithGoogle()
      toast({
        title: 'Compte créé avec succès',
        description: 'Bienvenue sur SmartTraject ! Vous recevez 10 crédits IA gratuits.',
      })
      router.push('/dashboard')
    } catch (error: any) {
      toast({
        title: "Erreur lors de l'inscription",
        description: error.message,
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-primary/10 p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 backdrop-blur-sm">
              <Sparkles className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              SmartTraject
            </h1>
          </div>
          <h2 className="text-2xl font-bold mb-3">Créer votre compte</h2>
          <p className="text-muted-foreground text-lg">
            Rejoignez-nous et recevez 10 crédits IA gratuits pour commencer
          </p>
        </div>

        <Card className="border-0 shadow-xl bg-gradient-to-br from-card to-card/90 backdrop-blur-sm">
          <CardContent className="p-8">
            <form onSubmit={handleEmailRegister} className="space-y-8">
              {/* Section Informations personnelles */}
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-foreground flex items-center justify-center gap-2 mb-4">
                    <User className="h-5 w-5 text-primary" />
                    Informations personnelles
                  </h3>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-sm font-medium">
                      Prénom *
                    </Label>
                    <Input
                      id="firstName"
                      type="text"
                      placeholder="John"
                      value={firstName}
                      onChange={e => setFirstName(e.target.value)}
                      required
                      disabled={loading}
                      className="transition-all focus:ring-2 focus:ring-primary/20 border-primary/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-sm font-medium">
                      Nom *
                    </Label>
                    <Input
                      id="lastName"
                      type="text"
                      placeholder="Doe"
                      value={lastName}
                      onChange={e => setLastName(e.target.value)}
                      required
                      disabled={loading}
                      className="transition-all focus:ring-2 focus:ring-primary/20 border-primary/20"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="displayName" className="text-sm font-medium">
                    Nom d'affichage *
                  </Label>
                  <Input
                    id="displayName"
                    type="text"
                    placeholder="John Doe"
                    value={displayName}
                    onChange={e => setDisplayName(e.target.value)}
                    required
                    disabled={loading}
                    className="transition-all focus:ring-2 focus:ring-primary/20 border-primary/20"
                  />
                  <p className="text-xs text-muted-foreground">
                    Ce nom sera affiché sur votre profil
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    disabled={loading}
                    className="transition-all focus:ring-2 focus:ring-primary/20 border-primary/20"
                  />
                </div>
              </div>

              {/* Section Professionnel */}
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-foreground flex items-center justify-center gap-2 mb-4">
                    <Briefcase className="h-5 w-5 text-primary" />
                    Informations professionnelles
                  </h3>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="specialty" className="text-sm font-medium">
                    Spécialité *
                  </Label>
                  <Select
                    value={specialty}
                    onValueChange={setSpecialty}
                    required
                    disabled={loading}
                  >
                    <SelectTrigger className="transition-all focus:ring-2 focus:ring-primary/20 border-primary/20">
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
                  <Label htmlFor="bio" className="text-sm font-medium flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Bio *
                  </Label>
                  <Textarea
                    id="bio"
                    placeholder="Parlez-nous de vous et de vos objectifs..."
                    value={bio}
                    onChange={e => setBio(e.target.value)}
                    required
                    disabled={loading}
                    rows={3}
                    className="transition-all focus:ring-2 focus:ring-primary/20 border-primary/20 resize-none"
                  />
                  <p className="text-xs text-muted-foreground">Minimum 50 caractères</p>
                </div>
              </div>

              {/* Section Contact */}
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-foreground flex items-center justify-center gap-2 mb-4">
                    <MapPin className="h-5 w-5 text-primary" />
                    Informations de contact
                  </h3>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-medium flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Téléphone *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+33 6 12 34 56 78"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      required
                      disabled={loading}
                      className="transition-all focus:ring-2 focus:ring-primary/20 border-primary/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="birthDate"
                      className="text-sm font-medium flex items-center gap-2"
                    >
                      <Calendar className="h-4 w-4" />
                      Date de naissance *
                    </Label>
                    <Input
                      id="birthDate"
                      type="date"
                      value={birthDate}
                      onChange={e => setBirthDate(e.target.value)}
                      required
                      disabled={loading}
                      className="transition-all focus:ring-2 focus:ring-primary/20 border-primary/20"
                    />
                  </div>
                </div>
              </div>

              {/* Section Sécurité */}
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Sécurité</h3>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium">
                      Mot de passe *
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                      disabled={loading}
                      minLength={6}
                      className="transition-all focus:ring-2 focus:ring-primary/20 border-primary/20"
                    />
                    <p className="text-xs text-muted-foreground">Minimum 6 caractères</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-sm font-medium">
                      Confirmer le mot de passe *
                    </Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      required
                      disabled={loading}
                      minLength={6}
                      className="transition-all focus:ring-2 focus:ring-primary/20 border-primary/20"
                    />
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all duration-300 text-lg py-6"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Sparkles className="mr-2 h-5 w-5 animate-spin" />
                    Inscription en cours...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Créer mon compte
                  </>
                )}
              </Button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-4 text-muted-foreground">Ou continuer avec</span>
              </div>
            </div>

            <Button
              variant="outline"
              className="w-full hover:bg-primary/5 hover:border-primary/50 transition-all duration-300 py-6"
              onClick={handleGoogleRegister}
              disabled={loading}
            >
              <svg className="mr-3 h-5 w-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span className="font-medium">Google</span>
            </Button>
          </CardContent>

          <CardFooter className="flex justify-center pb-8">
            <p className="text-sm text-muted-foreground">
              Déjà un compte ?{' '}
              <Link
                href="/login"
                className="font-medium text-primary hover:underline transition-colors"
              >
                Se connecter
              </Link>
            </p>
          </CardFooter>
        </Card>

        {/* Footer info */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>10 crédits IA gratuits</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Roadmaps personnalisées</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Suivi de progression</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

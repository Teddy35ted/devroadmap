'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Sparkles, LogOut, User, CreditCard } from 'lucide-react'

export function Navbar() {
  const { user, firebaseUser, signOut } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    await signOut()
    router.push('/')
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href={firebaseUser ? '/dashboard' : '/'} className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <span className="text-2xl font-bold text-primary">SmartTraject</span>
        </Link>

        <nav className="flex items-center gap-4">
          {firebaseUser ? (
            <>
              <Link href="/dashboard">
                <Button
                  variant="ghost"
                  className="hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  Dashboard
                </Button>
              </Link>
              <Link href="/projects">
                <Button
                  variant="ghost"
                  className="hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  Projets
                </Button>
              </Link>
              <div className="flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 px-3 py-1.5 hover:bg-primary/10 transition-colors">
                <CreditCard className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">{user?.aiCredits || 0} crédits IA</span>
              </div>
              <Link href="/profile">
                <Button
                  variant="ghost"
                  size="icon"
                  className="hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  <User className="h-5 w-5" />
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                className="hover:bg-destructive/10 hover:text-destructive transition-colors"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button
                  variant="ghost"
                  className="hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  Connexion
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-md hover:shadow-lg transition-all">
                  Inscription
                </Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

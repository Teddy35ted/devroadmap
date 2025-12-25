'use client'

import React from 'react'
import Link from 'next/link'
import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AuthLayoutProps {
  children: React.ReactNode
  title: string
  subtitle?: string
  showBackLink?: boolean
  backLinkText?: string
  backLinkHref?: string
  className?: string
}

export function AuthLayout({
  children,
  title,
  subtitle,
  showBackLink = true,
  backLinkText = "Retour à l'accueil",
  backLinkHref = '/',
  className,
}: AuthLayoutProps) {
  return (
    <div
      className={cn(
        'min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-primary/10 p-4',
        className
      )}
    >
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
          <h2 className="text-2xl font-bold mb-3">{title}</h2>
          {subtitle && <p className="text-muted-foreground text-lg">{subtitle}</p>}
        </div>

        {children}

        {/* Back link */}
        {showBackLink && (
          <div className="mt-8 text-center">
            <Link
              href={backLinkHref}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {backLinkText}
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

'use client'

import React from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { cn } from '@/lib/utils'

interface PageLayoutProps {
  children: React.ReactNode
  className?: string
  showNavbar?: boolean
  showFooter?: boolean
  background?: 'default' | 'gradient' | 'muted'
}

export function PageLayout({
  children,
  className,
  showNavbar = true,
  showFooter = true,
  background = 'default',
}: PageLayoutProps) {
  const backgroundClasses = {
    default: 'min-h-screen flex flex-col',
    gradient:
      'min-h-screen flex flex-col bg-gradient-to-br from-primary/5 via-background to-primary/10',
    muted: 'min-h-screen flex flex-col bg-muted/30',
  }

  return (
    <div className={cn(backgroundClasses[background], className)}>
      {showNavbar && <Navbar />}
      <main className="flex-1">{children}</main>
      {showFooter && <Footer />}
    </div>
  )
}

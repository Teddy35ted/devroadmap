'use client'

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  title: string
  description: string
  icon: LucideIcon
  className?: string
  hover?: boolean
}

export function FeatureCard({
  title,
  description,
  icon: Icon,
  className,
  hover = true,
}: FeatureCardProps) {
  return (
    <Card
      className={cn(
        'group border-primary/20 bg-card',
        hover &&
          'hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1',
        className
      )}
    >
      <CardHeader className="text-center">
        <div
          className={cn(
            'mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10',
            hover && 'group-hover:bg-primary/20 transition-colors'
          )}
        >
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <CardDescription className="leading-relaxed">{description}</CardDescription>
      </CardContent>
    </Card>
  )
}

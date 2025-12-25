'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

interface SectionHeaderProps {
  title: string
  description?: string
  icon?: LucideIcon
  centered?: boolean
  className?: string
}

export function SectionHeader({
  title,
  description,
  icon: Icon,
  centered = false,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-6', centered && 'text-center', className)}>
      <h3
        className={cn(
          'text-lg font-semibold text-foreground flex items-center gap-2',
          centered && 'justify-center'
        )}
      >
        {Icon && <Icon className="h-5 w-5 text-primary" />}
        {title}
      </h3>
      {description && <p className="mt-2 text-muted-foreground">{description}</p>}
    </div>
  )
}

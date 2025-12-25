import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface LoadingSpinnerProps {
  children?: ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function LoadingSpinner({ children, className, size = 'md' }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
  }

  return (
    <div className={cn('flex items-center justify-center', className)}>
      <div
        className={cn(
          'animate-spin rounded-full border-2 border-primary border-t-transparent',
          sizeClasses[size]
        )}
      />
      {children && <span className="ml-2">{children}</span>}
    </div>
  )
}

export function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="mb-4 flex justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    </div>
  )
}

export function SkeletonLoader({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-lg bg-muted', className)} />
}

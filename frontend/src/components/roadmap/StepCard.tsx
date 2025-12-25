import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { CheckCircle2, Circle, Clock } from 'lucide-react'
import { Step } from '@/types'

interface StepCardProps {
  step: Step
  onToggle?: (stepId: string) => void
}

export function StepCard({ step, onToggle }: StepCardProps) {
  const statusIcons = {
    not_started: <Circle className="h-5 w-5 text-muted-foreground" />,
    in_progress: <Clock className="h-5 w-5 text-primary" />,
    completed: <CheckCircle2 className="h-5 w-5 text-green-500" />,
  }

  const statusColors = {
    not_started: 'bg-muted text-muted-foreground',
    in_progress: 'bg-primary text-primary-foreground',
    completed: 'bg-green-500 text-white',
  }

  const statusLabels = {
    not_started: 'À faire',
    in_progress: 'En cours',
    completed: 'Terminé',
  }

  return (
    <Card
      className={`transition-all hover:shadow-md ${onToggle ? 'cursor-pointer' : ''}`}
      onClick={() => onToggle?.(step.id)}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            {statusIcons[step.status]}
            <div className="flex-1">
              <CardTitle className="text-lg">
                Étape {step.order}: {step.title}
              </CardTitle>
              <CardDescription className="mt-2">{step.description}</CardDescription>
            </div>
          </div>
          <Badge className={statusColors[step.status]}>{statusLabels[step.status]}</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Durée estimée</span>
            <span className="font-medium">{step.estimatedDuration}</span>
          </div>
        </div>

        {step.resources && step.resources.length > 0 && (
          <div>
            <h4 className="mb-2 text-sm font-semibold">Ressources:</h4>
            <ul className="space-y-1">
              {step.resources.map((resource, index) => (
                <li key={index}>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                    onClick={e => e.stopPropagation()}
                  >
                    {resource.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {step.status === 'in_progress' && step.startedAt && (
          <div className="text-sm text-muted-foreground">
            Démarré le {new Date(step.startedAt).toLocaleDateString('fr-FR')}
          </div>
        )}

        {step.status === 'completed' && step.completedAt && (
          <div className="text-sm text-green-600">
            Terminé le {new Date(step.completedAt).toLocaleDateString('fr-FR')}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

import { Progress } from '@/components/ui/progress'

interface ProgressBarProps {
  current: number
  total: number
  label?: string
}

export function ProgressBar({ current, total, label }: ProgressBarProps) {
  const percentage = total > 0 ? (current / total) * 100 : 0

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">{label}</span>
          <span className="text-muted-foreground">
            {current} / {total} ({Math.round(percentage)}%)
          </span>
        </div>
      )}
      <Progress value={percentage} className="h-3" />
    </div>
  )
}

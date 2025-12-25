import Link from 'next/link'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, Code, Rocket, Trash2 } from 'lucide-react'
import { Project } from '@/types'

interface ProjectCardProps {
  project: Project
  onDelete?: (id: string) => void
}

export function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const statusColors = {
    draft: 'bg-gray-500',
    in_progress: 'bg-primary',
    completed: 'bg-green-500',
    archived: 'bg-gray-400',
  }

  const statusLabels = {
    draft: 'Brouillon',
    in_progress: 'En cours',
    completed: 'Terminé',
    archived: 'Archivé',
  }

  const complexityColors = {
    débutant: 'bg-green-500',
    intermédiaire: 'bg-yellow-500',
    expert: 'bg-red-500',
  }

  return (
    <Card className="group transition-all hover:shadow-lg hover:border-primary/50">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="line-clamp-1">{project.title}</CardTitle>
            <CardDescription className="mt-2 line-clamp-2">{project.description}</CardDescription>
          </div>
          <Badge className={`${statusColors[project.status]} ml-2 text-white`}>
            {statusLabels[project.status]}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          {new Date(project.createdAt).toLocaleDateString('fr-FR')}
        </div>

        <div className="flex flex-wrap gap-2">
          {project.techStack.slice(0, 3).map((tech, index) => (
            <Badge key={index} variant="outline" className="border-primary/30 bg-primary/5">
              <Code className="mr-1 h-3 w-3" />
              {tech}
            </Badge>
          ))}
          {project.techStack.length > 3 && (
            <Badge variant="outline">+{project.techStack.length - 3}</Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Niveau:</span>
          <Badge className={`${complexityColors[project.complexity]} text-white`}>
            {project.complexity}
          </Badge>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2">
        <Link href={`/projects/${project.id}`} className="flex-1">
          <Button className="w-full" variant="default">
            <Rocket className="mr-2 h-4 w-4" />
            Voir le projet
          </Button>
        </Link>
        {onDelete && (
          <Button
            variant="destructive"
            size="icon"
            onClick={() => onDelete(project.id)}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

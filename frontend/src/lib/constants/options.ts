export const TECH_STACK_OPTIONS = [
  'React',
  'Next.js',
  'Vue.js',
  'Angular',
  'Node.js',
  'Express.js',
  'NestJS',
  'Python',
  'Django',
  'Flask',
  'FastAPI',
  'Java',
  'Spring Boot',
  'TypeScript',
  'JavaScript',
  'PostgreSQL',
  'MongoDB',
  'MySQL',
  'Redis',
  'Docker',
  'Kubernetes',
  'AWS',
  'Azure',
  'GCP',
  'Firebase',
  'GraphQL',
  'REST API',
  'Tailwind CSS',
  'Material-UI',
  'Bootstrap',
]

// Alias pour compatibilité
export const TECH_STACKS = TECH_STACK_OPTIONS

export const COMPLEXITY_OPTIONS = [
  { value: 'débutant', label: 'Débutant', description: 'Projet simple, idéal pour apprendre' },
  {
    value: 'intermédiaire',
    label: 'Intermédiaire',
    description: 'Projet avec des défis techniques modérés',
  },
  {
    value: 'expert',
    label: 'Expert',
    description: 'Projet complexe nécessitant une expertise avancée',
  },
]

// Alias pour compatibilité
export const COMPLEXITY_LEVELS = COMPLEXITY_OPTIONS

export const PROJECT_STATUS_LABELS = {
  draft: 'Brouillon',
  in_progress: 'En cours',
  completed: 'Terminé',
  archived: 'Archivé',
}

export const STEP_STATUS_LABELS = {
  not_started: 'Non commencé',
  in_progress: 'En cours',
  completed: 'Terminé',
}

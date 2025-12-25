import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
})

export const registerSchema = z
  .object({
    email: z.string().email('Email invalide'),
    password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
    confirmPassword: z.string(),
    displayName: z.string().min(2, "Le nom d'affichage doit contenir au moins 2 caractères"),
    firstName: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
    lastName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
    specialty: z.enum(['Frontend', 'Backend', 'Fullstack', 'DevOps', 'Mobile'], {
      required_error: 'Sélectionnez une spécialité',
    }),
    bio: z.string().min(50, 'La bio doit contenir au moins 50 caractères'),
    birthDate: z.string().min(1, 'La date de naissance est obligatoire'),
    phone: z.string().min(10, 'Le numéro de téléphone est invalide'),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'Les mots de passe ne correspondent pas',
    path: ['confirmPassword'],
  })

export const createProjectSchema = z.object({
  title: z
    .string()
    .min(3, 'Le titre doit contenir au moins 3 caractères')
    .max(100, 'Le titre ne peut pas dépasser 100 caractères'),
  description: z
    .string()
    .min(300, 'La description doit contenir au moins 300 caractères')
    .max(2000, 'La description ne peut pas dépasser 2000 caractères'),
  techStack: z.array(z.string()).min(1, 'Sélectionnez au moins une technologie'),
  complexity: z.enum(['débutant', 'intermédiaire', 'expert'], {
    required_error: 'Sélectionnez un niveau de complexité',
  }),
  desiredOutput: z.string().min(50, 'Décrivez le résultat souhaité en au moins 50 caractères'),
})

export const updateProjectSchema = createProjectSchema.partial().extend({
  status: z.enum(['draft', 'in_progress', 'completed', 'archived']).optional(),
})

export const updateProfileSchema = z.object({
  displayName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères').optional(),
  photoURL: z.string().url('URL invalide').optional(),
})

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type CreateProjectInput = z.infer<typeof createProjectSchema>
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>

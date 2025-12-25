import { Request, Response, NextFunction } from 'express'
import { validationResult, ValidationChain } from 'express-validator'

/**
 * Middleware pour valider les résultats de express-validator
 */
export const validate = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req)

  if (!errors.isEmpty()) {
    res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors.array(),
    })
    return
  }

  next()
}

/**
 * Wrapper pour combiner les validations avec le middleware de validation
 */
export const validateRequest = (validations: ValidationChain[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    // Exécuter toutes les validations
    for (const validation of validations) {
      await validation.run(req)
    }

    // Vérifier les résultats
    validate(req, res, next)
  }
}

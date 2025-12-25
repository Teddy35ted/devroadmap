import { Request, Response, NextFunction } from 'express'

export const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: 'Not authenticated',
    })
  }

  // For now, we'll check if the user is trying to modify their own data
  // In a real application, you'd have an admin role or permissions system
  const { uid } = req.body

  if (uid && uid !== req.user.uid) {
    return res.status(403).json({
      success: false,
      error: 'Admin access required',
    })
  }

  next()
}

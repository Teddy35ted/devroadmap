/**
 * Fonctions utilitaires pour la manipulation sécurisée des dates
 */

export function safeDateToString(date: Date | string | null | undefined): string {
  if (!date) return ''

  try {
    const dateObj = new Date(date)
    if (isNaN(dateObj.getTime())) return ''
    return dateObj.toISOString().split('T')[0]
  } catch {
    return ''
  }
}

export function safeDateToLocaleString(
  date: Date | string | null | undefined,
  locale = 'fr-FR'
): string {
  if (!date) return 'N/A'

  try {
    const dateObj = new Date(date)
    if (isNaN(dateObj.getTime())) return 'Date invalide'
    return dateObj.toLocaleDateString(locale)
  } catch {
    return 'Date invalide'
  }
}

export function isValidDate(date: any): date is Date {
  return date instanceof Date && !isNaN(date.getTime())
}

export function parseFirebaseDate(date: any): Date | null {
  if (!date) return null

  // Handle Firebase Timestamp
  if (typeof date === 'object' && date.toDate) {
    return date.toDate()
  }

  // Handle string date
  if (typeof date === 'string') {
    const parsed = new Date(date)
    return isValidDate(parsed) ? parsed : null
  }

  // Handle Date object
  if (date instanceof Date) {
    return isValidDate(date) ? date : null
  }

  return null
}

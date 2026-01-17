/**
 * Formats hours (decimal) into a human-readable string
 * Examples:
 *   0.5  → "30m"
 *   1    → "1h"
 *   1.5  → "1h 30m"
 *   2.5  → "2h 30m"
 *   24   → "1 day"
 *   48   → "2 days"
 */
export function formatTime(hours: number): string {
  if (hours <= 0) return '0m'

  // Handle days (24+ hours)
  if (hours >= 24) {
    const days = Math.floor(hours / 24)
    const remainingHours = hours % 24
    if (remainingHours === 0) {
      return days === 1 ? '1 day' : `${days} days`
    }
    const dayStr = days === 1 ? '1 day' : `${days} days`
    return `${dayStr} ${formatTime(remainingHours)}`
  }

  const wholeHours = Math.floor(hours)
  const minutes = Math.round((hours - wholeHours) * 60)

  if (wholeHours === 0) {
    return `${minutes}m`
  }

  if (minutes === 0) {
    return `${wholeHours}h`
  }

  return `${wholeHours}h ${minutes}m`
}

/**
 * Formats price in GBP
 * - Whole numbers: no decimals (e.g., £50)
 * - Decimals: always show 2 decimal places (e.g., £50.50)
 */
export function formatPrice(price: number): string {
  if (price <= 0) return 'Free'
  if (Number.isInteger(price)) {
    return `£${price}`
  }
  return `£${price.toFixed(2)}`
}

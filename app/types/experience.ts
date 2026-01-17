export interface Experience {
  id: string
  name: string
  description: string
  price: number // in GBP (£)
  duration: number // in hours (e.g., 1.5 = 1h 30m, 48 = 2 days)
  hasFlights: boolean
  requiresDriving: boolean
  driveTime?: number // optional drive time in hours
  imageUrl?: string // optional image URL
  tags?: string[] // optional tags for categorisation
}

export interface Filters {
  minPrice: number | null
  maxPrice: number | null
  minDuration: number | null
  maxDuration: number | null
  noFlights: boolean
  noDriving: boolean
}

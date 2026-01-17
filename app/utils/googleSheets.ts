import type { Experience } from '~/types/experience'

export async function fetchExperiencesFromSheet(): Promise<Experience[]> {
  try {
    const config = useRuntimeConfig()
    const sheetId = config.public.googleSheetId
    const gid = config.public.googleSheetGid

    if (!sheetId) {
      console.warn('NUXT_PUBLIC_GOOGLE_SHEET_ID is not configured')
      return []
    }

    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`

    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Failed to fetch sheet: ${response.statusText}`)
    }

    const csvText = await response.text()
    return parseCSVToExperiences(csvText)
  } catch (error) {
    console.error('Error fetching experiences from Google Sheets:', error)
    // Return empty array on error so the app doesn't break
    return []
  }
}

function parseCSVToExperiences(csv: string): Experience[] {
  const lines = csv.split('\n').filter((line) => line.trim())

  // Skip header row
  const dataLines = lines.slice(1)

  const experiences: Experience[] = []

  for (let i = 0; i < dataLines.length; i++) {
    try {
      // Parse CSV line (handles quoted fields)
      const fields = parseCSVLine(dataLines[i])

      if (fields.length < 6) continue // Skip incomplete rows

      const [name, description, priceStr, durationStr, hasFlightsStr, requiresDrivingStr, driveTimeStr, tagsStr] =
        fields

      // Skip if name is empty
      if (!name?.trim()) continue

      // Clean price string - remove currency symbols, commas, spaces
      const cleanPrice = priceStr?.replace(/[£$€,\s]/g, '') || '0'

      const experience: Experience = {
        id: `sheet-${i + 1}`,
        name: name.trim(),
        description: description?.trim() || '',
        price: parseFloat(cleanPrice) || 0,
        duration: parseFloat(durationStr) || 0,
        hasFlights:
          hasFlightsStr?.toLowerCase() === 'true' || hasFlightsStr?.toLowerCase() === 'yes',
        requiresDriving:
          requiresDrivingStr?.toLowerCase() === 'true' || requiresDrivingStr?.toLowerCase() === 'yes',
        driveTime:
          driveTimeStr && !isNaN(parseFloat(driveTimeStr)) ? parseFloat(driveTimeStr) : undefined,
        tags: tagsStr
          ? tagsStr
              .split(',')
              .map((t) => t.trim())
              .filter(Boolean)
          : []
      }
      console.log('driveTimeStr: ', driveTimeStr)

      experiences.push(experience)
    } catch (error) {
      console.warn(`Error parsing row ${i + 2}:`, error)
      continue
    }
  }

  return experiences
}

function parseCSVLine(line: string): string[] {
  const fields: string[] = []
  let currentField = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    const nextChar = line[i + 1]

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        // Escaped quote
        currentField += '"'
        i++ // Skip next quote
      } else {
        // Toggle quote mode
        inQuotes = !inQuotes
      }
    } else if (char === ',' && !inQuotes) {
      // End of field
      fields.push(currentField)
      currentField = ''
    } else {
      currentField += char
    }
  }

  // Add last field
  fields.push(currentField)

  return fields
}

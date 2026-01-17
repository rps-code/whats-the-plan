import type { Experience } from '~/types/experience'

// =============================================================================
// GOOGLE SHEETS CONFIGURATION
// =============================================================================
// 1. Create a Google Sheet with columns:
//    - Name | Description | Price | Duration | Has Flights | Drive Time | Tags
// 2. Make the sheet "Anyone with the link can view"
// 3. Get the Sheet ID from the URL:
//    https://docs.google.com/spreadsheets/d/{SHEET_ID}/edit#gid={GID}
// 4. Replace the values below
// =============================================================================

const GOOGLE_SHEET_ID = '11-lkFygxNY07YGL1oANRgc4i2Gcuqd1ckLj35EIcA74'
const GID = '1512344583' // Usually 0 for the first sheet, change if using a different tab

export async function fetchExperiencesFromSheet(): Promise<Experience[]> {
  try {
    const url = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/export?format=csv&gid=${GID}`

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

      const [name, description, priceStr, durationStr, hasFlightsStr, driveTimeStr, tagsStr] =
        fields

      // Skip if name is empty
      if (!name?.trim()) continue

      const experience: Experience = {
        id: `sheet-${i + 1}`,
        name: name.trim(),
        description: description?.trim() || '',
        price: parseFloat(priceStr) || 0,
        duration: parseFloat(durationStr) || 0,
        hasFlights:
          hasFlightsStr?.toLowerCase() === 'true' || hasFlightsStr?.toLowerCase() === 'yes',
        driveTime: driveTimeStr ? parseFloat(driveTimeStr) : undefined,
        tags: tagsStr
          ? tagsStr
              .split(',')
              .map((t) => t.trim())
              .filter(Boolean)
          : []
      }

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

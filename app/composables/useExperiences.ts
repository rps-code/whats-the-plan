import { ref, computed, onMounted } from 'vue'
import type { Experience, Filters } from '~/types/experience'
import { experiences as fallbackExperiences } from '~/data/experiences'
import { fetchExperiencesFromSheet } from '~/utils/googleSheets'

// Shared state across all uses of this composable
const allExperiences = ref<Experience[]>(fallbackExperiences)
const isLoading = ref(false)
const hasLoadedFromSheet = ref(false)

const filters = ref<Filters>({
  minPrice: null,
  maxPrice: null,
  minDuration: null,
  maxDuration: null,
  noFlights: false
})

async function loadExperiencesFromSheet() {
  if (hasLoadedFromSheet.value || isLoading.value) return

  isLoading.value = true
  try {
    const sheetExperiences = await fetchExperiencesFromSheet()

    // Only update if we got data
    if (sheetExperiences.length > 0) {
      allExperiences.value = sheetExperiences
      hasLoadedFromSheet.value = true
      console.log(`Loaded ${sheetExperiences.length} experiences from Google Sheets`)
    } else {
      console.log('No data from Google Sheets, using fallback experiences')
    }
  } catch (error) {
    console.error('Error loading from Google Sheets, using fallback:', error)
  } finally {
    isLoading.value = false
  }
}

export function useExperiences() {
  // Load from Google Sheets on first mount
  onMounted(() => {
    loadExperiencesFromSheet()
  })
  const filteredExperiences = computed<Experience[]>(() => {
    return allExperiences.value.filter((exp) => {
      // Price filters
      if (filters.value.minPrice !== null && exp.price < filters.value.minPrice) {
        return false
      }
      if (filters.value.maxPrice !== null && exp.price > filters.value.maxPrice) {
        return false
      }

      // Duration filters
      if (filters.value.minDuration !== null && exp.duration < filters.value.minDuration) {
        return false
      }
      if (filters.value.maxDuration !== null && exp.duration > filters.value.maxDuration) {
        return false
      }

      // Travel type filters
      if (filters.value.noFlights && exp.hasFlights) {
        return false
      }

      return true
    })
  })

  const priceRange = computed(() => {
    const prices = allExperiences.value.map((e) => e.price)
    return {
      min: Math.min(...prices),
      max: Math.max(...prices)
    }
  })

  const durationRange = computed(() => {
    const durations = allExperiences.value.map((e) => e.duration)
    return {
      min: Math.min(...durations),
      max: Math.max(...durations)
    }
  })

  function setMinPrice(value: number | null) {
    filters.value.minPrice = value
  }

  function setMaxPrice(value: number | null) {
    filters.value.maxPrice = value
  }

  function setMinDuration(value: number | null) {
    filters.value.minDuration = value
  }

  function setMaxDuration(value: number | null) {
    filters.value.maxDuration = value
  }

  function toggleNoFlights() {
    filters.value.noFlights = !filters.value.noFlights
  }

  function clearFilters() {
    filters.value = {
      minPrice: null,
      maxPrice: null,
      minDuration: null,
      maxDuration: null,
      noFlights: false
    }
  }

  function getRandomExperience(): Experience | null {
    const available = filteredExperiences.value
    if (available.length === 0) return null
    const randomIndex = Math.floor(Math.random() * available.length)
    return available[randomIndex]
  }

  const hasActiveFilters = computed(() => {
    return (
      filters.value.minPrice !== null ||
      filters.value.maxPrice !== null ||
      filters.value.minDuration !== null ||
      filters.value.maxDuration !== null ||
      filters.value.noFlights
    )
  })

  return {
    experiences: allExperiences,
    filteredExperiences,
    filters,
    priceRange,
    durationRange,
    setMinPrice,
    setMaxPrice,
    setMinDuration,
    setMaxDuration,
    toggleNoFlights,
    clearFilters,
    getRandomExperience,
    hasActiveFilters,
    isLoading,
    refreshFromSheet: loadExperiencesFromSheet
  }
}

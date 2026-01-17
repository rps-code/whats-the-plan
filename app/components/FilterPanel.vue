<template>
  <div class="glass-card p-5">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-lg font-semibold text-orange-900">Filters</h2>
      <button
        v-if="hasActiveFilters"
        class="text-sm text-orange-600 hover:text-orange-700 transition-colors"
        @click="handleClearFilters"
      >
        Clear all
      </button>
    </div>

    <div class="space-y-5">
      <!-- Price Range -->
      <div>
        <div class="flex items-center justify-between mb-3">
          <label class="text-sm font-medium text-orange-700">Price Range</label>
          <span class="text-sm font-semibold text-orange-900">
            £{{ currentMinPrice }} - £{{ currentMaxPrice }}
          </span>
        </div>
        <div class="relative h-8 px-2">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full h-1.5 bg-gradient-to-r from-orange-200 to-pink-200 rounded-full" />
          </div>
          <input
            v-model.number="minSliderPosition"
            type="range"
            min="0"
            :max="maxSliderStep"
            step="1"
            class="price-slider min-slider"
            @input="updateMinPrice"
          />
          <input
            v-model.number="maxSliderPosition"
            type="range"
            min="0"
            :max="maxSliderStep"
            step="1"
            class="price-slider max-slider"
            @input="updateMaxPrice"
          />
        </div>
      </div>

      <!-- Duration Range -->
      <div>
        <label class="block text-sm font-medium text-orange-700 mb-2">Duration</label>
        <div class="flex items-center gap-3">
          <select v-model="localMinDuration" class="input-field flex-1" @change="updateMinDuration">
            <option value="">Min</option>
            <option v-for="opt in durationOptions.slice(1)" :key="opt.value" :value="opt.value">
              {{ opt.label }}+
            </option>
          </select>
          <span class="text-orange-400">—</span>
          <select v-model="localMaxDuration" class="input-field flex-1" @change="updateMaxDuration">
            <option value="">Max</option>
            <option v-for="opt in durationOptions.slice(1)" :key="opt.value" :value="opt.value">
              Up to {{ opt.label }}
            </option>
          </select>
        </div>
      </div>

      <!-- Travel Type Toggles -->
      <div>
        <label class="block text-sm font-medium text-orange-700 mb-2">Travel Type</label>
        <div class="grid grid-cols-2 gap-2">
          <button
            class="filter-toggle"
            :class="{ 'filter-toggle-active': filters.noFlights }"
            @click="toggleNoFlights"
          >
            <span class="flex items-center justify-center gap-1.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-3.5 h-3.5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"
                />
                <line x1="2" y1="2" x2="22" y2="22" />
              </svg>
              <span>No flights</span>
            </span>
          </button>
          <button
            class="filter-toggle"
            :class="{ 'filter-toggle-active': filters.noDriving }"
            @click="toggleNoDriving"
          >
            <span class="flex items-center justify-center gap-1.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-3.5 h-3.5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8c-.4.7-.6 1.5-.6 2.3 0 1.7 1.3 3 3 3"
                />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
                <line x1="2" y1="2" x2="22" y2="22" />
              </svg>
              <span>No driving</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { formatTime } from '~/utils/formatTime'

  const { filters, priceRange, toggleNoFlights, toggleNoDriving, clearFilters, hasActiveFilters } =
    useExperiences()

  // Custom price steps: £10 increments at low end, scaling up to £100+ at high end
  const priceSteps = [
    0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100,
    125, 150, 175, 200, 225, 250,
    300, 350, 400, 450, 500,
    600, 700, 800, 900, 1000,
    1250, 1500, 1750, 2000, 2500
  ]

  // Use slider positions (0 to max step index)
  const maxSliderStep = priceSteps.length - 1
  const minSliderPosition = ref(0)
  const maxSliderPosition = ref(maxSliderStep)
  const localMinDuration = ref<string>('')
  const localMaxDuration = ref<string>('')

  // Convert slider position to actual price using predefined steps
  function sliderToPrice(position: number): number {
    const index = Math.round(position)
    return priceSteps[Math.max(0, Math.min(index, maxSliderStep))]
  }

  // Convert actual price to slider position (find closest step)
  function priceToSlider(price: number): number {
    let closestIndex = 0
    let closestDiff = Math.abs(priceSteps[0] - price)
    for (let i = 1; i < priceSteps.length; i++) {
      const diff = Math.abs(priceSteps[i] - price)
      if (diff < closestDiff) {
        closestDiff = diff
        closestIndex = i
      }
    }
    return closestIndex
  }

  // Computed values for display
  const currentMinPrice = computed(() => sliderToPrice(minSliderPosition.value))
  const currentMaxPrice = computed(() => sliderToPrice(maxSliderPosition.value))

  const durationOptions = [
    { label: 'Any', value: '' },
    { label: '30m', value: '0.5' },
    { label: '1h', value: '1' },
    { label: '2h', value: '2' },
    { label: '4h', value: '4' },
    { label: '6h', value: '6' },
    { label: '8h', value: '8' },
    { label: '12h', value: '12' },
    { label: '1 day', value: '24' },
    { label: '2 days', value: '48' },
    { label: '3 days', value: '72' }
  ]

  function updateMinPrice() {
    // Ensure min slider doesn't exceed max slider
    if (minSliderPosition.value > maxSliderPosition.value) {
      minSliderPosition.value = maxSliderPosition.value
    }

    const price = currentMinPrice.value
    filters.value.minPrice = price === priceSteps[0] ? null : price
  }

  function updateMaxPrice() {
    // Ensure max slider doesn't go below min slider
    if (maxSliderPosition.value < minSliderPosition.value) {
      maxSliderPosition.value = minSliderPosition.value
    }

    const price = currentMaxPrice.value
    filters.value.maxPrice = price === priceSteps[maxSliderStep] ? null : price
  }

  function updateMinDuration() {
    const value = localMinDuration.value === '' ? null : parseFloat(localMinDuration.value)
    filters.value.minDuration = value
  }

  function updateMaxDuration() {
    const value = localMaxDuration.value === '' ? null : parseFloat(localMaxDuration.value)
    filters.value.maxDuration = value
  }

  function handleClearFilters() {
    minSliderPosition.value = 0
    maxSliderPosition.value = maxSliderStep
    localMinDuration.value = ''
    localMaxDuration.value = ''
    clearFilters()
  }
</script>

<style scoped>
  .price-slider {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 1.5rem;
    background: transparent;
    outline: none;
    position: absolute;
    top: 0;
    left: 0;
    pointer-events: none;
  }

  .price-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: linear-gradient(135deg, #f97316, #ec4899);
    cursor: pointer;
    pointer-events: all;
    box-shadow: 0 2px 8px rgba(249, 115, 22, 0.4);
    border: 3px solid white;
    position: relative;
    z-index: 3;
  }

  .price-slider::-moz-range-thumb {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: linear-gradient(135deg, #f97316, #ec4899);
    cursor: pointer;
    pointer-events: all;
    box-shadow: 0 2px 8px rgba(249, 115, 22, 0.4);
    border: 3px solid white;
    position: relative;
    z-index: 3;
  }

  .price-slider::-webkit-slider-runnable-track {
    height: 1.5rem;
    background: transparent;
  }

  .price-slider::-moz-range-track {
    height: 1.5rem;
    background: transparent;
  }

  .min-slider {
    z-index: 2;
  }

  .max-slider {
    z-index: 2;
  }

  .price-slider:hover::-webkit-slider-thumb {
    box-shadow: 0 4px 12px rgba(249, 115, 22, 0.6);
    transform: scale(1.1);
  }

  .price-slider:hover::-moz-range-thumb {
    box-shadow: 0 4px 12px rgba(249, 115, 22, 0.6);
    transform: scale(1.1);
  }
</style>

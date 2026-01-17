<template>
  <div class="glass-card p-8">
    <div class="text-center mb-6">
      <h2 class="text-2xl font-bold text-gradient mb-2">Feeling Lucky?</h2>
      <p class="text-orange-700">
        Let fate decide your next adventure
        <span v-if="hasActiveFilters" class="text-orange-600">(filters applied)</span>
      </p>
    </div>

    <!-- Slot Machine Display -->
    <div
      class="relative mx-auto max-w-md mb-8 overflow-hidden rounded-2xl bg-white border-2 border-orange-200"
      :class="{ 'border-orange-500 glow': showWinner }"
    >
      <!-- Display Window -->
      <div class="h-48 flex items-center justify-center p-6">
        <!-- Empty State -->
        <div
          v-if="!currentDisplay && !isSpinning"
          class="text-center text-orange-500 animate-fade-in"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-12 h-12 mx-auto mb-2 opacity-50"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
          >
            <path d="M6 3h12l4 6-10 13L2 9z" />
            <path d="M12 22V9" />
            <path d="m2 9 10-6 10 6" />
          </svg>
          <p>Press spin to get started!</p>
        </div>

        <!-- Spinning/Result Display -->
        <div
          v-else-if="currentDisplay"
          class="w-full text-center"
          :class="{ 'animate-celebration': showWinner }"
        >
          <h3
            class="text-2xl font-bold mb-2"
            :class="showWinner ? 'text-gradient' : 'text-orange-200'"
          >
            {{ currentDisplay.name }}
          </h3>
          <p class="text-orange-400 text-sm mb-3 line-clamp-2">
            {{ currentDisplay.description }}
          </p>
          <div class="flex items-center justify-center gap-4 text-sm">
            <span class="text-orange-600 font-semibold">{{
              formatPrice(currentDisplay.price)
            }}</span>
            <span class="text-orange-400">•</span>
            <span class="text-orange-600">{{ formatTime(currentDisplay.duration) }}</span>
          </div>
        </div>
      </div>

      <!-- Decorative slot lines -->
      <div
        class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-orange-400/50 to-transparent"
      />
      <div
        class="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-orange-400/50 to-transparent"
      />
    </div>

    <!-- Winner Actions -->
    <div v-if="showWinner && winner" class="text-center mb-6 animate-fade-in">
      <p class="text-lg text-orange-300 mb-4">Your adventure awaits!</p>
      <div class="flex flex-wrap items-center justify-center gap-2">
        <span
          v-if="winner.hasFlights"
          class="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm"
        >
          Flights required
        </span>
        <span
          v-if="winner.requiresDriving"
          class="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-sm"
        >
          {{ winner.driveTime ? formatTime(winner.driveTime) + ' drive' : 'Driving required' }}
        </span>
      </div>
    </div>

    <!-- Controls -->
    <div class="flex justify-center gap-4">
      <button
        v-if="!showWinner"
        class="btn-primary min-w-[140px]"
        :disabled="isSpinning || filteredExperiences.length === 0"
        :class="{ 'opacity-50 cursor-not-allowed': isSpinning || filteredExperiences.length === 0 }"
        @click="startSpin"
      >
        <span v-if="isSpinning" class="flex items-center gap-2">
          <svg class="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          Spinning...
        </span>
        <span v-else>Spin!</span>
      </button>

      <button v-if="showWinner" class="btn-primary" @click="startSpin">Spin Again</button>

      <button v-if="showWinner" class="btn-secondary" @click="reset">Reset</button>
    </div>

    <!-- No experiences warning -->
    <p v-if="filteredExperiences.length === 0" class="text-center text-amber-400 mt-4 text-sm">
      No experiences match your filters. Try adjusting them!
    </p>

    <!-- Experience count -->
    <p v-else class="text-center text-orange-500 mt-4 text-sm">
      {{ filteredExperiences.length }} experience{{
        filteredExperiences.length === 1 ? '' : 's'
      }}
      in the pool
    </p>
  </div>
</template>

<script setup lang="ts">
  import type { Experience } from '~/types/experience'
  import { formatTime, formatPrice } from '~/utils/formatTime'

  const { filteredExperiences, getRandomExperience, hasActiveFilters } = useExperiences()

  const isSpinning = ref(false)
  const currentDisplay = ref<Experience | null>(null)
  const winner = ref<Experience | null>(null)
  const showWinner = ref(false)

  let spinInterval: ReturnType<typeof setInterval> | null = null

  function startSpin() {
    if (filteredExperiences.value.length === 0) return

    // Reset state
    winner.value = null
    showWinner.value = false
    isSpinning.value = true

    // Pick the winner ahead of time
    const finalWinner = getRandomExperience()

    // Start rapid cycling through experiences
    let spinCount = 0
    const maxSpins = 30 + Math.floor(Math.random() * 20) // 30-50 spins
    let currentSpeed = 50

    spinInterval = setInterval(() => {
      // Pick a random experience to display
      const randomIndex = Math.floor(Math.random() * filteredExperiences.value.length)
      currentDisplay.value = filteredExperiences.value[randomIndex]

      spinCount++

      // Slow down towards the end
      if (spinCount > maxSpins - 10) {
        currentSpeed += 30
        if (spinInterval) {
          clearInterval(spinInterval)
          spinInterval = setInterval(
            () => {
              const randomIndex = Math.floor(Math.random() * filteredExperiences.value.length)
              currentDisplay.value = filteredExperiences.value[randomIndex]
              spinCount++

              if (spinCount >= maxSpins) {
                stopSpin(finalWinner)
              }
            },
            currentSpeed + (spinCount - (maxSpins - 10)) * 40
          )
        }
      }

      if (spinCount >= maxSpins) {
        stopSpin(finalWinner)
      }
    }, currentSpeed)
  }

  function stopSpin(finalWinner: Experience | null) {
    if (spinInterval) {
      clearInterval(spinInterval)
      spinInterval = null
    }

    isSpinning.value = false
    currentDisplay.value = finalWinner
    winner.value = finalWinner
    showWinner.value = true
  }

  function reset() {
    winner.value = null
    showWinner.value = false
    currentDisplay.value = null
  }

  onUnmounted(() => {
    if (spinInterval) {
      clearInterval(spinInterval)
    }
  })
</script>

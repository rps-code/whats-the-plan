<template>
  <div class="glass-card p-8">
    <div class="text-center mb-6">
      <h2 class="text-2xl font-bold text-gradient mb-2">Feeling Lucky?</h2>
      <p class="text-orange-700">
        Let fate decide our next adventure
        <span v-if="hasActiveFilters" class="text-orange-600">(filters applied)</span>
      </p>
    </div>

    <!-- Slot Machine Display -->
    <div
      class="slot-machine relative mx-auto max-w-md mb-8 overflow-hidden rounded-2xl bg-white border-2 border-orange-200"
      :class="{
        'border-orange-500 glow': showWinner,
        'is-spinning': isSpinning
      }"
    >
      <!-- Decorative frame -->
      <div class="absolute inset-0 pointer-events-none z-10">
        <div
          class="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-white via-white/80 to-transparent"
        />
        <div
          class="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white via-white/80 to-transparent"
        />
      </div>

      <!-- Display Window -->
      <div class="h-56 flex items-center justify-center p-6 relative">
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

        <!-- Spinning Reel -->
        <div
          v-else
          class="reel-container w-full"
          :class="{
            'reel-spinning': isSpinning,
            'reel-stopped': showWinner
          }"
        >
          <!-- Previous item (faded above) -->
          <div
            v-if="reelItems.prev"
            class="reel-item reel-item-prev text-center opacity-60 scale-90 blur-[1px]"
          >
            <h3 class="text-lg font-bold text-orange-300 truncate">
              {{ reelItems.prev.name }}
            </h3>
          </div>

          <!-- Current item (center) -->
          <div
            class="reel-item reel-item-current text-center py-4"
            :class="{ 'winner-bounce': showWinner }"
          >
            <h3
              class="text-2xl font-bold mb-2"
              :class="showWinner ? 'text-gradient' : 'text-orange-400'"
            >
              {{ currentDisplay?.name }}
            </h3>
            <p class="text-orange-400 text-sm mb-3 line-clamp-2">
              {{ currentDisplay?.description }}
            </p>
            <div class="flex items-center justify-center gap-3 text-sm flex-wrap">
              <span class="text-orange-600 font-semibold">{{
                formatPrice(currentDisplay?.price || 0)
              }}</span>
              <span class="text-orange-400">•</span>
              <span class="text-orange-600">{{ formatTime(currentDisplay?.duration || 0) }}</span>
              <template v-if="currentDisplay?.driveTime">
                <span class="text-orange-400">•</span>
                <span class="text-orange-600"
                  >{{ formatTime(currentDisplay.driveTime) }} drive</span
                >
              </template>
            </div>
          </div>

          <!-- Next item (faded below) -->
          <div
            v-if="reelItems.next"
            class="reel-item reel-item-next text-center opacity-60 scale-90 blur-[1px]"
          >
            <h3 class="text-lg font-bold text-orange-300 truncate">
              {{ reelItems.next.name }}
            </h3>
          </div>
        </div>

        <!-- Spinning overlay effect -->
        <div v-if="isSpinning" class="absolute inset-0 pointer-events-none spinning-overlay" />
      </div>

      <!-- Side decorations -->
      <div
        class="absolute top-1/2 left-2 -translate-y-1/2 w-1 h-16 bg-gradient-to-b from-orange-300 via-orange-500 to-orange-300 rounded-full opacity-50"
      />
      <div
        class="absolute top-1/2 right-2 -translate-y-1/2 w-1 h-16 bg-gradient-to-b from-orange-300 via-orange-500 to-orange-300 rounded-full opacity-50"
      />
    </div>

    <!-- Winner Actions -->
    <div v-if="showWinner && winner" class="text-center mb-6 animate-fade-in">
      <p class="text-lg text-orange-700 mb-4">Your adventure awaits!</p>
      <div v-if="winner.hasFlights" class="flex justify-center">
        <span class="px-3 py-1 rounded-full bg-blue-500/20 text-blue-600 text-sm">
          Flights required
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
      {{ filteredExperiences.length }} experience{{ filteredExperiences.length === 1 ? '' : 's' }}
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

  // Track prev/next items for reel effect
  const reelItems = ref<{
    prev: Experience | null
    next: Experience | null
  }>({ prev: null, next: null })

  let spinTimeout: ReturnType<typeof setTimeout> | null = null

  function getRandomExperiences(count: number): Experience[] {
    const results: Experience[] = []
    const available = [...filteredExperiences.value]
    for (let i = 0; i < count && available.length > 0; i++) {
      const idx = Math.floor(Math.random() * available.length)
      results.push(available.splice(idx, 1)[0])
    }
    return results
  }

  function updateReelDisplay(experience: Experience) {
    const items = getRandomExperiences(2)
    reelItems.value = {
      prev: items[0] || null,
      next: items[1] || null
    }
    currentDisplay.value = experience
  }

  function startSpin() {
    if (filteredExperiences.value.length === 0) return

    // Reset state
    winner.value = null
    showWinner.value = false
    isSpinning.value = true

    // Pick the winner ahead of time
    const finalWinner = getRandomExperience()

    // Animation timing parameters
    const totalDuration = 3000 // 3 seconds total
    const phases = [
      { duration: 800, interval: 60 }, // Fast phase
      { duration: 800, interval: 100 }, // Medium phase
      { duration: 800, interval: 180 }, // Slow phase
      { duration: 600, interval: 350 } // Very slow phase
    ]

    let elapsed = 0

    function runPhase(phaseIndex: number) {
      if (phaseIndex >= phases.length) {
        // Final reveal
        stopSpin(finalWinner)
        return
      }

      const phase = phases[phaseIndex]
      const phaseEnd = elapsed + phase.duration

      function tick() {
        if (!isSpinning.value) return

        // Update display with random experience
        const randomExp =
          filteredExperiences.value[Math.floor(Math.random() * filteredExperiences.value.length)]
        updateReelDisplay(randomExp)

        elapsed += phase.interval

        if (elapsed < phaseEnd) {
          spinTimeout = setTimeout(tick, phase.interval)
        } else {
          // Move to next phase
          runPhase(phaseIndex + 1)
        }
      }

      tick()
    }

    // Start the animation
    runPhase(0)
  }

  function stopSpin(finalWinner: Experience | null) {
    if (spinTimeout) {
      clearTimeout(spinTimeout)
      spinTimeout = null
    }

    // Show winner with a small delay for dramatic effect
    setTimeout(() => {
      isSpinning.value = false
      currentDisplay.value = finalWinner
      reelItems.value = { prev: null, next: null }
      winner.value = finalWinner
      showWinner.value = true
    }, 100)
  }

  function reset() {
    winner.value = null
    showWinner.value = false
    currentDisplay.value = null
    reelItems.value = { prev: null, next: null }
  }

  onUnmounted(() => {
    if (spinTimeout) {
      clearTimeout(spinTimeout)
    }
  })
</script>

<style scoped>
  .slot-machine {
    transition: all 0.3s ease;
  }

  .slot-machine.is-spinning {
    box-shadow: 0 0 30px rgba(249, 115, 22, 0.3);
  }

  .reel-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }

  .reel-item {
    transition: all 0.08s ease-out;
  }

  .reel-spinning .reel-item {
    animation: reelPulse 0.1s ease-in-out infinite alternate;
  }

  .reel-spinning .reel-item-current {
    animation: reelSlide 0.08s ease-out;
  }

  @keyframes reelSlide {
    0% {
      transform: translateY(-20px);
      opacity: 0.5;
    }
    100% {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @keyframes reelPulse {
    0% {
      transform: scale(1);
    }
    100% {
      transform: scale(1.02);
    }
  }

  .winner-bounce {
    animation: winnerReveal 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  @keyframes winnerReveal {
    0% {
      transform: scale(0.8) translateY(10px);
      opacity: 0;
    }
    50% {
      transform: scale(1.1) translateY(-5px);
    }
    100% {
      transform: scale(1) translateY(0);
      opacity: 1;
    }
  }

  .spinning-overlay {
    background: linear-gradient(
      180deg,
      transparent 0%,
      rgba(255, 255, 255, 0.1) 25%,
      rgba(249, 115, 22, 0.05) 50%,
      rgba(255, 255, 255, 0.1) 75%,
      transparent 100%
    );
    animation: shimmer 0.5s linear infinite;
  }

  @keyframes shimmer {
    0% {
      transform: translateY(-100%);
    }
    100% {
      transform: translateY(100%);
    }
  }

  .reel-stopped {
    animation: settleIn 0.3s ease-out;
  }

  @keyframes settleIn {
    0% {
      transform: translateY(-5px);
    }
    50% {
      transform: translateY(3px);
    }
    100% {
      transform: translateY(0);
    }
  }

  /* Glow pulse on winner */
  .slot-machine.glow {
    animation: glowPulse 1.5s ease-in-out infinite;
  }

  @keyframes glowPulse {
    0%,
    100% {
      box-shadow: 0 0 30px rgba(249, 115, 22, 0.4);
    }
    50% {
      box-shadow:
        0 0 50px rgba(249, 115, 22, 0.6),
        0 0 80px rgba(236, 72, 153, 0.3);
    }
  }
</style>

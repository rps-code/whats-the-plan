<script setup lang="ts">
  const { filteredExperiences, experiences, hasActiveFilters, clearFilters, isLoading } =
    useExperiences()
</script>

<template>
  <div>
    <!-- Loading State -->
    <div v-if="isLoading" class="flex flex-col items-center justify-center py-20">
      <div class="blob-loader">
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
        <div class="blob blob-3"></div>
      </div>
      <p class="mt-6 text-orange-600 font-medium">Loading experiences...</p>
    </div>

    <template v-else>
      <!-- Results count -->
      <div class="flex items-center justify-between mb-4">
        <p class="text-sm text-orange-700">
          Showing
          <span class="text-orange-900 font-semibold">{{ filteredExperiences.length }}</span>
          of
          <span class="text-orange-900 font-semibold">{{ experiences.length }}</span>
          experiences
        </p>
      </div>

      <!-- Experience Grid -->
      <div
        v-if="filteredExperiences.length > 0"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
      <TransitionGroup name="list">
        <ExperienceCard
          v-for="experience in filteredExperiences"
          :key="experience.id"
          :experience="experience"
        />
      </TransitionGroup>
    </div>

    <!-- Empty State -->
    <div v-else class="glass-card p-12 text-center">
      <div class="max-w-md mx-auto">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-16 h-16 mx-auto text-orange-600 mb-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
          <path d="M8 11h6" />
        </svg>
        <h3 class="text-xl font-semibold text-orange-300 mb-2">No experiences found</h3>
        <p class="text-orange-500 mb-6">
          Try adjusting your filters to see more options. Maybe loosen the budget or duration
          limits?
        </p>
        <button v-if="hasActiveFilters" class="btn-primary" @click="clearFilters">
          Clear all filters
        </button>
      </div>
    </div>
    </template>
  </div>
</template>

<style scoped>
  .list-enter-active,
  .list-leave-active {
    transition: all 0.3s ease;
  }

  .list-enter-from,
  .list-leave-to {
    opacity: 0;
    transform: translateY(10px);
  }

  .blob-loader {
    position: relative;
    width: 120px;
    height: 80px;
  }

  .blob {
    position: absolute;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    opacity: 0.8;
    filter: blur(2px);
    animation: blob-bounce 1.4s ease-in-out infinite;
  }

  .blob-1 {
    background: linear-gradient(135deg, #f97316, #fb923c);
    left: 0;
    animation-delay: 0s;
  }

  .blob-2 {
    background: linear-gradient(135deg, #ec4899, #f472b6);
    left: 35px;
    animation-delay: 0.2s;
  }

  .blob-3 {
    background: linear-gradient(135deg, #ffb74d, #ffd54f);
    left: 70px;
    animation-delay: 0.4s;
  }

  @keyframes blob-bounce {
    0%, 100% {
      transform: translateY(0) scale(1);
    }
    50% {
      transform: translateY(-20px) scale(1.1);
    }
  }
</style>

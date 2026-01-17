<template>
  <div
    class="glass-card p-5 hover:border-orange-400 transition-all duration-300 group hover:shadow-xl relative h-full"
  >
    <div class="flex flex-col h-full">
      <!-- Header with Title and Price -->
      <div class="flex justify-between items-start gap-3 mb-3">
        <h3
          class="text-lg font-bold text-orange-950 group-hover:text-orange-700 transition-colors leading-snug line-clamp-2"
        >
          {{ experience.name }}
        </h3>
        <div class="text-right shrink-0">
          <template v-if="experience.price <= 0">
            <span class="text-sm font-semibold text-orange-600">Free</span>
          </template>
          <template v-else>
            <div class="text-sm font-semibold text-orange-600">
              {{ formatPrice(experience.price / 2) }}
              <span class="text-xs text-orange-400 font-normal">pp</span>
            </div>
            <div class="text-xs text-orange-400">{{ formatPrice(experience.price) }} total</div>
          </template>
        </div>
      </div>

      <!-- Description -->
      <p class="text-sm text-orange-700 leading-relaxed line-clamp-2 mb-4 flex-grow">
        {{ experience.description }}
      </p>

      <!-- Duration & Drive Time -->
      <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-orange-600 text-sm mb-3">
        <div class="flex items-center gap-1.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span class="font-medium">{{ formatTime(experience.duration) }}</span>
        </div>
        <div v-if="experience.requiresDriving && experience.driveTime" class="flex items-center gap-1.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              d="M14 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C13.7 10.6 11 10 11 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H3c-.6 0-1.1.4-1.4.9l-1 1.8"
            />
            <circle cx="4" cy="17" r="2" />
            <circle cx="12" cy="17" r="2" />
            <path d="M6 17h4" />
            <path d="M18 8l4 4m0 0l-4 4m4-4H16" />
          </svg>
          <span class="font-medium">{{ formatTime(experience.driveTime / 2) }}</span>
        </div>
      </div>

      <!-- Travel Badge -->
      <div class="flex flex-wrap gap-2 pt-3 border-t border-orange-100">
        <!-- Flights Badge -->
        <div
          v-if="experience.hasFlights"
          class="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-100 text-sky-700 text-xs font-medium border border-sky-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"
            />
          </svg>
          Flights
        </div>

        <!-- At home (no flights, no driving) -->
        <div
          v-else-if="!experience.requiresDriving"
          class="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-600 text-xs font-medium border border-emerald-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          Home
        </div>

        <!-- Driving (no flights, requires driving) -->
        <div
          v-else
          class="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 text-amber-600 text-xs font-medium border border-amber-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-3.5 h-3.5"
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
          </svg>
          Driving
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import type { Experience } from '~/types/experience'
  import { formatTime, formatPrice } from '~/utils/formatTime'

  const props = defineProps<{
    experience: Experience
  }>()

</script>

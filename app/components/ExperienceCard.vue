<template>
  <div
    class="glass-card p-6 hover:border-orange-400 transition-all duration-300 group hover:shadow-xl relative"
  >
    <div class="flex flex-col h-full">
      <!-- Price Badge - Top Right -->
      <div class="absolute top-4 right-4 text-right">
        <template v-if="experience.price <= 0">
          <span class="text-sm font-semibold text-orange-600">Free</span>
        </template>
        <template v-else>
          <span class="text-sm font-semibold text-orange-600">{{
            formatPrice(experience.price / 2)
          }}</span>
          <span class="text-xs text-orange-400"> pp</span>
          <div class="text-xs text-orange-400">{{ formatPrice(experience.price) }} total</div>
        </template>
      </div>

      <!-- Header -->
      <div class="mb-4">
        <h3
          class="text-xl font-bold text-orange-950 group-hover:text-orange-700 transition-colors pr-12 mb-2 leading-tight"
        >
          {{ experience.name }}
        </h3>
        <p class="text-base text-orange-800 leading-relaxed">
          {{ experience.description }}
        </p>
      </div>

      <!-- Duration & Drive Time -->
      <div class="flex flex-wrap items-center gap-3 text-orange-700 mb-4">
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
          <span class="text-sm font-medium">{{ formatTime(experience.duration) }}</span>
        </div>
        <div v-if="experience.driveTime" class="flex items-center gap-1.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-4 h-4"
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
          <span class="text-sm font-medium">{{ formatTime(experience.driveTime) }} drive</span>
        </div>
      </div>

      <!-- Travel Info -->
      <div class="flex flex-wrap gap-2 mt-auto">
        <!-- Flight Badge -->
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

        <!-- No Flight Badge -->
        <div
          v-else
          class="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-50 text-orange-500 text-xs font-medium border border-orange-200"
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
            <line x1="2" y1="2" x2="22" y2="22" />
          </svg>
          No flights
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import type { Experience } from '~/types/experience'
  import { formatTime, formatPrice } from '~/utils/formatTime'

  defineProps<{
    experience: Experience
  }>()
</script>

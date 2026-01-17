<template>
  <header class="mb-12">
    <!-- Title -->
    <div class="text-center mb-4 py-12">
      <h1 class="text-5xl md:text-6xl font-black text-gradient mb-4 tracking-tight">
        What's The Plan?
      </h1>
      <div v-if="weatherLoaded" class="flex items-center justify-center gap-6 text-orange-700">
        <div class="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="1" x2="12" y2="3"/>
            <line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/>
            <line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>
          <span class="text-lg font-medium">{{ temperature }}°C</span>
        </div>
        <div class="text-orange-400">•</div>
        <div class="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
          <span class="text-lg font-medium">{{ currentTime }}</span>
        </div>
        <div class="text-orange-400">•</div>
        <div class="flex items-center gap-2">
          <span class="text-lg font-medium">{{ location }}</span>
        </div>
      </div>
      <p v-else class="text-lg text-orange-600">
        Loading weather...
      </p>
    </div>

    <!-- Tab Navigation -->
    <nav class="flex justify-center">
      <div class="inline-flex bg-white/80 rounded-xl p-1.5 border border-orange-200 shadow-lg">
        <button
          class="px-8 py-3 rounded-lg font-medium transition-all duration-200"
          :class="
            activeTab === 'browse'
              ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/30'
              : 'text-orange-600 hover:text-orange-700 hover:bg-orange-50'
          "
          @click="activeTab = 'browse'"
        >
          <span class="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            Browse
          </span>
        </button>

        <button
          class="px-8 py-3 rounded-lg font-medium transition-all duration-200"
          :class="
            activeTab === 'gamble'
              ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/30'
              : 'text-orange-600 hover:text-orange-700 hover:bg-orange-50'
          "
          @click="activeTab = 'gamble'"
        >
          <span class="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M6 3h12l4 6-10 13L2 9z" />
              <path d="M12 22V9" />
              <path d="m2 9 10-6 10 6" />
            </svg>
            Gamble
          </span>
        </button>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
  const activeTab = defineModel<'browse' | 'gamble'>({ default: 'browse' })

  const weatherLoaded = ref(false)
  const temperature = ref(0)
  const currentTime = ref('')
  const location = ref('Preston')

  // Preston, GB coordinates as fallback
  const PRESTON_LAT = 53.7632
  const PRESTON_LON = -2.7031

  async function getWeather(lat: number, lon: number) {
    try {
      // Using Open-Meteo API (free, no API key needed)
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m`
      )
      const data = await response.json()
      temperature.value = Math.round(data.current.temperature_2m)
    } catch (error) {
      console.error('Failed to fetch weather:', error)
      temperature.value = 15 // Fallback temperature
    }
  }

  async function getCityName(lat: number, lon: number): Promise<string> {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
      )
      const data = await response.json()
      return data.address?.city || data.address?.town || data.address?.village || 'Your Location'
    } catch (error) {
      console.error('Failed to get city name:', error)
      return 'Your Location'
    }
  }

  async function getLocation() {
    try {
      // Try to get browser geolocation
      if ('geolocation' in navigator) {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            timeout: 5000,
            maximumAge: 300000 // 5 minutes
          })
        })

        const lat = position.coords.latitude
        const lon = position.coords.longitude

        await getWeather(lat, lon)
        location.value = await getCityName(lat, lon)
      } else {
        // Fallback to Preston
        await getWeather(PRESTON_LAT, PRESTON_LON)
        location.value = 'Preston'
      }
    } catch (error) {
      // Geolocation failed or denied, fallback to Preston
      console.log('Using Preston fallback')
      await getWeather(PRESTON_LAT, PRESTON_LON)
      location.value = 'Preston'
    }

    weatherLoaded.value = true
  }

  function updateTime() {
    const now = new Date()
    currentTime.value = now.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  onMounted(() => {
    getLocation()
    updateTime()
    // Update time every minute
    setInterval(updateTime, 60000)
  })
</script>

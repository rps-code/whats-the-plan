<template>
  <div class="min-h-screen py-8 px-4">
    <div class="max-w-7xl mx-auto">
      <!-- Header with Tab Navigation -->
      <AppHeader v-model="activeTab" />

      <!-- Browse View -->
      <div v-if="activeTab === 'browse'" class="animate-fade-in">
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <!-- Filters Sidebar -->
          <aside class="lg:col-span-1">
            <div class="lg:sticky lg:top-8">
              <FilterPanel />
            </div>
          </aside>

          <!-- Experience List -->
          <main class="lg:col-span-3">
            <ExperienceList />
          </main>
        </div>
      </div>

      <!-- Gamble View -->
      <div v-else-if="activeTab === 'gamble'" class="animate-fade-in">
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <!-- Filters (collapsed on gamble view) -->
          <aside class="lg:col-span-1">
            <div class="lg:sticky lg:top-8">
              <FilterPanel />
            </div>
          </aside>

          <!-- Slot Machine -->
          <main class="lg:col-span-3">
            <SlotMachine />
          </main>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  const activeTab = ref<'browse' | 'gamble'>('browse')
</script>

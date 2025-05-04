<script setup lang="ts">
defineProps({
  city: {
    type: Object,
    default: () => {},
  },
});

defineEmits(['click'])
</script>

<template>
  <div
    class="flex items-center py-5 px-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer hover:border-blue-200 hover:bg-blue-50 group"
    @click="$emit('click')"
  >
    <!-- Left side: City Info -->
    <div class="flex flex-col flex-1">
      <h2 class="text-2xl font-bold text-gray-800 group-hover:text-blue-700 transition-colors duration-200">
        {{ city.city }}
      </h2>
      <h3 class="text-gray-600 font-medium mt-1">
        {{ city.state }}
        <span v-if="city.country" class="text-gray-400 ml-2">
          {{ city.country }}
        </span>
      </h3>
    </div>

    <!-- Right side: Weather Info -->
    <div class="flex flex-col items-end gap-3">
      <!-- Current Temperature -->
      <div class="flex items-baseline gap-2">
        <span class="text-4xl font-bold text-gray-800">
          {{ Math.round(city.weather.main.temp) }}&deg;
        </span>
        <span class="text-gray-400 text-sm">
          {{ city.weather.weather[0]?.main || 'Clear' }}
        </span>
      </div>

      <!-- High/Low Temperatures -->
      <div class="flex items-center gap-4 bg-gray-50 rounded-lg px-4 py-2 border border-gray-100">
        <div class="flex items-center gap-1">
          <svg class="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v13.586l3.293-3.293a1 1 0 111.414 1.414l-5 5a1 1 0 01-1.414 0l-5-5a1 1 0 111.414-1.414L9 16.586V3a1 1 0 011-1z" clip-rule="evenodd"/>
          </svg>
          <span class="text-gray-700 font-medium text-sm">
            H: {{ Math.round(city.weather.main.temp_max) }}&deg;
          </span>
        </div>
        <div class="w-px h-4 bg-gray-200"></div>
        <div class="flex items-center gap-1">
          <svg class="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
          </svg>
          <span class="text-gray-700 font-medium text-sm">
            L: {{ Math.round(city.weather.main.temp_min) }}&deg;
          </span>
        </div>
      </div>

      <!-- Weather Icon (Optional - if you have icon data) -->
      <div v-if="city.weather.weather[0]?.icon" class="mt-1">
        <img 
          :src="`https://openweathermap.org/img/wn/${city.weather.weather[0].icon}.png`" 
          :alt="city.weather.weather[0]?.description"
          class="w-10 h-10"
        />
      </div>
    </div>

    <!-- Chevron indicator -->
    <div class="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
      <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </div>
  </div>
</template>
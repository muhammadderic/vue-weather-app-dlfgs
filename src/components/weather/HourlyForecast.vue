<script setup lang="ts">
  import type { ForecastItem } from '@/types/weather';

  interface Props {
    hourlyForecast: ForecastItem[];
  }

  const props = defineProps<Props>();
</script>

<template>
  <div class="py-10 px-4" v-if="hourlyForecast.length > 0">
    <div class="max-w-6xl mx-auto">
      <div class="bg-gradient-to-r from-sky-800/60 to-blue-800/60 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
        <div class="flex items-center mb-6">
          <div class="w-2 h-8 bg-gradient-to-b from-cyan-400 to-blue-400 rounded-full mr-3"></div>
          <h2 class="text-2xl font-bold text-white">Hourly Forecast</h2>
          <span class="ml-3 text-sm bg-blue-300/30 px-3 py-1 rounded-full">Every 3 hours</span>
        </div>
        
        <div class="relative">
          <div class="flex space-x-6 overflow-x-auto pb-6 px-2 scroll-container flex space-x-6">
            <div
              v-for="(hourData, index) in hourlyForecast"
              :key="hourData.dt"
              :class="['flex flex-col items-center p-5 rounded-2xl min-w-[120px] transition-all duration-300 hover:scale-105',
                        index === 0 ? 'bg-gradient-to-br from-cyan-300/60 to-blue-300/60 shadow-lg' : 'bg-white/15 hover:bg-white/40']"
            >
              <p class="text-lg font-semibold mb-3">
                {{
                  new Date(hourData.currentTime).toLocaleTimeString("en-us", {
                    hour: "numeric",
                    hour12: true,
                  })
                }}
              </p>
              <img
                class="w-16 h-16 mb-3 drop-shadow-lg"
                :src="`https://openweathermap.org/img/wn/${hourData.weather[0]?.icon || '01d'}@2x.png`"
                :alt="hourData.weather[0]?.description || 'Weather icon'"
              />
              <div class="text-center">
                <p class="text-2xl font-bold mb-1">
                  {{ Math.round(hourData.temp) }}&deg;
                </p>
                <p class="text-sm text-blue-200 capitalize truncate max-w-[100px]">
                  {{ hourData.weather[0]?.description || '' }}
                </p>
              </div>
            </div>
          </div>
          <p class="text-sm text-blue-300 mt-6 pt-4 border-t border-white/10 text-center italic">
            * Forecast updates every 3 hours
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
  /* Improved scroll container */
  .scroll-container {
    width: 100%;
    overflow-x: auto;
    padding-bottom: 1.5rem;
    padding-right: 2rem;
    padding-left: 2rem;
    -webkit-overflow-scrolling: touch; /* Smooth scrolling on iOS */
  }

  .scroll-container::-webkit-scrollbar {
    height: 8px;
  }

  .scroll-container::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 4px;
  }

  .scroll-container::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3);
    border-radius: 4px;
  }

  .scroll-container::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.5);
  }
</style>
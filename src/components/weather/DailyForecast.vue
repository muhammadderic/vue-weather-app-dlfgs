<script setup lang="ts">
  import type { ForecastItem } from '@/types/weather';

  interface Props {
    dailyForecast: ForecastItem[];
  }

  const props = defineProps<Props>();
</script>

<template>
  <div class="py-10 px-4" v-if="dailyForecast.length > 0">
    <div class="max-w-4xl mx-auto">
      <div class="bg-gradient-to-r from-sky-800/40 to-blue-900/40 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
        <div class="flex items-center mb-8">
          <div class="w-2 h-8 bg-gradient-to-b from-emerald-400 to-teal-400 rounded-full mr-3"></div>
          <h2 class="text-2xl font-bold text-white">5-Day Forecast</h2>
          <span class="ml-3 text-sm bg-blue-300/30 px-3 py-1 rounded-full">Daily Outlook</span>
        </div>
        
        <div class="space-y-3">
          <div
            v-for="(day, index) in dailyForecast"
            :key="day.dt"
            class="group flex items-center p-5 rounded-2xl transition-all duration-300 hover:bg-white/30 hover:shadow-lg"
          >
            <p class="flex-1 text-xl font-semibold min-w-[160px]">
              {{
                new Date(day.currentTime).toLocaleDateString("en-us", {
                  weekday: "long",
                })
              }}
              <span class="block text-sm font-normal text-blue-200 mt-1">
                {{
                  new Date(day.currentTime).toLocaleDateString("en-us", {
                    month: "short",
                    day: "numeric",
                  })
                }}
              </span>
            </p>
            
            <div class="flex items-center gap-4">
              <img
                class="w-14 h-14 group-hover:scale-110 transition-transform duration-300"
                :src="`https://openweathermap.org/img/wn/${day.weather[0]?.icon || '01d'}@2x.png`"
                :alt="day.weather[0]?.description || 'Weather icon'"
              />
              <p class="text-sm text-blue-200 capitalize w-24 text-center hidden md:block">
                {{ day.weather[0]?.description || '' }}
              </p>
            </div>
            
            <div class="flex items-center gap-6 flex-1 justify-end">
              <div class="flex items-center gap-4">
                <div class="flex flex-col items-end">
                  <div class="flex items-center gap-2">
                    <span class="text-lg font-bold">{{ Math.round(day.temp_max!) }}&deg;</span>
                    <div class="w-12 h-2 bg-gradient-to-r from-red-400 to-orange-400 rounded-full"></div>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-lg font-bold text-blue-200">{{ Math.round(day.temp_min!) }}&deg;</span>
                    <div class="w-12 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <p class="text-sm text-blue-300 mt-8 pt-4 border-t border-white/10 text-center">
          <span class="inline-flex items-center gap-2">
            <span class="text-emerald-300">ℹ️</span>
            Daily forecasts derived from 3-hour interval data
          </span>
        </p>
      </div>
    </div>
  </div>
</template>
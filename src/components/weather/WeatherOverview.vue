<script setup lang="ts">
  import type { WeatherData } from '@/types/weather';

  interface Props {
    weatherData: WeatherData;
    city: string | string[] | undefined;
  }

  const props = defineProps<Props>();
</script>

<template>
  <div class="relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent"></div>
    <div class="relative flex flex-col items-center text-white py-8 px-4">
      <div class="max-w-4xl w-full">
        <h1 class="text-5xl font-bold text-center mb-3 text-shadow-lg">{{ city }}</h1>
        <p class="text-center text-blue-100 mb-10 text-lg font-medium">
          <span class="inline-block bg-white/10 px-4 py-2 rounded-full">
            {{
              new Date().toLocaleDateString("en-us", {
                weekday: "long",
                day: "2-digit",
                month: "long",
              })
            }}
            ·
            {{
              new Date().toLocaleTimeString("en-us", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
              })
            }}
          </span>
        </p>
        
        <div class="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div class="text-center lg:text-left">
            <div class="text-9xl font-bold mb-2 text-shadow-xl">
              {{ Math.round(weatherData.current.temp) }}&deg;
            </div>
            <div class="flex items-center justify-center lg:justify-start gap-4 mb-6">
              <p class="text-xl bg-white/10 px-4 py-2 rounded-full">
                Feels like {{ Math.round(weatherData.current.feels_like) }}&deg;
              </p>
            </div>
          </div>
          
          <div class="text-center bg-white/10 backdrop-blur-sm p-8 rounded-3xl shadow-2xl">
            <img
              class="w-[140px] h-[140px] mx-auto mb-4 drop-shadow-xl"
              :src="`https://openweathermap.org/img/wn/${weatherData.current.weather[0]?.icon || '01d'}@4x.png`"
              :alt="weatherData.current.weather[0]?.description || 'Weather icon'"
            />
            <p class="text-2xl font-semibold capitalize tracking-wide">
              {{ weatherData.current.weather[0]?.description || 'Unknown' }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
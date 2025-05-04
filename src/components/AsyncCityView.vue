<script setup lang="ts">
  import axios from "axios";
  import { useRoute, useRouter } from "vue-router";
  import { ref, onMounted } from "vue";

  import type { ForecastItem, WeatherData } from "@/types/weather";
  import WeatherOverview from "./weather/WeatherOverview.vue";
  import HourlyForecast from "./weather/HourlyForecast.vue";
  import DailyForecast from "./weather/DailyForecast.vue";
  import type { SavedCity } from "@/types/city";

  const weatherAPIKey = import.meta.env.VITE_WEATHER_API_KEY;
  const route = useRoute();
  const weatherData = ref<WeatherData | null>(null);
  const hourlyForecast = ref<ForecastItem[]>([]);
  const dailyForecast = ref<ForecastItem[]>([]);
  const loading = ref(true);
  const error = ref<string | null>(null);

  const getWeatherData = async () => {
    try {
      loading.value = true;
      error.value = null;

      // Get current weather
      const currentWeatherResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${route.query.lat}&lon=${route.query.lng}&appid=${weatherAPIKey}&units=imperial`
      );

      // Get 5-day forecast with 3-hour intervals (free plan)
      const forecastResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${route.query.lat}&lon=${route.query.lng}&appid=${weatherAPIKey}&units=imperial`
      );

      const currentData = currentWeatherResponse.data;
      const forecastData = forecastResponse.data;

      // Combine data
      weatherData.value = {
        current: {
          dt: currentData.dt,
          temp: currentData.main.temp,
          feels_like: currentData.main.feels_like,
          weather: currentData.weather,
        },
        list: forecastData.list,
        city: forecastData.city,
      };

      // Process 3-hour forecast for next 24 hours (8 periods = 24 hours)
      processHourlyForecast();
      
      // Process daily forecast for next 5 days
      processDailyForecast();

    } catch (err: any) {
      console.error(err);
      error.value = err.response?.data?.message || "Failed to fetch weather data";
    } finally {
      loading.value = false;
    }
  };

  const processHourlyForecast = () => {
    if (!weatherData.value?.list || !weatherData.value.city) return;

    const localOffset = new Date().getTimezoneOffset() * 60000;
    const timezoneOffset = weatherData.value.city.timezone * 1000;

    // Take first 8 periods (24 hours) for hourly forecast
    const next24Hours = weatherData.value.list.slice(0, 8);

    hourlyForecast.value = next24Hours.map(item => {
      const utc = item.dt * 1000 + localOffset;
      return {
        dt: item.dt,
        currentTime: utc + timezoneOffset,
        temp: item.main.temp,
        weather: item.weather,
      };
    });
  };

  const processDailyForecast = () => {
    if (!weatherData.value?.list) return;

    const localOffset = new Date().getTimezoneOffset() * 60000;
    const timezoneOffset = weatherData.value.city?.timezone || 0;

    // Group forecast by day
    const dailyMap = new Map<string, {
      dt: number;
      temps: number[];
      weather: Array<{ description: string; icon: string }>;
      dt_txt: string;
    }>();

    weatherData.value.list.forEach(item => {
      const localDate = new Date(item.dt * 1000 + (timezoneOffset * 1000));
      const dayKey = localDate.toISOString().split('T')[0];

      // Ensure dayKey is not undefined
      if (!dayKey) return;

      if (!dailyMap.has(dayKey)) {
        dailyMap.set(dayKey, {
          dt: item.dt,
          temps: [item.main.temp],
          weather: item.weather,
          dt_txt: item.dt_txt,
        });
      } else {
        const existing = dailyMap.get(dayKey)!;
        existing.temps.push(item.main.temp);
        // Update weather to the midday forecast (usually around 12:00)
        const hour = new Date(item.dt * 1000 + (timezoneOffset * 1000)).getUTCHours();
        if (hour >= 11 && hour <= 14) {
          existing.weather = item.weather;
        }
      }
    });

    // Convert map to array and calculate min/max temps
    dailyForecast.value = Array.from(dailyMap.values())
      .slice(0, 5) // Next 5 days
      .map(day => {
        const utc = day.dt * 1000 + localOffset;
        return {
          dt: day.dt,
          currentTime: utc + timezoneOffset,
          temp: Math.max(...day.temps), // For display, use max temp
          temp_min: Math.min(...day.temps),
          temp_max: Math.max(...day.temps),
          weather: day.weather,
          isDailyForecast: true,
        };
      });
  };

  const router = useRouter();
  const removeCity = () => {
    // Handle localStorage safely
    const savedCitiesData = localStorage.getItem("savedCities");
    if (!savedCitiesData) {
      console.log("No saved cities found");
      router.push({ name: "home" });
      return;
    }

    // Parse with type safety
    const cities: SavedCity[] = JSON.parse(savedCitiesData);
    
    // Filter out the city to remove
    const updatedCities = cities.filter(
      (city: SavedCity) => city.id !== route.query.id
    );
    localStorage.setItem(
      "savedCities",
      JSON.stringify(updatedCities)
    );
    
    // Redirect to home page
    router.push({
      name: "home",
    });
  };

  onMounted(() => {
    getWeatherData();
  });
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-sky-700 to-blue-500">
    <!-- Loading and Error States -->
    <div v-if="loading" class="flex items-center justify-center min-h-screen">
      <div class="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl shadow-xl">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
        <p class="text-white text-lg font-medium">Loading weather data...</p>
      </div>
    </div>
    
    <div v-else-if="error" class="flex items-center justify-center min-h-screen">
      <div class="text-center p-8 bg-red-500/20 backdrop-blur-sm rounded-2xl shadow-xl max-w-md mx-4">
        <div class="text-red-300 text-4xl mb-4">⚠️</div>
        <p class="text-white text-lg font-medium mb-2">Something went wrong</p>
        <p class="text-red-200">{{ error }}</p>
      </div>
    </div>

    <div v-else-if="!weatherData" class="flex items-center justify-center min-h-screen">
      <div class="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl shadow-xl max-w-md mx-4">
        <div class="text-white text-4xl mb-4">🌤️</div>
        <p class="text-white text-lg font-medium">No weather data available</p>
      </div>
    </div>

    <div v-else class="min-h-screen">
      <!-- Banner -->
      <div
        v-if="route.query.preview"
        class="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-4 w-full text-center shadow-lg"
      >
        <p class="font-medium">
          <span class="inline-block animate-pulse mr-2">🔍</span>
          You're previewing this city. Tap the <span class="font-bold">"+</span> icon to start tracking.
        </p>
      </div>

      <!-- Weather Overview -->
      <WeatherOverview :weather-data="weatherData" :city="route.params.city" />

      <!-- 3-Hour Forecast (Next 24 hours) -->
      <HourlyForecast :hourly-forecast="hourlyForecast" />

      <!-- 5-Day Forecast -->
      <DailyForecast :daily-forecast="dailyForecast" />

      <div
        class="mx-10 flex items-center gap-4 p-4 bg-gradient-to-r from-red-500/5 to-red-600/5 border-l-4 border-red-400 rounded-xl text-white cursor-pointer transition-all duration-300 hover:from-red-500/15 hover:to-red-600/15 hover:shadow-lg group"
        @click="removeCity"
      >
        <div class="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-red-500/20 rounded-lg group-hover:bg-red-500/30 transition-colors duration-300">
          <i class="fa-solid fa-triangle-exclamation text-red-300 group-hover:text-red-200"></i>
        </div>
        <div>
          <p class="font-bold group-hover:text-red-100">Remove City</p>
          <p class="text-sm text-red-200/60">Click to delete from saved locations</p>
        </div>
      </div>
      
      <!-- Footer -->
      <div class="py-6 px-4 text-center">
        <p class="text-blue-300/60 text-sm">
          Powered by OpenWeather • Updated at {{ new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }}
        </p>
      </div>
    </div>
  </div>
</template>

<style>
  .text-shadow-lg {
    text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  }

  .text-shadow-xl {
    text-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }

  .animate-float {
    animation: float 3s ease-in-out infinite;
  }
</style>
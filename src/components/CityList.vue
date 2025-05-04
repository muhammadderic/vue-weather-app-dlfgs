<script setup lang="ts">
  import axios from "axios";
  import { ref } from "vue";
  import type { AxiosResponse } from "axios";
  import { useRouter } from "vue-router";

  import CityCard from "./CityCard.vue";

  interface CityCoords {
    lat: number;
    lng: number;
  }

  interface SavedCity {
    id: string;
    state: string;
    city: string;
    coords: CityCoords;
    weather?: any;
  }

  const weatherAPIKey = import.meta.env.VITE_WEATHER_API_KEY
  const savedCities = ref<SavedCity[]>([]);
  const getCities = async () => {
    if (localStorage.getItem("savedCities")) {

      const storedCities = localStorage.getItem("savedCities")
      if (storedCities) {
        savedCities.value = JSON.parse(storedCities)
      }

      const requests = [] as Promise<AxiosResponse<any>>[];;
      savedCities.value.forEach((city) => {
        requests.push(
          axios.get(
            `https://api.openweathermap.org/data/2.5/weather?lat=${city.coords.lat}&lon=${city.coords.lng}&appid=${weatherAPIKey}units=imperial`
          )
        );
      });

      const weatherData = await Promise.all(requests);

      weatherData.forEach((value, index) => {
        const city = savedCities.value[index];
        if (!city) return;

        city.weather = value.data;
      });
    }
  };
  await getCities();

  const router = useRouter();
  const goToCityView = (city: SavedCity) => {
    router.push({
      name: "cityView",
      params: { state: city.state, city: city.city },
      query: {
        id: city.id,
        lat: city.coords.lat,
        lng: city.coords.lng,
      },
    });
  };
</script>

<template>
  <div class="flex flex-col gap-6">
    <div v-for="city in savedCities" :key="city.id">
      <CityCard :city="city" @click="goToCityView(city)" />
    </div>

    <div 
      v-if="savedCities.length === 0" 
      class="bg-white border border-gray-200 rounded-xl shadow-sm p-8 text-center"
    >
      <div class="flex flex-col items-center justify-center gap-4">
        <svg 
          class="w-16 h-16 text-gray-300" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            stroke-width="1.5" 
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            stroke-width="1.5" 
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        <div>
          <h3 class="text-xl font-semibold text-gray-700 mb-2">
            No locations added yet
          </h3>
          <p class="text-gray-500 max-w-md mx-auto">
            To start tracking a location, search in the field above and select a city.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>


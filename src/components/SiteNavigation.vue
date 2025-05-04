<script setup lang="ts">
  import { RouterLink, useRoute, useRouter, type LocationQueryValue } from "vue-router";
  import { uid } from "uid";
  import { ref } from "vue";

  import BaseModal from "./BaseModal.vue";
  import type { SavedCity } from "@/types/city";

  const route = useRoute();
  const router = useRouter();

  const savedCities = ref<SavedCity[]>([]);
  const modalActive = ref<boolean>(false);

  // Helper function to convert query params to numbers
  const convertToNumber = (value: LocationQueryValue | LocationQueryValue[] | undefined): number => {
    if (Array.isArray(value)) {
      return parseFloat(value[0] || '0') || 0;
    }
    return parseFloat(value || '0') || 0;
  };

  const addCity = () => {
    // Don't save if on home page (no city/state params)
    // Or if required coordinates are missing
    if (!route.params.city || !route.params.state || !route.query.lat || !route.query.lng) {
      console.log("Cannot save: Missing required city data");
      return; // Exit early if on home page or missing data
    }

    // Handle localStorage safely
    const savedCitiesData = localStorage.getItem("savedCities");
    if (savedCitiesData) {
      savedCities.value = JSON.parse(savedCitiesData);
    }

    // Convert route params to proper types
    const locationObj: SavedCity = {
      id: uid(),
      state: Array.isArray(route.params.state) 
        ? route.params.state[0] || '' 
        : route.params.state || '',
      city: Array.isArray(route.params.city) 
        ? route.params.city[0] || '' 
        : route.params.city || '',
      coords: {
        lat: convertToNumber(route.query.lat),
        lng: convertToNumber(route.query.lng),
      },
    };

    // Check if city already exists to avoid duplicates
    const cityExists = savedCities.value.some(
      city => city.city === locationObj.city && city.state === locationObj.state
    );
    
    if (cityExists) {
      console.log("City already saved");
      return;
    }

    savedCities.value.push(locationObj);
    localStorage.setItem(
      "savedCities",
      JSON.stringify(savedCities.value)
    );

    let query = Object.assign({}, route.query);
    delete query.preview;
    query.id = locationObj.id;
    router.replace({ query });
  };

  const toggleModal = () => {
    modalActive.value = !modalActive.value;
  };
</script>

<template>
  <header class="sticky top-0 z-50 shadow-lg bg-gradient-to-b from-sky-700 to-blue-500">
    <nav class="container flex flex-col sm:flex-row items-center gap-4 text-white py-6">
      <RouterLink :to="{ name: 'home' }">
        <div class="flex items-center gap-3 ml-4">
          <i class="fa-solid fa-sun text-2xl"></i>
          <p class="text-2xl font-bold text-center text-shadow-lg">The Local Weather</p>
        </div>
      </RouterLink>

      <div class="flex gap-3 flex-1 justify-end">
        <i
          class="fa-solid fa-circle-info text-xl hover:text-weather-secondary duration-150 cursor-pointer"
          @click="toggleModal"
        ></i>
        <i
          class="fa-solid fa-plus text-xl hover:text-weather-secondary duration-150 cursor-pointer"
          @click="addCity"
          v-if="route.query"
        ></i>
      </div>

      <BaseModal
        :modalActive="modalActive"
        @close-modal="toggleModal"
      >
        <div class="text-black">
          <h1 class="text-2xl mb-1">About:</h1>
          <p class="mb-4">
            The Local Weather allows you to track the current and
            future weather of cities of your choosing.
          </p>
          <h2 class="text-2xl">How it works:</h2>
          <ol class="list-decimal list-inside mb-4">
            <li>
              Search for your city by entering the name into the
              search bar.
            </li>
            <li>
              Select a city within the results, this will take
              you to the current weather for your selection.
            </li>
            <li>
              Track the city by clicking on the "+" icon in the
              top right. This will save the city to view at a
              later time on the home page.
            </li>
          </ol>

          <h2 class="text-2xl">Removing a city</h2>
          <p>
            If you no longer wish to track a city, simply select
            the city within the home page. At the bottom of the
            page, there will be am option to delete the city.
          </p>
        </div>
      </BaseModal>
    </nav>
  </header>
</template>

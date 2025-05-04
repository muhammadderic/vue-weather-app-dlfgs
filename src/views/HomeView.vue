<script setup lang="ts">
  import axios from "axios";
  import { ref } from "vue";
  import { useRouter } from "vue-router";

  import CityCardSkeleton from "../components/CityCardSkeleton.vue";
  import CityList from "@/components/CityList.vue";

  interface MapboxSearchResult {
    id: string;
    place_name: string;
    geometry: {
      coordinates: [number, number]; // [lng, lat]
    };
    properties?: {
      category?: string;
    };
  }

  const router = useRouter();
  const previewCity = (searchResult: MapboxSearchResult) => {
    const [city, state] = searchResult.place_name.split(",");
    if (!state) return;

    router.push({
      name: "cityView",
      params: {
        state: state.replace(/\s+/g, ""),
        city: city,
      },
      query: {
        lat: searchResult.geometry.coordinates[1],
        lng: searchResult.geometry.coordinates[0],
        preview: "true",
      },
    });
  };

  const mapboxAPIKey = import.meta.env.VITE_MAPBOX_API_KEY
  const searchQuery = ref("");
  const queryTimeout = ref<number | null>(null);
  const mapboxSearchResults = ref<MapboxSearchResult[] | null>(null);
  const searchError = ref<boolean | null>(null);

  const getSearchResults = () => {
  // guard before clearing
  if (queryTimeout.value !== null) {
    clearTimeout(queryTimeout.value);
  }

  queryTimeout.value = setTimeout(async () => {
    if (searchQuery.value !== "") {
      try {
        const result = await axios.get(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${searchQuery.value}.json?access_token=${mapboxAPIKey}&types=place`
        );
        mapboxSearchResults.value = result.data.features;
        console.log(mapboxSearchResults.value)
      } catch {
        searchError.value = true;
      }

      return;
    }
    mapboxSearchResults.value = null;
  }, 300);
};
</script>

<template>
  <main class="container mx-auto px-4 py-6 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
    <div class="pt-4 mb-8 relative">
      <input
        type="text"
        v-model="searchQuery"
        @input="getSearchResults"
        placeholder="Search for a city or state"
        class="py-3 px-4 w-full bg-white border border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all duration-200 text-gray-800 placeholder-gray-500"
      />

      <ul
        class="absolute bg-white border border-gray-200 rounded-lg shadow-lg w-full mt-1 py-2 z-50 max-h-80 overflow-y-auto"
        v-if="mapboxSearchResults"
      >
        <p class="py-3 px-4 text-red-600 bg-red-50 border-b border-red-100" v-if="searchError">
          <span class="font-medium">Sorry, something went wrong.</span> Please try again.
        </p>
        <p
          class="py-3 px-4 text-gray-600 bg-yellow-50 border-b border-yellow-100"
          v-if="!searchError && mapboxSearchResults.length === 0"
        >
          No results match your query. Try a different term.
        </p>
        
        <template v-else>
          <li
            v-for="searchResult in mapboxSearchResults"
            :key="searchResult.id"
            class="py-3 px-4 hover:bg-blue-50 cursor-pointer transition-colors duration-150 border-b border-gray-100 last:border-b-0 text-gray-800"
            @click="previewCity(searchResult)"
          >
            <div class="font-medium">
              {{ searchResult.place_name }}
            </div>
            <div class="text-sm text-gray-500 mt-1">
              {{ searchResult.properties?.category || 'Location' }}
            </div>
          </li>
        </template>
      </ul>
    </div>

    <div class="flex flex-col gap-6">
      <Suspense>
        <CityList/>

        <template #fallback>
          <CityCardSkeleton />
        </template>
      </Suspense>
    </div>
  </main>
</template>

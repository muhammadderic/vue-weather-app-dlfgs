<script setup>
  import CityViewSkeleton from "@/components/CityViewSkeleton.vue";
  import AsyncCityView from "../components/AsyncCityView.vue";
</script>

<template>
  <div>
    <Suspense>
      <template #default>
        <AsyncCityView />
      </template>

      <template #fallback>
        <CityViewSkeleton />
      </template>
    </Suspense>
  </div>
</template>
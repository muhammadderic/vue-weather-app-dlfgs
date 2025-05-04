<script setup lang="ts">
  import { RouterLink } from "vue-router";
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
    </nav>
  </header>
</template>

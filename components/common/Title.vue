<template>
  <NuxtLink :to="homeUrl" class="flex items-center gap-2 group transition-transform duration-300 hover:scale-105">
    <img src="/assets/img/favicon.png" alt="CODEVS Logo" class="h-10 w-auto" />
    <span class="text-2xl font-bold tracking-wider text-white group-hover:text-red-500 transition-colors">CODEVS</span>
  </NuxtLink>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const homeUrl = computed(() => {
  if (route?.path?.startsWith('/fr')) return '/fr';
  if (route?.path?.startsWith('/en')) return '/en';
  return '/';
});
</script>

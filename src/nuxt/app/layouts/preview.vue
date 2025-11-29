<script setup>
 const props = defineProps({
  globalData: {
   type: Object,
   required: true,
  },
 });
</script>

<template>
 <div>
  <NuxtRouteAnnouncer />
  <Header :globalData="globalData" />
  <slot />
  <Footer :globalData="globalData" />
 </div>
</template>

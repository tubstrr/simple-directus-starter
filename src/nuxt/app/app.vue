<script setup>
 import { getGlobalData } from '@/composables/data/getGlobal';

 const toaster = { position: 'bottom-right' };

 const globalData = await useState('globalData', () => false);

 if (!globalData.value) {
  globalData.value = await getGlobalData();
 }
</script>

<template>
 <UApp :toaster="toaster">
  <NuxtLayout :globalData="globalData">
   <NuxtPage :globalData="globalData" />
  </NuxtLayout>
 </UApp>
</template>

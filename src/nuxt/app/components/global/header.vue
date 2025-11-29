<script setup>
  import {formatNavigationData} from "@/composables/formatting/globalData";

 const props = defineProps({
  globalData: {
    type: Object,
    required: true,
  },
 });

 const navItems = formatNavigationData(props.globalData.main_nav);
</script>

<template>
  <UHeader :title="globalData?.site_name" to="/">
    <template #title>
      <Logo :logo="globalData?.logo" />
    </template>
  
    <template #right>
      <UNavigationMenu :items="navItems" class="ml-auto hidden lg:flex" />
    </template>
  
  
    <template #body>
      <UNavigationMenu :items="navItems" orientation="vertical" class="-mx-2.5" />
    </template>
    
  </UHeader>
</template>

<script setup>
 import { formatNavigationData } from '@/composables/formatting/globalData';

 const props = defineProps({
  globalData: {
   type: Object,
   required: true,
  },
 });

 const navItems = formatNavigationData(props.globalData.footer_nav);
</script>

<template>
 <UFooter :title="globalData?.site_name" to="/">
  <div class="w-full flex flex-wrap">
   <div class="w-full flex">
    <UNavigationMenu :items="navItems" class="mx-auto hidden lg:flex" />
    <UNavigationMenu :items="navItems" orientation="vertical" class="mr-auto lg:hidden w-full" />
   </div>

   <p class="font-bold sm:text-center w-full mt-4" v-if="globalData.footer_tag_line">
    {{ globalData.footer_tag_line }}
   </p>
  </div>
 </UFooter>
</template>

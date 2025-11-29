<script setup>
 definePageMeta({
  layout: 'preview',
 });

 const props = defineProps({
  globalData: {
   type: Object,
   required: true,
  },
 });
</script>

<template>
 <main class="pt-8">
  <UContainer>
   <SingleGlobalDataModule title="Global Data" :keys="['site_name']" :globalData="props.globalData" />
   <SingleGlobalDataModule
    title="Contact Information"
    :keys="['phone', 'email']"
    :globalData="props.globalData"
    version="has-br"
   />
   <SingleGlobalDataModule
    title="Miscellaneous"
    :keys="['footer_tag_line', 'seo']"
    :globalData="props.globalData"
    version="has-br"
   />
   <SingleGlobalDataModule title="Social Media" :keys="['social']" :globalData="props.globalData" version="has-br" />
  </UContainer>
 </main>
</template>

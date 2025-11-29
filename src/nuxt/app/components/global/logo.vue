<script setup>
 const props = defineProps({
  logo: {
   type: String,
   required: true,
  },
 });

 const config = useRuntimeConfig();

 const logo_url = `${config.public.directus_url}/assets/${props.logo}`;
</script>

<template>
 <NuxtImg :src="logo_url" width="50" height="50" />
</template>

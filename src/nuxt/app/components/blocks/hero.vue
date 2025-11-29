<script setup>
 const props = defineProps({
  headline: {
   type: String,
   required: true,
  },
  video_url: {
   type: String,
   required: true,
  },
  preload_image: {
   type: String,
   required: true,
  },
 });
</script>

<template>
 <ProseH1>Hero Block!</ProseH1>
</template>

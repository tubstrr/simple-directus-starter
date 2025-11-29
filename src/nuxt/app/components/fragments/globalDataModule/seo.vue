<script setup>
 const props = defineProps({
  seo: {
   type: Object,
   required: true,
  },
 });
</script>

<template>
 <ProseUl>
  <ProseLi>
   <ProseEm>Title: </ProseEm>
   <span>{{ props.seo.title }}</span>
  </ProseLi>
  <ProseLi>
   <ProseEm>Meta Description: </ProseEm>
   <span>{{ props.seo.meta_description }}</span>
  </ProseLi>
 </ProseUl>
</template>

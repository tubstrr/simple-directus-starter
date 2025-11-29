<script setup>
 const props = defineProps({
  globalData: {
   type: Object,
   required: true,
  },
 });

 const socialMediaAccounts = [];

 const socialMediaAccountKeys = ['x', 'facebook', 'tiktok', 'instagram', 'linkedin'];
 for (const key in props.globalData) {
  if (socialMediaAccountKeys.includes(key) && props.globalData[key]) {
   socialMediaAccounts.push({
    name: key,
    url: props.globalData[key],
   });
  }
 }
</script>

<template>
 <ProseUl class="mt-2">
  <ProseLi v-for="account in socialMediaAccounts" class="mt-0" :key="account.name">
   <ProseP class="my-0">
    <ProseStrong><Icon :name="`formkit:${account.name}`" style="color: black" /> {{ account.name }}: </ProseStrong>
    <ProseEm>{{ account.url }}</ProseEm>
   </ProseP>
  </ProseLi>
 </ProseUl>
</template>

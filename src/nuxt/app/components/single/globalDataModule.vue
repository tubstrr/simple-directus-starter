<script setup>
 import { stringToPhone, snakeToTitleCase } from '@/composables/formatting/strings';
 import { Fragment } from 'vue';

 const props = defineProps({
  title: {
   type: String,
   required: true,
  },
  globalData: {
   type: Object,
   required: true,
  },
  keys: {
   type: Array,
   required: true,
  },
  version: {
   type: String,
   default: 'default',
   validator: (value) => ['default', 'has-br'].includes(value),
  },
 });
</script>

<template>
 <div>
  <br v-if="version != 'default'" />
  <ProseH1>{{ title }}</ProseH1>

  <div v-for="key in keys" :key="key">
   <!-- Handle unique key cases -->
   <template v-if="key == 'seo'">
    <ProseP>
     <ProseStrong>{{ snakeToTitleCase(key) }}: </ProseStrong>
    </ProseP>
    <FragmentsGlobalDataModuleSeo :seo="props.globalData[key]" />
   </template>

   <template v-else-if="key == 'phone'">
    <ProseP>
     <ProseStrong>{{ snakeToTitleCase(key) }}: </ProseStrong>
     <span>{{ stringToPhone(props.globalData[key]) }}</span>
    </ProseP>
   </template>

   <template v-else-if="key == 'social'">
    <FragmentsGlobalDataModuleSocialMediaAccounts :globalData="props.globalData" />
   </template>

   <template v-else>
    <ProseP>
     <ProseStrong>{{ snakeToTitleCase(key) }}: </ProseStrong>
     <span>{{ props.globalData[key] }}</span>
    </ProseP>
   </template>
  </div>
 </div>
</template>

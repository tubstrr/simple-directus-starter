import { useRoute } from 'vue-router';

export const getGlobalData = async () => {
 const { $directus, $readItems, $readContentVersions, $preview } = useNuxtApp();

 const route = useRoute();

 if ($preview && route.query.version != 'main') {
  console.log('Preview Global Data');
  const { data: globalVersions } = await useAsyncData('global', async () => {
   const main = await $directus.request($readItems('global'));

   const version = await $directus.request(
    $readContentVersions({
     filter: {
      collection: { _eq: 'global' },
      key: { _eq: route.query.version },
     },
     limit: 1,
    })
   );
   if (!version[0]) {
    throw createError({
     statusCode: 404,
     statusMessage: 'Version Not Found',
    });
   }

   console.log('🍤 ~ getGlobalData ~ version:', version);
   console.log('🍤 ~ getGlobalData ~ main:', main);
   return { ...main, ...version[0].delta };
  });

  return globalVersions.value;
 }

 const { data: global } = await useAsyncData('global', () => {
  return $directus.request($readItems('global'));
 });

 return global.value;
};

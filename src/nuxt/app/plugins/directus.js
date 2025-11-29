import { createDirectus, rest, readItem, readItems, readContentVersions, readContentVersion } from '@directus/sdk';

export default defineNuxtPlugin(() => {
 const config = useRuntimeConfig();

 const url = 'server_directus_url' in config ? config.server_directus_url : config.public.directus_url;
 const directus = createDirectus(url).with(rest());

 return {
  provide: { directus, readItem, readItems, readContentVersions, readContentVersion },
 };
});

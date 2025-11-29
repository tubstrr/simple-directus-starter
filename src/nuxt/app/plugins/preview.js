export default defineNuxtPlugin((nuxtApp) => {
 const route = useRoute();
 const preview = route.fullPath.startsWith('/preview/');

 return { provide: { preview } };
});

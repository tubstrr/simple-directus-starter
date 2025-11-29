export const formatNavigationData = (navigationData) => {
 // Validate input exists and is an array
 if (!navigationData) {
  console.error('formatNavigationData: navigationData is null or undefined');
  return [];
 }

 if (!Array.isArray(navigationData)) {
  console.error('formatNavigationData: navigationData is not an array', navigationData);
  return [];
 }

 return navigationData
  .map((item, index) => {
   // Validate item exists
   if (!item || typeof item !== 'object') {
    console.warn(`formatNavigationData: Invalid item at index ${index}`, item);
    return null;
   }

   // Validate required fields
   if (!item.label || typeof item.label !== 'string') {
    console.warn(`formatNavigationData: Missing or invalid label at index ${index}`, item);
    return null;
   }

   if (!item.to || typeof item.to !== 'string') {
    console.warn(`formatNavigationData: Missing or invalid 'to' at index ${index}`, item);
    return null;
   }

   // Safely determine target with fallback
   const target = item.open_new_tab === true ? '_blank' : '_self';

   const buttonClasses =
    'w-fit rounded-md font-medium inline-flex items-center disabled:cursor-not-allowed aria-disabled:cursor-not-allowed disabled:opacity-75 aria-disabled:opacity-75 transition-colors px-2.5 py-1.5 text-sm gap-1.5 text-inverted hover:text-inverted bg-primary hover:bg-primary/75 active:bg-primary/75 disabled:bg-primary aria-disabled:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

   let classes = 'w-fit';

   // Safely handle style with default fallback
   const style = typeof item.style === 'string' ? item.style : 'default';

   switch (style) {
    case 'button':
     classes = buttonClasses;
     break;
    case 'default':
     classes = 'w-fit';
     break;
    default:
     console.warn(`formatNavigationData: Unknown style "${style}" at index ${index}, using default`);
     classes = 'w-fit';
   }

   return {
    label: item.label,
    to: item.to,
    class: classes,
    target,
   };
  })
  .filter(Boolean); // Remove any null entries from invalid items
};

export const stringToPhone = (string, plusOne = false) => {
 // Check to make sure string is a 10 digit code;
 const tenDigit = /\d{10}/;
 const isValid = tenDigit.test(string);

 if (!isValid) {
  console.warn('Invalid phone number');
  return string;
 }

 const firstThree = string.slice(0, 3);
 const middleThree = string.slice(3, 6);
 const lastFour = string.slice(6, 10);

 if (plusOne) return `+1 (${firstThree}) ${middleThree}-${lastFour}`;

 return `(${firstThree}) ${middleThree}-${lastFour}`;
};

export const snakeToTitleCase = (str) => {
 // Validate input
 if (!str || typeof str !== 'string') {
  console.warn('snakeToTitleCase: Invalid input', str);
  return '';
 }

 // Handle empty string
 if (str.trim() === '') {
  return '';
 }

 return str
  .split('_') // Split on underscores
  .map((word) => {
   // Handle empty segments (e.g., from consecutive underscores)
   if (!word) return '';

   // Capitalize first letter, lowercase the rest
   return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  })
  .filter(Boolean) // Remove empty strings
  .join(' '); // Join with spaces
};

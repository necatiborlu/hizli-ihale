export const formatPhoneNumber = (value: string): string => {
  // Remove all non-numeric characters
  const cleaned = value.replace(/\D/g, '');
  
  // If empty, or if only the '90' or '9' prefix remains (meaning user deleted the actual number), return empty string
  if (!cleaned || cleaned === '90' || cleaned === '9') return '';

  // Extract the main 10 digits
  let digits = cleaned;
  
  // If the user typed or pasted 90 or 0, strip it to get the raw 5XX...
  if (digits.startsWith('90')) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  // Limit to 10 digits max
  digits = digits.slice(0, 10);
  
  // Format as +90 (5XX) XXX XX XX
  let result = '+90 ';
  
  if (digits.length > 0) {
    result += '(' + digits.slice(0, 3);
  }
  if (digits.length >= 4) {
    result += ') ' + digits.slice(3, 6);
  }
  if (digits.length >= 7) {
    result += ' ' + digits.slice(6, 8);
  }
  if (digits.length >= 9) {
    result += ' ' + digits.slice(8, 10);
  }
  
  return result;
};

/**
 * Format minutes into a human-readable string.
 */
export const formatTime = (minutes) => {
  if (!minutes || minutes <= 0) return 'N/A';
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
};

/**
 * Format a date string into a readable date.
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'Unknown';
  return new Date(dateString).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Difficulty badge colour classes.
 */
export const difficultyColor = (difficulty) => {
  switch (difficulty) {
    case 'Easy':   return 'bg-green-100 text-green-700';
    case 'Medium': return 'bg-yellow-100 text-yellow-700';
    case 'Hard':   return 'bg-red-100 text-red-700';
    default:       return 'bg-gray-100 text-gray-700';
  }
};

/**
 * Truncate text to a given length.
 */
export const truncate = (text, length = 100) => {
  if (!text) return '';
  return text.length > length ? `${text.substring(0, length)}...` : text;
};

/**
 * Format quantity: show as integer when possible.
 */
export const formatQuantity = (qty) => {
  if (qty === null || qty === undefined || qty === '') return '';
  const n = Number(qty);
  return Number.isInteger(n) ? String(n) : n.toString();
};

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
    case 'Easy':   return 'bg-leaf-50 text-leaf border border-leaf';
    case 'Medium': return 'bg-orange text-brown';
    case 'Hard':   return 'bg-chili-50 text-chili-400 border border-chili-400';
    default:       return 'bg-cream-200 text-brown-700';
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

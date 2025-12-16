/**
 * Utility Functions
 * Centralized helper functions for the Blog Admin Dashboard
 */

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @returns {string} Formatted date string
 */
export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

/**
 * Generate unique ID
 * @returns {string} Unique identifier
 */
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Validate image file
 * @param {File} file - Image file to validate
 * @returns {Object} Validation result with isValid and error message
 */
export const validateImage = (file) => {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
  const maxSize = 1 * 1024 * 1024; // 1MB in bytes

  if (!file) {
    return { isValid: false, error: 'No file selected' };
  }

  if (!validTypes.includes(file.type)) {
    return { isValid: false, error: 'Only JPG and PNG images are allowed' };
  }

  if (file.size > maxSize) {
    return { isValid: false, error: 'Image size must be less than 1MB' };
  }

  return { isValid: true, error: null };
};

/**
 * Convert image file to base64 string
 * @param {File} file - Image file
 * @returns {Promise<string>} Base64 encoded image
 */
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

/**
 * Debounce function for search input
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Get blog categories
 * @returns {Array<string>} List of categories
 */
export const getCategories = () => {
  return ['Technology', 'Lifestyle', 'Travel', 'Food', 'Business', 'Health', 'Education', 'Entertainment'];
};

/**
 * Get blog statuses
 * @returns {Array<string>} List of statuses
 */
export const getStatuses = () => {
  return ['Draft', 'Published'];
};

/**
 * Calculate days since date
 * @param {string|Date} date - Date to calculate from
 * @returns {number} Number of days
 */
export const daysSince = (date) => {
  const now = new Date();
  const past = new Date(date);
  const diffTime = Math.abs(now - past);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

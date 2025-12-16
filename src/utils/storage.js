/**
 * LocalStorage Service
 * Handles all localStorage operations with error handling
 */

const STORAGE_KEYS = {
  BLOGS: 'blog_admin_blogs',
  PAGINATION: 'blog_admin_pagination',
  FILTERS: 'blog_admin_filters'
};

class LocalStorageService {
  /**
   * Get item from localStorage
   * @param {string} key - Storage key
   * @param {*} defaultValue - Default value if key doesn't exist
   * @returns {*} Parsed value or default
   */
  getItem(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error reading from localStorage: ${key}`, error);
      return defaultValue;
    }
  }

  /**
   * Set item in localStorage
   * @param {string} key - Storage key
   * @param {*} value - Value to store
   * @returns {boolean} Success status
   */
  setItem(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error writing to localStorage: ${key}`, error);
      return false;
    }
  }

  /**
   * Remove item from localStorage
   * @param {string} key - Storage key
   */
  removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing from localStorage: ${key}`, error);
    }
  }

  /**
   * Clear all storage
   */
  clear() {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage', error);
    }
  }

  // Blog-specific methods
  getBlogs() {
    return this.getItem(STORAGE_KEYS.BLOGS, []);
  }

  setBlogs(blogs) {
    return this.setItem(STORAGE_KEYS.BLOGS, blogs);
  }

  getPagination() {
    return this.getItem(STORAGE_KEYS.PAGINATION, { currentPage: 1, itemsPerPage: 10 });
  }

  setPagination(pagination) {
    return this.setItem(STORAGE_KEYS.PAGINATION, pagination);
  }

  getFilters() {
    return this.getItem(STORAGE_KEYS.FILTERS, {
      search: '',
      category: '',
      status: ''
    });
  }

  setFilters(filters) {
    return this.setItem(STORAGE_KEYS.FILTERS, filters);
  }
}

export default new LocalStorageService();
export { STORAGE_KEYS };

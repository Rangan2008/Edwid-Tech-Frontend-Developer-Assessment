import { useState, useEffect } from 'react';
import storage from '../utils/storage';

/**
 * Custom hook for managing filters with localStorage persistence
 * 
 * @returns {Object} Filter state and handlers
 */
export const useFilters = () => {
  const savedFilters = storage.getFilters();
  
  const [filters, setFilters] = useState(savedFilters);

  // Persist filters to localStorage
  useEffect(() => {
    storage.setFilters(filters);
  }, [filters]);

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    const defaultFilters = { search: '', category: '', status: '' };
    setFilters(defaultFilters);
    storage.setFilters(defaultFilters);
  };

  const applyFilters = (data) => {
    return data.filter(item => {
      // Search by title or author
      const searchMatch = !filters.search || 
        item.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        item.author.toLowerCase().includes(filters.search.toLowerCase());

      // Filter by category
      const categoryMatch = !filters.category || item.category === filters.category;

      // Filter by status
      const statusMatch = !filters.status || item.status === filters.status;

      return searchMatch && categoryMatch && statusMatch;
    });
  };

  return {
    filters,
    updateFilter,
    resetFilters,
    applyFilters
  };
};

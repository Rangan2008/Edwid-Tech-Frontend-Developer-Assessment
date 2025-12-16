import { useState, useEffect } from 'react';
import storage from '../utils/storage';

/**
 * Custom hook for managing pagination with localStorage persistence
 * Quick Logic Task: Persistent pagination
 * 
 * @param {number} totalItems - Total number of items
 * @returns {Object} Pagination state and handlers
 */
export const usePagination = (totalItems) => {
  const savedPagination = storage.getPagination();
  
  const [currentPage, setCurrentPage] = useState(savedPagination.currentPage);
  const [itemsPerPage, setItemsPerPage] = useState(savedPagination.itemsPerPage);

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Persist pagination to localStorage
  useEffect(() => {
    storage.setPagination({ currentPage, itemsPerPage });
  }, [currentPage, itemsPerPage]);

  // Reset to page 1 if current page exceeds total pages
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const changeItemsPerPage = (items) => {
    setItemsPerPage(items);
    setCurrentPage(1); // Reset to first page when changing items per page
  };

  const getPaginatedData = (data) => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  };

  return {
    currentPage,
    itemsPerPage,
    totalPages,
    goToPage,
    changeItemsPerPage,
    getPaginatedData
  };
};

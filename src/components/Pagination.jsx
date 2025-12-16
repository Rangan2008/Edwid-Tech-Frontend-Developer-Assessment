import React from 'react';

/**
 * Reusable Pagination Component
 * @param {Object} props
 * @param {number} props.currentPage - Current active page
 * @param {number} props.totalPages - Total number of pages
 * @param {Function} props.onPageChange - Page change handler
 * @param {number} props.itemsPerPage - Items per page
 * @param {Function} props.onItemsPerPageChange - Items per page change handler
 */
const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  itemsPerPage,
  onItemsPerPageChange
}) => {
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 glass-card p-4 rounded-2xl shadow-lg">
      {/* Items per page selector */}
      <div className="flex items-center gap-3">
        <label htmlFor="itemsPerPage" className="text-sm font-semibold text-gray-700">
          Items per page:
        </label>
        <select
          id="itemsPerPage"
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          className="px-4 py-2 border-2 border-purple-200 rounded-xl bg-white/80 focus:outline-none focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all duration-300 font-medium cursor-pointer hover:border-purple-300"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
        </select>
      </div>

      {/* Page numbers */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-white border-2 border-purple-200 rounded-xl hover:bg-purple-50 hover:border-purple-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 font-semibold text-gray-700 hover:scale-105 disabled:hover:scale-100 shadow-sm"
          aria-label="Previous page"
        >
          ← Previous
        </button>

        {getPageNumbers().map((page, index) => (
          <button
            key={index}
            onClick={() => typeof page === 'number' && onPageChange(page)}
            disabled={page === '...'}
            className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
              page === currentPage
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/50 scale-110'
                : page === '...'
                ? 'cursor-default text-gray-400'
                : 'bg-white border-2 border-purple-200 hover:bg-purple-50 hover:border-purple-400 hover:scale-105 text-gray-700 shadow-sm'
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-white border-2 border-purple-200 rounded-xl hover:bg-purple-50 hover:border-purple-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 font-semibold text-gray-700 hover:scale-105 disabled:hover:scale-100 shadow-sm"
          aria-label="Next page"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default Pagination;

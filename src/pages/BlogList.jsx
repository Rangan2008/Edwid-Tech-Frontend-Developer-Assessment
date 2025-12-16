import React, { useState } from 'react';
import { useBlog } from '../context/BlogContext';
import { useNavigate, Link } from 'react-router-dom';
import { usePagination } from '../hooks/usePagination';
import { useFilters } from '../hooks/useFilters';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import Card from '../components/Card';
import Pagination from '../components/Pagination';
import Badge from '../components/Badge';
import Modal from '../components/Modal';
import { formatDate, getCategories, getStatuses } from '../utils/helpers';

/**
 * Blog List Page
 * Features: Search, Filter, Pagination, CRUD operations
 */
const BlogList = () => {
  const { getActiveBlogs, deleteBlog } = useBlog();
  const navigate = useNavigate();
  const { filters, updateFilter, resetFilters, applyFilters } = useFilters();
  
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, blog: null });

  // Get and filter blogs
  const activeBlogs = getActiveBlogs();
  const filteredBlogs = applyFilters(activeBlogs);

  // Pagination
  const {
    currentPage,
    itemsPerPage,
    totalPages,
    goToPage,
    changeItemsPerPage,
    getPaginatedData
  } = usePagination(filteredBlogs.length);

  const paginatedBlogs = getPaginatedData(filteredBlogs);

  // Handle delete
  const handleDelete = () => {
    if (deleteModal.blog) {
      deleteBlog(deleteModal.blog.id);
      setDeleteModal({ isOpen: false, blog: null });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">All Blogs</h1>
          <p className="text-gray-600 mt-1">
            Showing {paginatedBlogs.length} of {filteredBlogs.length} blogs
          </p>
        </div>
        <Link to="/create">
          <Button variant="primary">➕ Create New Blog</Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Input
            placeholder="Search by title or author..."
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
          />
          <Select
            placeholder="All Categories"
            options={getCategories()}
            value={filters.category}
            onChange={(e) => updateFilter('category', e.target.value)}
          />
          <Select
            placeholder="All Statuses"
            options={getStatuses()}
            value={filters.status}
            onChange={(e) => updateFilter('status', e.target.value)}
          />
          <Button
            variant="secondary"
            onClick={resetFilters}
            className="w-full"
          >
            Reset Filters
          </Button>
        </div>
      </Card>

      {/* Blog Grid */}
      {filteredBlogs.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">
              {activeBlogs.length === 0 ? 'No blogs yet' : 'No blogs match your filters'}
            </p>
            {activeBlogs.length === 0 ? (
              <Link to="/create">
                <Button variant="primary">Create your first blog</Button>
              </Link>
            ) : (
              <Button variant="secondary" onClick={resetFilters}>
                Clear filters
              </Button>
            )}
          </div>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedBlogs.map((blog) => (
              <Card key={blog.id} hover className="flex flex-col">
                {/* Image */}
                {blog.image && (
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-48 object-cover rounded-t-lg -mt-6 -mx-6 mb-4"
                  />
                )}

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
                      {blog.title}
                    </h3>
                    <Badge variant={blog.status === 'Published' ? 'success' : 'warning'}>
                      {blog.status}
                    </Badge>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {blog.description}
                  </p>

                  <div className="space-y-2 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <span>📁</span>
                      <span>{blog.category}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>✍️</span>
                      <span>{blog.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>📅</span>
                      <span>{formatDate(blog.publishDate)}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4 pt-4 border-t">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => navigate(`/blogs/${blog.id}`)}
                    className="flex-1"
                  >
                    View
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => navigate(`/edit/${blog.id}`)}
                    className="flex-1"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => setDeleteModal({ isOpen: true, blog })}
                  >
                    🗑️
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={goToPage}
              itemsPerPage={itemsPerPage}
              onItemsPerPageChange={changeItemsPerPage}
            />
          )}
        </>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, blog: null })}
        title="Delete Blog"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Are you sure you want to delete "<strong>{deleteModal.blog?.title}</strong>"?
          </p>
          <p className="text-sm text-gray-600">
            This blog will be moved to deleted items and will be permanently removed after 30 days.
          </p>
          <div className="flex gap-3 justify-end">
            <Button
              variant="secondary"
              onClick={() => setDeleteModal({ isOpen: false, blog: null })}
            >
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default BlogList;

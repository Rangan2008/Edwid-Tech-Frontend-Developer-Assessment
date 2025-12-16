import React, { useState } from 'react';
import { useBlog } from '../context/BlogContext';
import Button from '../components/Button';
import Card from '../components/Card';
import Modal from '../components/Modal';
import Badge from '../components/Badge';
import { formatDate, daysSince } from '../utils/helpers';

/**
 * Deleted Blogs Page
 * BRAIN TASK: Shows soft-deleted blogs with restore and permanent delete options
 * Displays days until auto-purge (30 days after deletion)
 */
const DeletedBlogs = () => {
  const { getDeletedBlogs, restoreBlog, permanentlyDeleteBlog } = useBlog();
  const deletedBlogs = getDeletedBlogs();

  const [modal, setModal] = useState({ isOpen: false, type: '', blog: null });

  const handleRestore = () => {
    if (modal.blog) {
      restoreBlog(modal.blog.id);
      setModal({ isOpen: false, type: '', blog: null });
    }
  };

  const handlePermanentDelete = () => {
    if (modal.blog) {
      permanentlyDeleteBlog(modal.blog.id);
      setModal({ isOpen: false, type: '', blog: null });
    }
  };

  const getDaysUntilPurge = (deletedAt) => {
    const days = daysSince(deletedAt);
    return Math.max(0, 30 - days);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Deleted Blogs</h1>
        <p className="text-gray-600 mt-1">
          Soft-deleted blogs are automatically purged after 30 days
        </p>
      </div>

      {/* Info Card */}
      <Card className="bg-blue-50 border border-blue-200">
        <div className="flex items-start gap-3">
          <span className="text-2xl">ℹ️</span>
          <div>
            <h3 className="font-semibold text-blue-900 mb-1">
              Brain Task: Soft Delete + Auto Purge
            </h3>
            <p className="text-sm text-blue-800">
              Deleted blogs are kept for 30 days before being permanently removed. 
              You can restore them at any time within this period.
            </p>
          </div>
        </div>
      </Card>

      {/* Deleted Blogs List */}
      {deletedBlogs.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <span className="text-6xl mb-4 block">🗑️</span>
            <p className="text-gray-500 text-lg">No deleted blogs</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {deletedBlogs.map((blog) => {
            const daysUntilPurge = getDaysUntilPurge(blog.deletedAt);
            return (
              <Card key={blog.id}>
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Image */}
                  {blog.image && (
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full lg:w-48 h-32 object-cover rounded-lg"
                    />
                  )}

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-800">
                        {blog.title}
                      </h3>
                      <Badge variant="danger">Deleted</Badge>
                    </div>

                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {blog.description}
                    </p>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                      <span>📁 {blog.category}</span>
                      <span>✍️ {blog.author}</span>
                      <span>📅 {formatDate(blog.publishDate)}</span>
                      <span>🗑️ Deleted: {formatDate(blog.deletedAt)}</span>
                    </div>

                    {/* Auto-purge warning */}
                    <div className={`text-sm font-medium ${
                      daysUntilPurge <= 7 ? 'text-red-600' : 'text-yellow-600'
                    }`}>
                      ⏰ Will be permanently deleted in {daysUntilPurge} day{daysUntilPurge !== 1 ? 's' : ''}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex lg:flex-col gap-2">
                    <Button
                      variant="success"
                      size="sm"
                      onClick={() => setModal({ isOpen: true, type: 'restore', blog })}
                      className="flex-1 lg:flex-initial"
                    >
                      ↩️ Restore
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => setModal({ isOpen: true, type: 'delete', blog })}
                      className="flex-1 lg:flex-initial"
                    >
                      🗑️ Delete Forever
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Restore Confirmation Modal */}
      <Modal
        isOpen={modal.isOpen && modal.type === 'restore'}
        onClose={() => setModal({ isOpen: false, type: '', blog: null })}
        title="Restore Blog"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Are you sure you want to restore "<strong>{modal.blog?.title}</strong>"?
          </p>
          <p className="text-sm text-gray-600">
            This blog will be moved back to your active blogs list.
          </p>
          <div className="flex gap-3 justify-end">
            <Button
              variant="secondary"
              onClick={() => setModal({ isOpen: false, type: '', blog: null })}
            >
              Cancel
            </Button>
            <Button variant="success" onClick={handleRestore}>
              Restore
            </Button>
          </div>
        </div>
      </Modal>

      {/* Permanent Delete Confirmation Modal */}
      <Modal
        isOpen={modal.isOpen && modal.type === 'delete'}
        onClose={() => setModal({ isOpen: false, type: '', blog: null })}
        title="Permanent Delete"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Are you sure you want to <strong className="text-red-600">permanently delete</strong> "
            <strong>{modal.blog?.title}</strong>"?
          </p>
          <p className="text-sm text-red-600 font-medium">
            ⚠️ This action cannot be undone!
          </p>
          <div className="flex gap-3 justify-end">
            <Button
              variant="secondary"
              onClick={() => setModal({ isOpen: false, type: '', blog: null })}
            >
              Cancel
            </Button>
            <Button variant="danger" onClick={handlePermanentDelete}>
              Delete Forever
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default DeletedBlogs;

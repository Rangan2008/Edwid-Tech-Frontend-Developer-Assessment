import React from 'react';
import { useBlog } from '../context/BlogContext';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { formatDate } from '../utils/helpers';

/**
 * Blog Detail Page
 * View single blog with full details
 */
const BlogDetail = () => {
  const { id } = useParams();
  const { getBlogById } = useBlog();
  const navigate = useNavigate();

  const blog = getBlogById(id);

  if (!blog) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">Blog not found</p>
            <Button variant="primary" onClick={() => navigate('/blogs')}>
              Back to Blogs
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="secondary" onClick={() => navigate('/blogs')}>
          ← Back to Blogs
        </Button>
        <div className="flex gap-2">
          <Button
            variant="primary"
            onClick={() => navigate(`/edit/${blog.id}`)}
          >
            ✏️ Edit
          </Button>
        </div>
      </div>

      {/* Blog Content */}
      <Card>
        {/* Image */}
        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-96 object-cover rounded-lg mb-6"
          />
        )}

        {/* Title and Status */}
        <div className="flex items-start justify-between mb-4">
          <h1 className="text-4xl font-bold text-gray-800">{blog.title}</h1>
          <Badge variant={blog.status === 'Published' ? 'success' : 'warning'}>
            {blog.status}
          </Badge>
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap gap-6 mb-6 pb-6 border-b text-gray-600">
          <div className="flex items-center gap-2">
            <span className="text-lg">📁</span>
            <div>
              <p className="text-xs text-gray-500">Category</p>
              <p className="font-medium">{blog.category}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">✍️</span>
            <div>
              <p className="text-xs text-gray-500">Author</p>
              <p className="font-medium">{blog.author}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">📅</span>
            <div>
              <p className="text-xs text-gray-500">Publish Date</p>
              <p className="font-medium">{formatDate(blog.publishDate)}</p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Description</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {blog.description}
          </p>
        </div>

        {/* Timestamps */}
        <div className="mt-8 pt-6 border-t text-sm text-gray-500">
          <div className="flex justify-between">
            <span>Created: {formatDate(blog.createdAt)}</span>
            <span>Last Updated: {formatDate(blog.updatedAt)}</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default BlogDetail;

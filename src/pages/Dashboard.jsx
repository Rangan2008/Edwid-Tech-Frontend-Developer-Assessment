import React from 'react';
import { useBlog } from '../context/BlogContext';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { formatDate } from '../utils/helpers';

/**
 * Dashboard Page
 * Shows overview stats and recent blogs
 */
const Dashboard = () => {
  const { getActiveBlogs, getDeletedBlogs } = useBlog();
  const activeBlogs = getActiveBlogs();
  const deletedBlogs = getDeletedBlogs();

  const publishedBlogs = activeBlogs.filter(b => b.status === 'Published');
  const draftBlogs = activeBlogs.filter(b => b.status === 'Draft');

  // Get recent blogs (last 5)
  const recentBlogs = [...activeBlogs]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const stats = [
    {
      title: 'Total Blogs',
      value: activeBlogs.length,
      icon: '📝',
      color: 'bg-blue-500',
      link: '/blogs'
    },
    {
      title: 'Published',
      value: publishedBlogs.length,
      icon: '✅',
      color: 'bg-green-500',
      link: '/blogs'
    },
    {
      title: 'Drafts',
      value: draftBlogs.length,
      icon: '📄',
      color: 'bg-yellow-500',
      link: '/blogs'
    },
    {
      title: 'Deleted',
      value: deletedBlogs.length,
      icon: '🗑️',
      color: 'bg-red-500',
      link: '/deleted'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's your blog overview</p>
        </div>
        <Link to="/create">
          <Button variant="primary">
            ➕ Create New Blog
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Link key={index} to={stat.link}>
            <Card hover className="cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center text-2xl`}>
                  {stat.icon}
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent Blogs */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Recent Blogs</h2>
          <Link to="/blogs">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </div>

        {recentBlogs.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="text-lg mb-2">No blogs yet</p>
            <Link to="/create">
              <Button variant="primary" size="sm">Create your first blog</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentBlogs.map((blog) => (
              <Link
                key={blog.id}
                to={`/blogs/${blog.id}`}
                className="block p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-gray-50 transition-all"
              >
                <div className="flex items-start gap-4">
                  {blog.image && (
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-16 h-16 rounded object-cover"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-800 truncate">{blog.title}</h3>
                    <p className="text-sm text-gray-600 truncate mt-1">{blog.description}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                      <span>📅 {formatDate(blog.publishDate)}</span>
                      <span>✍️ {blog.author}</span>
                      <span className={`px-2 py-1 rounded ${
                        blog.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {blog.status}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default Dashboard;

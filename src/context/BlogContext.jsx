import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import storage from '../utils/storage';
import { generateId, daysSince } from '../utils/helpers';
import { sampleBlogs } from '../data/sampleData';

const BlogContext = createContext();

/**
 * Blog Context Provider
 * Manages all blog state, CRUD operations, and persistence
 * 
 * BRAIN TASK: Soft Delete + Auto Purge
 * - Blogs are soft-deleted (isDeleted flag set to true)
 * - Soft-deleted blogs are automatically purged after 30 days
 * - Auto-purge runs on app initialization and after each delete operation
 */
export const BlogProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initialize blogs from localStorage or use sample data
  useEffect(() => {
    const storedBlogs = storage.getBlogs();
    if (storedBlogs.length === 0) {
      // First time setup - use sample data
      storage.setBlogs(sampleBlogs);
      setBlogs(sampleBlogs);
    } else {
      setBlogs(storedBlogs);
    }
    setLoading(false);

    // Run auto-purge on initialization
    autoPurgeSoftDeletedBlogs();
  }, []);

  // Save blogs to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      storage.setBlogs(blogs);
    }
  }, [blogs, loading]);

  /**
   * BRAIN TASK IMPLEMENTATION: Auto Purge Soft Deleted Blogs
   * Automatically removes blogs that have been soft-deleted for more than 30 days
   * This runs:
   * 1. On app initialization
   * 2. After each soft delete operation
   */
  const autoPurgeSoftDeletedBlogs = useCallback(() => {
    const PURGE_DAYS = 30;
    setBlogs(prevBlogs => {
      const purgedBlogs = prevBlogs.filter(blog => {
        if (blog.isDeleted && blog.deletedAt) {
          const daysSinceDelete = daysSince(blog.deletedAt);
          return daysSinceDelete <= PURGE_DAYS;
        }
        return true;
      });

      // Log purged blogs for debugging
      const purgedCount = prevBlogs.length - purgedBlogs.length;
      if (purgedCount > 0) {
        console.log(`Auto-purged ${purgedCount} blog(s) older than ${PURGE_DAYS} days`);
      }

      return purgedBlogs;
    });
  }, []);

  /**
   * Create a new blog
   */
  const createBlog = useCallback((blogData) => {
    const newBlog = {
      ...blogData,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
      deletedAt: null
    };

    setBlogs(prevBlogs => [newBlog, ...prevBlogs]);
    return newBlog;
  }, []);

  /**
   * Update an existing blog
   */
  const updateBlog = useCallback((id, blogData) => {
    setBlogs(prevBlogs =>
      prevBlogs.map(blog =>
        blog.id === id
          ? { ...blog, ...blogData, updatedAt: new Date().toISOString() }
          : blog
      )
    );
  }, []);

  /**
   * Soft delete a blog (BRAIN TASK)
   * Sets isDeleted flag and deletedAt timestamp
   * Triggers auto-purge to clean up old soft-deleted blogs
   */
  const deleteBlog = useCallback((id) => {
    setBlogs(prevBlogs =>
      prevBlogs.map(blog =>
        blog.id === id
          ? { ...blog, isDeleted: true, deletedAt: new Date().toISOString() }
          : blog
      )
    );

    // Run auto-purge after soft delete
    setTimeout(() => autoPurgeSoftDeletedBlogs(), 100);
  }, [autoPurgeSoftDeletedBlogs]);

  /**
   * Restore a soft-deleted blog
   */
  const restoreBlog = useCallback((id) => {
    setBlogs(prevBlogs =>
      prevBlogs.map(blog =>
        blog.id === id
          ? { ...blog, isDeleted: false, deletedAt: null, updatedAt: new Date().toISOString() }
          : blog
      )
    );
  }, []);

  /**
   * Permanently delete a blog (hard delete)
   */
  const permanentlyDeleteBlog = useCallback((id) => {
    setBlogs(prevBlogs => prevBlogs.filter(blog => blog.id !== id));
  }, []);

  /**
   * Get a single blog by ID
   */
  const getBlogById = useCallback((id) => {
    return blogs.find(blog => blog.id === id);
  }, [blogs]);

  /**
   * Get all non-deleted blogs
   */
  const getActiveBlogs = useCallback(() => {
    return blogs.filter(blog => !blog.isDeleted);
  }, [blogs]);

  /**
   * Get all soft-deleted blogs
   */
  const getDeletedBlogs = useCallback(() => {
    return blogs.filter(blog => blog.isDeleted);
  }, [blogs]);

  const value = {
    blogs,
    loading,
    createBlog,
    updateBlog,
    deleteBlog,
    restoreBlog,
    permanentlyDeleteBlog,
    getBlogById,
    getActiveBlogs,
    getDeletedBlogs,
    autoPurgeSoftDeletedBlogs
  };

  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>;
};

/**
 * Custom hook to use blog context
 */
export const useBlog = () => {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
};

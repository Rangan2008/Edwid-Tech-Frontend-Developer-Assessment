import React, { useState } from 'react';
import { useBlog } from '../context/BlogContext';
import { useNavigate } from 'react-router-dom';
import { useFormTracking, useUnsavedChangesWarning } from '../hooks/useFormTracking';
import Button from '../components/Button';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Select from '../components/Select';
import Card from '../components/Card';
import { getCategories, getStatuses, validateImage, fileToBase64 } from '../utils/helpers';

/**
 * Create Blog Page
 * Features: Image upload with validation, form tracking, unsaved changes warning
 */
const CreateBlog = () => {
  const { createBlog } = useBlog();
  const navigate = useNavigate();

  const initialFormData = {
    title: '',
    description: '',
    category: '',
    author: '',
    image: '',
    publishDate: new Date().toISOString().split('T')[0],
    status: 'Draft'
  };

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form tracking for unsaved changes warning (Quick Logic Task)
  const { hasChanges, trackChange } = useFormTracking(initialFormData);
  useUnsavedChangesWarning(hasChanges);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);
    trackChange(newFormData);
    
    // Clear error for this field
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  // Handle image upload with validation
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    
    if (!file) {
      setFormData({ ...formData, image: '' });
      setImagePreview('');
      return;
    }

    // Validate image
    const validation = validateImage(file);
    if (!validation.isValid) {
      setErrors({ ...errors, image: validation.error });
      e.target.value = ''; // Reset file input
      return;
    }

    try {
      // Convert to base64 for storage
      const base64Image = await fileToBase64(file);
      const newFormData = { ...formData, image: base64Image };
      setFormData(newFormData);
      setImagePreview(base64Image);
      trackChange(newFormData);
      setErrors({ ...errors, image: '' });
    } catch (error) {
      setErrors({ ...errors, image: 'Failed to process image' });
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Author is required';
    }

    if (!formData.publishDate) {
      newErrors.publishDate = 'Publish date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      createBlog(formData);
      navigate('/blogs');
    } catch (error) {
      setErrors({ submit: 'Failed to create blog. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Create New Blog</h1>
        <p className="text-gray-600 mt-1">Fill in the details below to create a new blog post</p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <div className="space-y-6">
            {/* Title */}
            <Input
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              error={errors.title}
              placeholder="Enter blog title"
              required
            />

            {/* Description */}
            <Textarea
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              error={errors.description}
              placeholder="Enter blog description"
              rows={6}
              required
            />

            {/* Category and Author - Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                options={getCategories()}
                error={errors.category}
                placeholder="Select category"
                required
              />

              <Input
                label="Author"
                name="author"
                value={formData.author}
                onChange={handleChange}
                error={errors.author}
                placeholder="Enter author name"
                required
              />
            </div>

            {/* Publish Date and Status - Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Publish Date"
                name="publishDate"
                type="date"
                value={formData.publishDate}
                onChange={handleChange}
                error={errors.publishDate}
                required
              />

              <Select
                label="Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                options={getStatuses()}
                required
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Blog Image
                <span className="text-gray-500 text-xs ml-2">(JPG/PNG, max 1MB)</span>
              </label>
              <input
                type="file"
                accept="image/jpeg,image/jpg,image/png"
                onChange={handleImageChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              {errors.image && (
                <p className="mt-1 text-sm text-red-500">{errors.image}</p>
              )}

              {/* Image Preview */}
              {imagePreview && (
                <div className="mt-4">
                  <p className="text-sm text-gray-600 mb-2">Preview:</p>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-w-md h-48 object-cover rounded-lg border border-gray-200"
                  />
                </div>
              )}
            </div>

            {/* Submit Error */}
            {errors.submit && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600">{errors.submit}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-4 pt-4 border-t">
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate('/blogs')}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating...' : 'Create Blog'}
              </Button>
            </div>
          </div>
        </Card>
      </form>
    </div>
  );
};

export default CreateBlog;

import React, { forwardRef } from 'react';

/**
 * Reusable Input Component
 * @param {Object} props
 * @param {string} props.label - Input label
 * @param {string} props.error - Error message
 * @param {string} props.type - Input type
 * @param {string} props.placeholder
 * @param {boolean} props.required
 * @param {string} props.className
 */
const Input = forwardRef(({
  label,
  error,
  type = 'text',
  placeholder = '',
  required = false,
  className = '',
  ...rest
}, ref) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-semibold text-gray-800 mb-2 transition-colors">
          {label}
          {required && <span className="text-pink-500 ml-1">*</span>}
        </label>
      )}
      <input
        ref={ref}
        type={type}
        placeholder={placeholder}
        className={`w-full px-4 py-3 border-2 rounded-xl bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all duration-300 shadow-sm hover:shadow-md ${
          error ? 'border-red-400 focus:ring-red-300 focus:border-red-500' : 'border-gray-200 hover:border-purple-300'
        }`}
        style={{
          fontSize: '15px',
        }}
        {...rest}
      />
      {error && (
        <p className="mt-2 text-sm text-red-500 flex items-center animate-slide-in">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;

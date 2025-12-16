import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBlog } from '../context/BlogContext';
import { useAuth } from '../context/AuthContext';

/**
 * Navbar Component
 * Responsive header with mobile menu toggle
 */
const Navbar = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const { getActiveBlogs } = useBlog();
  const { logout } = useAuth();
  const activeBlogs = getActiveBlogs();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="glass-strong border-b border-white/30 px-6 py-4 sticky top-0 z-30 shadow-lg backdrop-blur-xl">
      <div className="flex items-center justify-between">
        {/* Left: Mobile menu button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden text-gray-600 hover:text-purple-600 transition-all duration-300 p-2 hover:bg-purple-50 rounded-lg"
          aria-label="Open menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Center: Page title (mobile) / Stats (desktop) */}
        <div className="flex-1 lg:flex lg:items-center lg:gap-6">
          <h2 className="text-xl font-bold gradient-text lg:hidden">Blog Admin</h2>
          
          {/* Quick Stats - Desktop only */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 shadow-sm hover:shadow-md transition-all">
              <div className="w-2.5 h-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-700">
                <span className="font-bold text-emerald-700">{activeBlogs.length}</span> Active
              </span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 shadow-sm hover:shadow-md transition-all">
              <div className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-700">
                <span className="font-bold text-blue-700">
                  {activeBlogs.filter(b => b.status === 'Published').length}
                </span> Published
              </span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 shadow-sm hover:shadow-md transition-all">
              <div className="w-2.5 h-2.5 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-700">
                <span className="font-bold text-amber-700">
                  {activeBlogs.filter(b => b.status === 'Draft').length}
                </span> Drafts
              </span>
            </div>
          </div>
        </div>

        {/* Right: User profile with Dropdown */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-semibold text-gray-800">Admin User</p>
            <p className="text-xs text-gray-500">admin@blog.com</p>
          </div>
          
          {/* User Avatar with Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-11 h-11 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 ring-2 ring-white/50 cursor-pointer"
              aria-label="User menu"
            >
              A
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 glass-strong rounded-xl shadow-2xl border border-white/30 overflow-hidden animate-slide-in z-50">
                {/* User Info */}
                <div className="px-4 py-3 border-b border-white/20 bg-gradient-to-r from-purple-50/50 to-indigo-50/50">
                  <p className="text-sm font-bold text-gray-800">Admin User</p>
                  <p className="text-xs text-gray-600">admin@blog.com</p>
                </div>

                {/* Menu Items */}
                <div className="py-2">
                  <div className="border-t border-white/20 my-2"></div>

                  {/* Logout Button */}
                  <button
                    onClick={() => {
                      setIsDropdownOpen(false);
                      handleLogout();
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-3 font-semibold"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

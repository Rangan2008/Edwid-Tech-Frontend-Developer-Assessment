import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { BlogProvider } from './context/BlogContext';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import BlogList from './pages/BlogList';
import BlogDetail from './pages/BlogDetail';
import CreateBlog from './pages/CreateBlog';
import EditBlog from './pages/EditBlog';
import DeletedBlogs from './pages/DeletedBlogs';

/**
 * Main App Component
 * Sets up routing, authentication, and global context
 */
function App() {
  return (
    <AuthProvider>
      <BlogProvider>
        <Router>
          <Routes>
            {/* Public Route */}
            <Route path="/login" element={<Login />} />
            
            {/* Protected Routes */}
            <Route path="/" element={
              <PrivateRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </PrivateRoute>
            } />
            <Route path="/blogs" element={
              <PrivateRoute>
                <Layout>
                  <BlogList />
                </Layout>
              </PrivateRoute>
            } />
            <Route path="/blogs/:id" element={
              <PrivateRoute>
                <Layout>
                  <BlogDetail />
                </Layout>
              </PrivateRoute>
            } />
            <Route path="/create" element={
              <PrivateRoute>
                <Layout>
                  <CreateBlog />
                </Layout>
              </PrivateRoute>
            } />
            <Route path="/edit/:id" element={
              <PrivateRoute>
                <Layout>
                  <EditBlog />
                </Layout>
              </PrivateRoute>
            } />
            <Route path="/deleted" element={
              <PrivateRoute>
                <Layout>
                  <DeletedBlogs />
                </Layout>
              </PrivateRoute>
            } />
            
            {/* Catch all - redirect to login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Router>
      </BlogProvider>
    </AuthProvider>
  );
}

export default App;

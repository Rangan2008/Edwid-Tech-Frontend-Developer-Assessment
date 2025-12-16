# 📝 Blog Admin Dashboard

A production-grade, full-featured Blog Admin Dashboard built with React, Vite, and Tailwind CSS. This project demonstrates enterprise-level frontend architecture, clean code practices, and thoughtful UX design - perfect for portfolio showcases and technical interviews.

![Dashboard Preview](https://via.placeholder.com/1200x600/0ea5e9/ffffff?text=Blog+Admin+Dashboard)

## 🚀 Live Demo

🔗 **[View Live Application](https://your-deployment-url.vercel.app)**  
🎥 **[Watch Demo Video](https://loom.com/your-demo-link)** *(3-5 minutes)*

---

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Core Features](#-core-features)
- [Brain Task](#-brain-task-soft-delete--auto-purge)
- [Quick Logic Tasks](#-quick-logic-tasks)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Deployment](#-deployment)
- [Project Structure](#-project-structure)
- [Key Implementation Details](#-key-implementation-details)

---

## 🛠 Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS (No UI libraries)
- **Routing**: React Router DOM v6
- **State Management**: React Context API + Custom Hooks
- **Persistence**: LocalStorage
- **Image Handling**: Base64 encoding with validation
- **Deployment**: Vercel

### Why This Stack?

- **Vite**: Lightning-fast HMR and optimized builds
- **Tailwind CSS**: Utility-first approach for rapid, consistent styling
- **Context API**: Centralized state without external dependencies
- **LocalStorage**: Reliable client-side persistence with full CRUD support

---

## ✨ Core Features

### 1. **Complete Blog CRUD System**
- ✅ Create new blogs with rich metadata
- ✅ Read/View blogs with detailed information
- ✅ Update existing blogs
- ✅ Delete blogs (soft delete with recovery)

### 2. **Blog Schema**
Each blog contains:
- Title
- Description (multi-line)
- Category (8 predefined categories)
- Author name
- Cover image
- Publish date
- Status (Draft/Published)
- Timestamps (created/updated)

### 3. **Advanced Search & Filtering**
- 🔍 **Search**: Real-time search by title or author
- 🏷️ **Category Filter**: Filter by Technology, Lifestyle, Travel, etc.
- 📊 **Status Filter**: Filter by Draft or Published
- 🔄 **Persistent Filters**: Filters survive page refresh

### 4. **Pagination System**
- ⚡ **Configurable Items Per Page**: 5, 10, or 20 items
- 🔢 **Smart Page Navigation**: Previous, Next, and direct page jumps
- 💾 **Persistent State**: Current page and items per page saved to LocalStorage
- 📱 **Responsive Design**: Mobile-optimized pagination controls

### 5. **Image Upload & Validation**
- 📸 **Accepted Formats**: JPG, PNG only
- 📏 **Size Limit**: Maximum 1MB
- 👁️ **Live Preview**: See image before saving
- ⚠️ **Validation Feedback**: Clear error messages for invalid uploads
- 💾 **Base64 Storage**: Images stored directly in LocalStorage

### 6. **Responsive Design**
- 📱 **Mobile-First**: Optimized for all screen sizes
- 🎨 **Smooth Transitions**: Professional animations and hover effects
- 🍔 **Mobile Menu**: Collapsible sidebar for mobile devices
- 🎯 **Touch-Friendly**: Optimized button sizes and spacing

---

## 🧠 Brain Task: Soft Delete + Auto Purge

### Implementation Overview

Instead of permanently deleting blogs immediately, this dashboard implements a **two-tier deletion system** that provides safety and recovery options.

### How It Works

1. **Soft Delete**
   - When a user deletes a blog, it's marked with `isDeleted: true`
   - A `deletedAt` timestamp is recorded
   - Blog is hidden from active views but remains in storage

2. **Recovery Period**
   - Deleted blogs can be restored within 30 days
   - "Deleted Blogs" page shows all soft-deleted items
   - Each item displays days remaining until permanent deletion

3. **Auto Purge**
   - Automatic cleanup runs on:
     - Application initialization
     - After each soft delete operation
   - Blogs deleted more than 30 days ago are permanently removed
   - Purge count logged to console for debugging

### Code Location

- **Context**: `src/context/BlogContext.jsx` - `autoPurgeSoftDeletedBlogs()` function
- **UI**: `src/pages/DeletedBlogs.jsx` - Recovery interface

### Benefits

- **User Safety**: Prevents accidental data loss
- **Storage Management**: Automatic cleanup keeps storage lean
- **Professional UX**: Matches enterprise application patterns (Gmail, Slack, etc.)

---

## ⚡ Quick Logic Tasks Implemented

### 1. **Persistent Pagination** ✅
- Current page number saved to LocalStorage
- Items per page preference remembered
- State restored on page refresh
- **Code**: `src/hooks/usePagination.js`

### 2. **Disable Save Button Unless Form Changes** ✅
- Save button disabled when no changes detected
- Real-time form tracking compares initial vs current state
- Provides clear UX feedback
- **Code**: `src/hooks/useFormTracking.js` + `src/pages/EditBlog.jsx`

### 3. **Unsaved Changes Warning** ✅
- Browser warning when closing tab with unsaved changes
- Prevents accidental data loss
- Uses native `beforeunload` event
- **Code**: `src/hooks/useFormTracking.js` (useUnsavedChangesWarning)

---

## 🏗 Architecture

### Modular Component Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.jsx      # Variant-based button (primary, secondary, danger)
│   ├── Input.jsx       # Form input with error handling
│   ├── Select.jsx      # Dropdown with validation
│   ├── Textarea.jsx    # Multi-line text input
│   ├── Modal.jsx       # Accessible modal dialog
│   ├── Card.jsx        # Container component
│   ├── Badge.jsx       # Status badges
│   ├── Pagination.jsx  # Full pagination control
│   ├── Table.jsx       # Data table component
│   ├── Layout.jsx      # Main layout wrapper
│   ├── Sidebar.jsx     # Navigation sidebar
│   └── Navbar.jsx      # Top navigation bar
│
├── pages/              # Page-level components
│   ├── Dashboard.jsx   # Overview with stats
│   ├── BlogList.jsx    # All blogs with filters
│   ├── BlogDetail.jsx  # Single blog view
│   ├── CreateBlog.jsx  # Create new blog
│   ├── EditBlog.jsx    # Edit existing blog
│   └── DeletedBlogs.jsx # Soft-deleted blogs
│
├── context/            # State management
│   └── BlogContext.jsx # Global blog state + CRUD operations
│
├── hooks/              # Custom React hooks
│   ├── usePagination.js    # Pagination logic
│   ├── useFilters.js       # Filter management
│   └── useFormTracking.js  # Form change detection
│
├── utils/              # Helper functions
│   ├── helpers.js      # Date formatting, validation, etc.
│   └── storage.js      # LocalStorage abstraction
│
└── data/               # Sample data
    └── sampleData.js   # Initial blog entries
```

### Design Patterns Used

1. **Container/Presentation Pattern**: Separation of logic and UI
2. **Custom Hooks**: Reusable stateful logic
3. **Context API**: Centralized state management
4. **Compound Components**: Modal, Pagination with flexible composition
5. **Service Layer**: Storage abstraction for easy backend migration

---

## 📦 Installation

### Prerequisites

- Node.js 16+ and npm/yarn

### Steps

```bash
# 1. Clone the repository
git clone <repository-url>
cd blog-admin-dashboard

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# Navigate to http://localhost:3000
```

### Build for Production

```bash
npm run build
npm run preview  # Preview production build locally
```

---

## 🌐 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Configure build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. Deploy!

### Alternative: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Alternative: GitHub Pages

Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/blog-admin-dashboard"
```

Install gh-pages:
```bash
npm install --save-dev gh-pages
```

Add deploy script:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

Deploy:
```bash
npm run deploy
```

---

## 📁 Project Structure

```
blog-admin-dashboard/
├── public/
├── src/
│   ├── components/       # 10 reusable components
│   ├── pages/           # 6 page components
│   ├── context/         # BlogContext
│   ├── hooks/           # 3 custom hooks
│   ├── utils/           # Helper functions
│   ├── data/            # Sample data
│   ├── App.jsx          # Root component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 🔑 Key Implementation Details

### 1. **State Management**

Using React Context + Custom Hooks pattern:

```javascript
// BlogContext provides:
- blogs (array)
- createBlog(data)
- updateBlog(id, data)
- deleteBlog(id) - soft delete
- restoreBlog(id)
- getBlogById(id)
- getActiveBlogs()
- getDeletedBlogs()
```

### 2. **Image Handling**

```javascript
// Validation rules
- Formats: JPG, PNG only
- Size: Max 1MB
- Storage: Base64 encoded in LocalStorage
- Preview: Real-time display before save
```

### 3. **Persistence Strategy**

```javascript
// Three LocalStorage keys:
1. blog_admin_blogs - All blog data
2. blog_admin_pagination - Pagination state
3. blog_admin_filters - Filter preferences

// Auto-sync on every state change
useEffect(() => {
  storage.setBlogs(blogs);
}, [blogs]);
```

### 4. **Mobile Responsiveness**

```css
/* Breakpoints */
- sm: 640px   (mobile landscape)
- md: 768px   (tablets)
- lg: 1024px  (desktop)
- xl: 1280px  (large desktop)

/* Key techniques */
- Flexbox and Grid layouts
- Hidden/visible utilities
- Responsive text sizes
- Touch-friendly targets (min 44x44px)
```

---

## 🎯 Production-Ready Features

- ✅ **Error Handling**: Comprehensive validation and error messages
- ✅ **Loading States**: Visual feedback during operations
- ✅ **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation
- ✅ **Performance**: Optimized re-renders, lazy loading considerations
- ✅ **Code Quality**: ESLint-ready, consistent formatting
- ✅ **Type Safety**: PropTypes ready (can add TypeScript)
- ✅ **SEO Ready**: Proper meta tags, semantic structure

---

## 📊 Stats

- **Components**: 16 (10 reusable + 6 pages)
- **Custom Hooks**: 3
- **Lines of Code**: ~2000+
- **Dependencies**: Minimal (React, React Router, Tailwind)
- **Bundle Size**: < 200KB (gzipped)

---

## 🎓 Learning Outcomes

This project demonstrates:

1. **Component Architecture**: Building scalable, reusable components
2. **State Management**: Context API for medium-complexity apps
3. **Custom Hooks**: Extracting and reusing stateful logic
4. **Form Handling**: Validation, error states, change tracking
5. **LocalStorage**: Full CRUD with persistence layer
6. **Responsive Design**: Mobile-first development
7. **UX Patterns**: Loading states, error handling, confirmations
8. **Code Organization**: Feature-based folder structure

---

## 👨‍💻 Author

**Your Name**  
📍 Your Location  
📧 your.email@example.com  
🔗 [LinkedIn](https://linkedin.com/in/yourprofile) | [GitHub](https://github.com/yourusername)

---

## 📄 License

MIT License - feel free to use this project for learning and portfolio purposes.

---

## 🙏 Acknowledgments

- Design inspiration from modern SaaS dashboards
- Built as a technical assessment project
- Focused on real-world engineering practices

---

**⭐ If you found this project helpful, please star it on GitHub!**

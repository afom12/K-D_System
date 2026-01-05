# Knowledge & Documentation System

A professional, enterprise-style documentation platform built with React, Vite, and Tailwind CSS. This project demonstrates clean information architecture, structured layout design, and modern frontend engineering practices.

## ✨ Features

### Core Features
- **Documentation Home Page** - Beautiful landing page with categories, popular topics, and recently added content
- **Docs Reader Layout** - Professional article viewer with sidebar navigation and breadcrumbs
- **Search UI** - Live search with keyword highlighting and filtering
- **Reading Progress Indicator** - Visual progress bar that tracks scroll position
- **Table of Contents** - Auto-generated TOC with scroll-linked navigation
- **Code Block Styling** - Syntax-highlighted code blocks with copy-to-clipboard
- **Light/Dark Theme** - Professional theme switching with system preference support

### Premium Features
- **Keyboard Shortcuts** - Quick navigation (⌘K for search, ⌘B for sidebar, ⌘⇧T for theme)
- **Reading Progress Tracking** - Saves reading progress using localStorage
- **Bookmarks** - Save favorite articles for quick access
- **Estimated Reading Time** - Shows time to read each article
- **Last Updated Indicator** - Displays when content was last modified
- **Responsive Design** - Mobile-friendly with collapsible sidebar

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "K&D System"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
K&D System/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Breadcrumb.jsx
│   │   ├── Callout.jsx
│   │   ├── CodeBlock.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── Search.jsx
│   │   ├── Sidebar.jsx
│   │   └── TableOfContents.jsx
│   ├── contexts/            # React contexts
│   │   ├── ReadingProgressContext.jsx
│   │   └── ThemeContext.jsx
│   ├── data/                # Documentation content
│   │   └── docs.json
│   ├── pages/               # Page components
│   │   ├── DocViewer.jsx
│   │   └── Home.jsx
│   ├── utils/               # Utility functions
│   │   └── keyboardShortcuts.js
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Customization

### Adding New Documentation

Edit `src/data/docs.json` to add new categories and articles. Each document follows this structure:

```json
{
  "id": "unique-id",
  "title": "Article Title",
  "slug": "category/article-slug",
  "description": "Brief description",
  "lastUpdated": "2024-01-15",
  "readingTime": 5,
  "sections": [
    {
      "heading": "Section Heading",
      "body": "Content text...",
      "type": "paragraph"
    }
  ]
}
```

### Section Types

- `paragraph` - Regular text content
- `list` - Bulleted or numbered lists
- `code` - Code snippets (supports language parameter)
- `tip` - Tip callout box
- `warning` - Warning callout box
- `info` - Information callout box
- `note` - Note callout box

### Theming

The theme system uses Tailwind CSS with dark mode support. Customize colors in `tailwind.config.js` or modify the theme context in `src/contexts/ThemeContext.jsx`.

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## 📝 Keyboard Shortcuts

- `⌘K` / `Ctrl+K` - Open search
- `⌘B` / `Ctrl+B` - Toggle sidebar
- `⌘⇧T` / `Ctrl+Shift+T` - Toggle theme

## 🎯 Design Principles

This project follows enterprise documentation design principles:

- **Clean Information Architecture** - Logical content organization
- **Structured Layout Design** - Consistent spacing and typography
- **Typography & Readability** - Optimized for long-form reading
- **Component Reusability** - Modular, maintainable code
- **Content-Driven UI** - Interface adapts to content structure

## 📄 License

This project is open source and available for portfolio use.

## 🙏 Acknowledgments

Inspired by professional documentation platforms like:
- Stripe Docs
- Notion Documentation
- MDN Web Docs

---

Built with ❤️ for demonstrating professional frontend development skills.




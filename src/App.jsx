import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { Menu, Search as SearchIcon, Moon, Sun, Bookmark } from 'lucide-react'
import { ThemeProvider, useTheme } from './contexts/ThemeContext'
import { ReadingProgressProvider } from './contexts/ReadingProgressContext'
import { RecentlyViewedProvider } from './contexts/RecentlyViewedContext'
import Sidebar from './components/Sidebar'
import Search from './components/Search'
import Home from './pages/Home'
import DocViewer from './pages/DocViewer'
import Bookmarks from './pages/Bookmarks'
import { setupKeyboardShortcuts } from './utils/keyboardShortcuts'

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const cleanup = setupKeyboardShortcuts(
      () => setSearchOpen(true),
      toggleTheme,
      () => setSidebarOpen(prev => !prev)
    )
    return cleanup
  }, [toggleTheme])

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white dark:bg-gray-950">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between px-6 h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Open sidebar"
              >
                <Menu className="w-5 h-5" />
              </button>
              <Link
                to="/"
                className="text-xl font-bold text-gray-900 dark:text-gray-100"
              >
                Docs
              </Link>
            </div>
            <div className="flex items-center space-x-2">
              <Link
                to="/bookmarks"
                className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Bookmarks"
              >
                <Bookmark className="w-5 h-5" />
              </Link>
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center space-x-2 px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm"
              >
                <SearchIcon className="w-4 h-4" />
                <span className="hidden sm:inline text-gray-600 dark:text-gray-400">
                  Search
                </span>
                <kbd className="hidden sm:inline px-1.5 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600">
                  ⌘K
                </kbd>
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main Content */}
        <main className="lg:ml-72">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/docs/:slug" element={<DocViewer />} />
            <Route path="/bookmarks" element={<Bookmarks />} />
          </Routes>
        </main>

        {/* Search Modal */}
        <Search isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      </div>
    </BrowserRouter>
  )
}

function App() {
  return (
    <ThemeProvider>
      <ReadingProgressProvider>
        <RecentlyViewedProvider>
          <AppContent />
        </RecentlyViewedProvider>
      </ReadingProgressProvider>
    </ThemeProvider>
  )
}

export default App


import { Link } from 'react-router-dom'
import { BookmarkCheck, ArrowRight, Calendar, Clock, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'
import docsData from '../data/docs.json'
import { useReadingProgress } from '../contexts/ReadingProgressContext'

export default function Bookmarks() {
  const { bookmarks, toggleBookmark, progress } = useReadingProgress()

  const bookmarkedDocs = docsData.categories
    .flatMap(cat => cat.docs)
    .filter(doc => bookmarks.includes(doc.slug))
    .map(doc => ({
      ...doc,
      category: docsData.categories.find(cat => cat.docs.some(d => d.id === doc.id))?.title || 'Unknown',
      progress: progress[doc.slug] || 0
    }))

  if (bookmarkedDocs.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md px-6"
        >
          <BookmarkCheck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            No Bookmarks Yet
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start exploring documentation and bookmark articles you want to read later.
          </p>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            Explore Documentation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-3 mb-2">
            <BookmarkCheck className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
              My Bookmarks
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            {bookmarkedDocs.length} {bookmarkedDocs.length === 1 ? 'article' : 'articles'} saved
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {bookmarkedDocs.map((doc, index) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all p-6 h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-2">
                      {doc.category}
                    </div>
                    <Link
                      to={`/docs/${doc.slug}`}
                      className="text-xl font-semibold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-2 block"
                    >
                      {doc.title}
                    </Link>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                      {doc.description}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleBookmark(doc.slug)}
                    className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ml-2"
                    aria-label="Remove bookmark"
                  >
                    <Trash2 className="w-5 h-5 text-gray-400 hover:text-red-500" />
                  </button>
                </div>

                {/* Progress Bar */}
                {doc.progress > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                      <span>Reading Progress</span>
                      <span>{Math.round(doc.progress)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all"
                        style={{ width: `${doc.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{doc.readingTime} min</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(doc.lastUpdated).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <Link
                    to={`/docs/${doc.slug}`}
                    className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm"
                  >
                    Continue Reading
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}




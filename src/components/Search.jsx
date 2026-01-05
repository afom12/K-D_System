import { useState, useEffect, useRef } from 'react'
import { Search as SearchIcon, X, FileText } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import docsData from '../data/docs.json'

export default function Search({ isOpen, onClose }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }

    const searchResults = []
    const lowerQuery = query.toLowerCase()

    docsData.categories.forEach((category) => {
      category.docs.forEach((doc) => {
        const titleMatch = doc.title.toLowerCase().includes(lowerQuery)
        const descMatch = doc.description?.toLowerCase().includes(lowerQuery)
        const contentMatch = doc.sections?.some(section =>
          section.heading?.toLowerCase().includes(lowerQuery) ||
          section.body?.toLowerCase().includes(lowerQuery)
        )

        if (titleMatch || descMatch || contentMatch) {
          searchResults.push({
            ...doc,
            category: category.title,
            matchType: titleMatch ? 'title' : descMatch ? 'description' : 'content'
          })
        }
      })
    })

    setResults(searchResults.slice(0, 10))
  }, [query])

  const handleSelect = (slug) => {
    navigate(`/docs/${slug}`)
    setQuery('')
    onClose()
  }

  const highlightText = (text, query) => {
    if (!query) return text
    const parts = text.split(new RegExp(`(${query})`, 'gi'))
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={i} className="bg-yellow-200 dark:bg-yellow-900/50 px-1 rounded">
          {part}
        </mark>
      ) : (
        part
      )
    )
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-20 left-1/2 transform -translate-x-1/2 w-full max-w-2xl bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-800 z-50"
          >
            <div className="flex items-center border-b border-gray-200 dark:border-gray-800 p-4">
              <SearchIcon className="w-5 h-5 text-gray-400 mr-3" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search documentation..."
                className="flex-1 bg-transparent outline-none text-gray-900 dark:text-gray-100 placeholder-gray-400"
              />
              <button
                onClick={onClose}
                className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {results.length > 0 ? (
                <div className="p-2">
                  {results.map((result) => (
                    <button
                      key={result.id}
                      onClick={() => handleSelect(result.slug)}
                      className="w-full text-left p-3 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-start space-x-3">
                        <FileText className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                            {highlightText(result.title, query)}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                            {result.category}
                          </div>
                          {result.description && (
                            <div className="text-sm text-gray-500 dark:text-gray-500">
                              {highlightText(result.description, query)}
                            </div>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              ) : query ? (
                <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                  No results found
                </div>
              ) : (
                <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                  Start typing to search...
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}




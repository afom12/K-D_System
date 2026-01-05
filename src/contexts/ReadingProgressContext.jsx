import { createContext, useContext, useState, useEffect } from 'react'

const ReadingProgressContext = createContext()

export function ReadingProgressProvider({ children }) {
  const [progress, setProgress] = useState({})
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('bookmarks')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    const saved = localStorage.getItem('readingProgress')
    if (saved) {
      setProgress(JSON.parse(saved))
    }
  }, [])

  const updateProgress = (slug, percentage) => {
    const newProgress = { ...progress, [slug]: percentage }
    setProgress(newProgress)
    localStorage.setItem('readingProgress', JSON.stringify(newProgress))
  }

  const toggleBookmark = (slug) => {
    const newBookmarks = bookmarks.includes(slug)
      ? bookmarks.filter(b => b !== slug)
      : [...bookmarks, slug]
    setBookmarks(newBookmarks)
    localStorage.setItem('bookmarks', JSON.stringify(newBookmarks))
  }

  const isBookmarked = (slug) => bookmarks.includes(slug)

  return (
    <ReadingProgressContext.Provider value={{
      progress,
      updateProgress,
      bookmarks,
      toggleBookmark,
      isBookmarked
    }}>
      {children}
    </ReadingProgressContext.Provider>
  )
}

export const useReadingProgress = () => useContext(ReadingProgressContext)




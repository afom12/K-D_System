import { useEffect, useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Bookmark, BookmarkCheck, Calendar, Clock, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import docsData from '../data/docs.json'
import Breadcrumb from '../components/Breadcrumb'
import ProgressBar from '../components/ProgressBar'
import CodeBlock from '../components/CodeBlock'
import Callout from '../components/Callout'
import TableOfContents from '../components/TableOfContents'
import { useReadingProgress } from '../contexts/ReadingProgressContext'
import { useRecentlyViewed } from '../contexts/RecentlyViewedContext'
import { Link } from 'react-router-dom'

export default function DocViewer() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [doc, setDoc] = useState(null)
  const [category, setCategory] = useState(null)
  const [headings, setHeadings] = useState([])
  const [scrollProgress, setScrollProgress] = useState(0)
  const articleRef = useRef(null)
  const { updateProgress, toggleBookmark, isBookmarked } = useReadingProgress()
  const { addToRecentlyViewed } = useRecentlyViewed()

  useEffect(() => {
    // Find the document
    let foundDoc = null
    let foundCategory = null

    for (const cat of docsData.categories) {
      const docFound = cat.docs.find(d => d.slug === slug)
      if (docFound) {
        foundDoc = docFound
        foundCategory = cat
        break
      }
    }

    if (!foundDoc) {
      navigate('/')
      return
    }

    setDoc(foundDoc)
    setCategory(foundCategory)

    // Add to recently viewed
    if (foundDoc) {
      addToRecentlyViewed(foundDoc)
    }

    // Extract headings for TOC
    const extractedHeadings = []
    foundDoc.sections?.forEach((section, index) => {
      if (section.heading && section.type !== 'code' && section.type !== 'tip' && section.type !== 'warning') {
        const id = `heading-${index}`
        extractedHeadings.push({
          id,
          text: section.heading,
          level: 2 // All main headings are level 2 (h2)
        })
      }
    })
    setHeadings(extractedHeadings)
  }, [slug, navigate])

  useEffect(() => {
    const handleScroll = () => {
      if (!articleRef.current) return

      const article = articleRef.current
      const windowHeight = window.innerHeight
      const documentHeight = article.scrollHeight
      const scrollTop = window.scrollY
      const scrollBottom = scrollTop + windowHeight
      const progress = Math.min(
        ((scrollBottom - windowHeight) / (documentHeight - windowHeight)) * 100,
        100
      )

      setScrollProgress(Math.max(0, progress))
      if (doc) {
        updateProgress(doc.slug, progress)
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [doc, updateProgress])

  if (!doc || !category) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  const renderSection = (section, index) => {
    switch (section.type) {
      case 'code':
        return (
          <CodeBlock
            key={index}
            code={section.body}
            language={section.language || 'bash'}
          />
        )
      case 'tip':
        return (
          <Callout key={index} type="tip">
            {section.body}
          </Callout>
        )
      case 'warning':
        return (
          <Callout key={index} type="warning">
            {section.body}
          </Callout>
        )
      case 'list':
        const listItems = section.body.split('\n').filter(line => line.trim())
        const isOrdered = listItems[0]?.match(/^\d+\./)
        return (
          <div key={index} className="prose prose-lg dark:prose-invert max-w-none my-6">
            {section.heading && (
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">
                {section.heading}
              </h3>
            )}
            {isOrdered ? (
              <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                {listItems.map((item, idx) => (
                  <li key={idx} className="pl-2">
                    {item.replace(/^\d+\.\s*/, '')}
                  </li>
                ))}
              </ol>
            ) : (
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                {listItems.map((item, idx) => (
                  <li key={idx} className="pl-2">
                    {item.replace(/^[-*]\s*/, '')}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      default:
        return (
          <div key={index} className="prose prose-lg dark:prose-invert max-w-none my-6">
            {section.heading && (
              <h2
                id={`heading-${index}`}
                className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4 scroll-mt-20"
              >
                {section.heading}
              </h2>
            )}
            <div className="whitespace-pre-line text-gray-700 dark:text-gray-300 leading-relaxed">
              {section.body.split('\n').map((line, idx) => {
                // Handle bold text **text**
                const parts = line.split(/(\*\*.*?\*\*)/g)
                return (
                  <p key={idx} className="mb-4">
                    {parts.map((part, pIdx) => {
                      if (part.startsWith('**') && part.endsWith('**')) {
                        return <strong key={pIdx}>{part.slice(2, -2)}</strong>
                      }
                      return <span key={pIdx}>{part}</span>
                    })}
                  </p>
                )
              })}
            </div>
          </div>
        )
    }
  }

  const breadcrumbItems = [
    { label: category.title, path: `/docs/${category.docs[0]?.slug}` },
    { label: doc.title, path: `/docs/${doc.slug}` }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <ProgressBar progress={scrollProgress} />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Breadcrumb items={breadcrumbItems} />

        {/* Article Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                {doc.title}
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                {doc.description}
              </p>
            </div>
            <button
              onClick={() => toggleBookmark(doc.slug)}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Bookmark"
            >
              {isBookmarked(doc.slug) ? (
                <BookmarkCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              ) : (
                <Bookmark className="w-6 h-6 text-gray-400" />
              )}
            </button>
          </div>
          <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Last updated {new Date(doc.lastUpdated).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>{doc.readingTime} min read</span>
            </div>
          </div>
        </motion.header>

        {/* Article Content */}
        <div className="flex gap-8">
          <article
            ref={articleRef}
            className="flex-1 max-w-3xl prose prose-lg dark:prose-invert"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {doc.sections?.map((section, index) => renderSection(section, index))}
            </motion.div>
          </article>
          <TableOfContents headings={headings} />
        </div>

        {/* Related Articles */}
        {category && category.docs.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800"
          >
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Related Articles
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {category.docs
                .filter(d => d.slug !== doc.slug)
                .slice(0, 4)
                .map((relatedDoc) => (
                  <Link
                    key={relatedDoc.id}
                    to={`/docs/${relatedDoc.slug}`}
                    className="block p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                          {relatedDoc.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {relatedDoc.description}
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400 flex-shrink-0 ml-4" />
                    </div>
                  </Link>
                ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}


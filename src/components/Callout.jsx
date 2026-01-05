import { Info, AlertTriangle, Lightbulb, AlertCircle } from 'lucide-react'

const icons = {
  tip: Lightbulb,
  warning: AlertTriangle,
  info: Info,
  note: AlertCircle
}

const styles = {
  tip: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-100',
  warning: 'bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-800 text-yellow-900 dark:text-yellow-100',
  info: 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100',
  note: 'bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-100'
}

export default function Callout({ type = 'info', children }) {
  const Icon = icons[type] || icons.info
  const style = styles[type] || styles.info

  return (
    <div className={`${style} border-l-4 rounded-r-lg p-4 my-6 flex items-start space-x-3`}>
      <Icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
      <div className="flex-1 prose prose-sm dark:prose-invert max-w-none">
        {children}
      </div>
    </div>
  )
}




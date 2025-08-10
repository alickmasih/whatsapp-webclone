import { useState } from 'react'

interface ErrorMessageProps {
  message: string
  onClose?: () => void
  className?: string
}

export function ErrorMessage({ message, onClose, className = '' }: ErrorMessageProps) {
  const [isVisible, setIsVisible] = useState(true)

  const handleClose = () => {
    setIsVisible(false)
    onClose?.()
  }

  if (!isVisible) return null

  return (
    <div className={`bg-red-50 border border-red-200 rounded-lg p-4 ${className}`}>
      <div className="flex items-start">
        <div className="w-5 h-5 text-red-400 mt-0.5 mr-3 flex-shrink-0">
          ⚠️
        </div>
        <div className="flex-1">
          <p className="text-sm text-red-800">{message}</p>
        </div>
        {onClose && (
          <button
            onClick={handleClose}
            className="ml-3 text-red-400 hover:text-red-600 transition-colors"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  )
}

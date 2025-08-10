'use client'

import { useState } from 'react'
import { ErrorMessage } from '@/components/error-message'

export default function TestErrorPage() {
  const [showError, setShowError] = useState(false)

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4">Error Component Test</h1>
        
        <button
          onClick={() => setShowError(!showError)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg mb-4"
        >
          {showError ? 'Hide Error' : 'Show Error'}
        </button>

        {showError && (
          <ErrorMessage 
            message="This is a test error message" 
            onClose={() => setShowError(false)}
          />
        )}
      </div>
    </div>
  )
}

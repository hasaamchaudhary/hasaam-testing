import React from 'react'
import { Package, Database, FileText } from 'lucide-react'

const EmptyState = () => {
  return (
    <div className="flex-1 bg-white flex items-center justify-center">
      <div className="text-center max-w-md">
        {/* Illustration */}
        <div className="relative mb-8">
          <div className="flex items-center justify-center space-x-4 mb-4">
            {/* Conveyor belt */}
            <div className="w-24 h-6 bg-gray-200 rounded-lg border-2 border-gray-300 relative">
              <div className="absolute top-1 left-2 w-2 h-2 bg-gray-400 rounded-full"></div>
              <div className="absolute top-1 right-2 w-2 h-2 bg-gray-400 rounded-full"></div>
            </div>
            
            {/* Boxes */}
            <div className="relative">
              <div className="w-16 h-12 bg-blue-100 border-2 border-blue-300 rounded-lg relative transform -rotate-3">
                <div className="absolute top-1 left-1 w-3 h-2 bg-blue-400 rounded"></div>
                <div className="absolute top-1 right-1 w-3 h-2 bg-blue-400 rounded"></div>
              </div>
              <div className="w-14 h-10 bg-blue-200 border-2 border-blue-400 rounded-lg absolute -top-2 -right-2 transform rotate-12">
                <div className="absolute top-1 left-1 w-2 h-1 bg-blue-500 rounded"></div>
                <div className="absolute top-1 right-1 w-2 h-1 bg-blue-500 rounded"></div>
              </div>
            </div>
            
            {/* Package */}
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <Package size={20} className="text-white" />
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-4 -left-8 text-blue-300">
            <div className="w-2 h-2 bg-current rounded-full"></div>
          </div>
          <div className="absolute -top-2 -right-6 text-blue-400">
            <div className="w-1 h-1 bg-current rounded-full"></div>
          </div>
          <div className="absolute -bottom-2 -left-4 text-blue-200">
            <div className="w-3 h-3 bg-current rounded-full"></div>
          </div>
          <div className="absolute -bottom-4 -right-8 text-blue-300">
            <div className="w-2 h-2 bg-current rounded-full"></div>
          </div>
          <div className="absolute top-8 -right-12 text-blue-400">
            <div className="w-1 h-1 bg-current rounded-full"></div>
          </div>
          <div className="absolute top-2 -left-12 text-blue-200">
            <div className="w-2 h-2 bg-current rounded-full"></div>
          </div>
        </div>
        
        {/* Text */}
        <h2 className="text-xl font-medium text-gray-600 mb-2">
          It feels a little bit empty
        </h2>
        <p className="text-gray-500">
          Please select an item on the left panel to start building your card
        </p>
      </div>
    </div>
  )
}

export default EmptyState
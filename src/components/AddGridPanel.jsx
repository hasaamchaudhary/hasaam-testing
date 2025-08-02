import React, { useState } from 'react'
import { X, ChevronDown, Plus } from 'lucide-react'
import clsx from 'clsx'

const AddGridPanel = ({ isOpen, onClose, onCreateGrid, dataSources }) => {
  const [gridConfig, setGridConfig] = useState({
    name: 'Grid 1',
    module: '',
    dimension: ''
  })

  const handleInputChange = (field, value) => {
    setGridConfig(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleApply = () => {
    if (gridConfig.module) {
      onCreateGrid(gridConfig)
      setGridConfig({
        name: 'Grid 1',
        module: '',
        dimension: ''
      })
    }
  }

  const handleRemoveAllGrids = () => {
    // This would remove all grids - implement as needed
    console.log('Remove all grids')
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}
      
      {/* Panel */}
      <div className={clsx(
        'fixed right-0 top-0 h-full w-80 bg-gray-800 shadow-xl transform transition-transform duration-300 ease-in-out z-50',
        isOpen ? 'translate-x-0' : 'translate-x-full'
      )}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-lg font-semibold text-white">Add grids</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-6">
          {/* Grid Configuration */}
          <div>
            <h3 className="text-sm font-medium text-white mb-4">Grid 1</h3>
            
            {/* Module Selection */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Module*
                </label>
                <div className="relative">
                  <select
                    value={gridConfig.module}
                    onChange={(e) => handleInputChange('module', e.target.value)}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none"
                  >
                    <option value="">Select a module</option>
                    {dataSources.filter(ds => ds.type === 'module').map(source => (
                      <option key={source.id} value={source.id}>
                        {source.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Dimension Selection */}
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Dimension
                </label>
                <div className="relative">
                  <select
                    value={gridConfig.dimension}
                    onChange={(e) => handleInputChange('dimension', e.target.value)}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none"
                    disabled={!gridConfig.module}
                  >
                    <option value="">Select a dimension</option>
                    <option value="product">Product</option>
                    <option value="category">Category</option>
                    <option value="region">Region</option>
                    <option value="time">Time</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Add Grid Button */}
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 transition-colors w-full justify-center">
            <Plus size={16} />
            Add grid
          </button>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700 bg-gray-800">
          <div className="flex items-center justify-between">
            <button
              onClick={handleRemoveAllGrids}
              className="text-sm text-gray-400 hover:text-white"
            >
              Remove all grids
            </button>
            <button
              onClick={handleApply}
              disabled={!gridConfig.module}
              className={clsx(
                'px-6 py-2 rounded-md text-sm font-medium transition-colors',
                gridConfig.module
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              )}
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default AddGridPanel
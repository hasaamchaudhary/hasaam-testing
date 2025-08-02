import React, { useState } from 'react'
import { Search, Database, Settings, ChevronDown } from 'lucide-react'
import clsx from 'clsx'

const Sidebar = ({ dataSources, selectedDataSource, onDataSourceSelect }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedSections, setExpandedSections] = useState({
    custom: true,
    module: true
  })

  const filteredDataSources = dataSources.filter(source =>
    source.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const customViews = filteredDataSources.filter(source => source.type === 'custom')
  const moduleViews = filteredDataSources.filter(source => source.type === 'module')

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  return (
    <div className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-white font-semibold">View</h1>
          <button className="text-gray-400 hover:text-white">
            <Settings size={18} />
          </button>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-gray-300 mb-4">
          <span>Select data source</span>
          <Settings size={16} />
          <Database size={16} />
        </div>
      </div>

      {/* Search */}
      <div className="p-4 border-b border-gray-700">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Find..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Data Sources */}
      <div className="flex-1 overflow-y-auto">
        {/* Custom Views */}
        <div className="p-4">
          <button
            onClick={() => toggleSection('custom')}
            className="flex items-center gap-2 text-gray-300 hover:text-white mb-2 w-full text-left"
          >
            <ChevronDown 
              size={16} 
              className={clsx(
                'transform transition-transform',
                !expandedSections.custom && '-rotate-90'
              )}
            />
            <span className="text-sm font-medium">Custom views</span>
          </button>
          
          {expandedSections.custom && (
            <div className="ml-4 space-y-1">
              {customViews.map((source) => (
                <div
                  key={source.id}
                  onClick={() => onDataSourceSelect(source)}
                  className={clsx(
                    'sidebar-item',
                    selectedDataSource?.id === source.id
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  )}
                >
                  <Database size={16} />
                  <span>{source.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Module Views */}
        <div className="p-4">
          <button
            onClick={() => toggleSection('module')}
            className="flex items-center gap-2 text-gray-300 hover:text-white mb-2 w-full text-left"
          >
            <ChevronDown 
              size={16} 
              className={clsx(
                'transform transition-transform',
                !expandedSections.module && '-rotate-90'
              )}
            />
            <span className="text-sm font-medium">Module views</span>
          </button>
          
          {expandedSections.module && (
            <div className="ml-4 space-y-1">
              {moduleViews.map((source) => (
                <div
                  key={source.id}
                  onClick={() => onDataSourceSelect(source)}
                  className={clsx(
                    'sidebar-item',
                    selectedDataSource?.id === source.id
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  )}
                >
                  <Database size={16} />
                  <span>{source.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Sidebar
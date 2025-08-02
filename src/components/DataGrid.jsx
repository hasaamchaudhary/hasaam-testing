import React from 'react'
import { Plus, Filter, ArrowUpDown, Eye, MoreHorizontal, Grid3X3, List } from 'lucide-react'

const DataGrid = ({ dataSource, data, onAddGrid, grids }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex-1 bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-medium text-gray-600 mb-2">No data available</h2>
          <p className="text-gray-500">This data source doesn't contain any data yet.</p>
        </div>
      </div>
    )
  }

  const columns = Object.keys(data[0]).filter(key => key !== 'id')

  return (
    <div className="flex-1 bg-white flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-900">
              {dataSource.name}
            </h1>
            <select className="px-3 py-1 border border-gray-300 rounded-md text-sm">
              <option>FY23</option>
              <option>FY22</option>
              <option>FY21</option>
            </select>
          </div>
          
          <button
            onClick={onAddGrid}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
          >
            <Plus size={16} />
            Add grids
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
              <Plus size={16} />
              Add grids
            </button>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-md">
              <Filter size={16} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-md">
              <ArrowUpDown size={16} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-md">
              <Eye size={16} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-md">
              <MoreHorizontal size={16} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-md">
              <Grid3X3 size={16} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-md">
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="flex-1 overflow-auto">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map(column => (
                <th key={column} className="capitalize">
                  {column.replace(/([A-Z])/g, ' $1').trim()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((row, index) => (
              <tr key={row.id || index} className="hover:bg-gray-50">
                {columns.map(column => (
                  <td key={column}>
                    {column === 'colour' || column === 'color' ? (
                      <div className="flex items-center gap-2">
                        <div 
                          className={`w-3 h-3 rounded-full ${
                            row[column]?.toLowerCase() === 'red' ? 'bg-red-500' :
                            row[column]?.toLowerCase() === 'blue' ? 'bg-blue-500' :
                            'bg-gray-400'
                          }`}
                        />
                        {row[column]}
                      </div>
                    ) : (
                      row[column]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Showing {data.length} entries</span>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700">
            Update
          </button>
        </div>
      </div>
    </div>
  )
}

export default DataGrid
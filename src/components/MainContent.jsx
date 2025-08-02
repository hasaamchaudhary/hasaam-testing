import React from 'react'
import EmptyState from './EmptyState'
import DataGrid from './DataGrid'

const MainContent = ({ selectedDataSource, data, onAddGrid, grids }) => {
  if (!selectedDataSource) {
    return <EmptyState />
  }

  return (
    <div className="flex-1 bg-white">
      <DataGrid 
        dataSource={selectedDataSource}
        data={data}
        onAddGrid={onAddGrid}
        grids={grids}
      />
    </div>
  )
}

export default MainContent
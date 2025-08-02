import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import AddGridPanel from './components/AddGridPanel'

const dataSources = [
  { id: 'rev', name: 'REV', type: 'custom' },
  { id: 'rev01', name: 'REV01', type: 'custom' },
  { id: 'rev02', name: 'REV02', type: 'custom' },
  { id: 'supply-chain', name: 'Supply Chain Example', type: 'module' },
  { id: 'sku-forecast', name: 'SKU Forecast Module', type: 'module' }
]

const sampleData = {
  'supply-chain': [
    { id: 1, product: 'Product A', description: 'FUTURA SRL - 546753', colour: 'Red', modelNo: '528138' },
    { id: 2, product: 'Product B', description: 'ROMAN STYLE SPA -', colour: 'Red', modelNo: '723874' },
    { id: 3, product: 'Product C', description: 'FUTURA SRL - 546753', colour: 'Red', modelNo: '434382' },
    { id: 4, product: 'Product D', description: 'ROMAN STYLE SPA - 145982', colour: 'Red', modelNo: '17652' },
    { id: 5, product: 'Product E', description: 'FUTURA SRL - 546753', colour: 'Red', modelNo: '345987' },
    { id: 6, product: 'Product F', description: 'ROMAN STYLE SPA - 145982', colour: 'Blue', modelNo: '892367' }
  ],
  'sku-forecast': [
    { id: 1, sku: 'SKU001', forecast: '1500', category: 'Electronics', region: 'North' },
    { id: 2, sku: 'SKU002', forecast: '2300', category: 'Clothing', region: 'South' },
    { id: 3, sku: 'SKU003', forecast: '890', category: 'Home', region: 'East' }
  ]
}

function App() {
  const [selectedDataSource, setSelectedDataSource] = useState(null)
  const [isAddGridPanelOpen, setIsAddGridPanelOpen] = useState(false)
  const [grids, setGrids] = useState([])

  const handleDataSourceSelect = (dataSource) => {
    setSelectedDataSource(dataSource)
  }

  const handleAddGrid = () => {
    setIsAddGridPanelOpen(true)
  }

  const handleCloseAddGridPanel = () => {
    setIsAddGridPanelOpen(false)
  }

  const handleCreateGrid = (gridConfig) => {
    const newGrid = {
      id: Date.now(),
      ...gridConfig
    }
    setGrids([...grids, newGrid])
    setIsAddGridPanelOpen(false)
  }

  return (
    <div className="flex h-screen bg-gray-900">
      {/* Left Sidebar */}
      <Sidebar 
        dataSources={dataSources}
        selectedDataSource={selectedDataSource}
        onDataSourceSelect={handleDataSourceSelect}
      />
      
      {/* Main Content */}
      <div className="flex-1 flex">
        <MainContent 
          selectedDataSource={selectedDataSource}
          data={selectedDataSource ? sampleData[selectedDataSource.id] : null}
          onAddGrid={handleAddGrid}
          grids={grids}
        />
        
        {/* Add Grid Panel */}
        <AddGridPanel 
          isOpen={isAddGridPanelOpen}
          onClose={handleCloseAddGridPanel}
          onCreateGrid={handleCreateGrid}
          dataSources={dataSources}
        />
      </div>
    </div>
  )
}

export default App
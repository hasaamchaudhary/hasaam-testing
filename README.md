# Grid Builder Application

A modern React application for building and managing data grids with multiple data sources. Users can select from various data sources in the left sidebar and configure additional grids through a sliding panel interface.

## Features

- **Data Source Selection**: Choose from custom views and module views in the left sidebar
- **Empty State**: Beautiful illustration when no data source is selected
- **Data Grid Display**: Tabular view of selected data with interactive toolbar
- **Grid Configuration**: Add additional grids through a sliding panel interface
- **Responsive Design**: Modern UI with dark sidebar and clean data presentation
- **Search Functionality**: Filter data sources by name
- **Interactive Elements**: Hover effects, transitions, and smooth animations

## Technology Stack

- **React 18** - Frontend framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Modern icon library
- **clsx** - Utility for constructing className strings

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd grid-builder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx          # Left sidebar with data sources
│   ├── MainContent.jsx      # Main content area wrapper
│   ├── EmptyState.jsx       # Empty state illustration
│   ├── DataGrid.jsx         # Data table with toolbar
│   └── AddGridPanel.jsx     # Right sliding panel for grid config
├── App.jsx                  # Main application component
├── main.jsx                 # React entry point
└── index.css               # Global styles and Tailwind imports
```

## Data Sources

The application includes sample data sources:

### Custom Views
- REV
- REV01
- REV02

### Module Views
- Supply Chain Example (with sample product data)
- SKU Forecast Module (with sample forecast data)

## Usage

1. **Select a Data Source**: Click on any item in the left sidebar to view its data
2. **Add Grids**: Click the "Add grids" button to open the configuration panel
3. **Configure Grid**: Select a module and dimension in the right panel
4. **Apply Changes**: Click "Apply" to create the grid configuration

## Customization

### Adding New Data Sources

Edit the `dataSources` array in `App.jsx`:

```javascript
const dataSources = [
  { id: 'new-source', name: 'New Source', type: 'module' },
  // ... existing sources
]
```

### Adding Sample Data

Add data to the `sampleData` object in `App.jsx`:

```javascript
const sampleData = {
  'new-source': [
    { id: 1, column1: 'value1', column2: 'value2' },
    // ... more data
  ]
}
```

### Styling

The application uses Tailwind CSS. Customize colors and styling by modifying:
- `tailwind.config.js` for theme configuration
- `src/index.css` for custom component styles

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
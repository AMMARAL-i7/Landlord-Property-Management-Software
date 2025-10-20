import { Link } from 'react-router-dom'

const PropertiesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Properties</h1>
          <p className="text-gray-600 mt-2">Manage your property portfolio</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="card hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold">Sunset Apartments</h3>
              <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                Active
              </span>
            </div>
            <p className="text-gray-600 mb-4">123 Main Street, Los Angeles, CA</p>
            <div className="flex justify-between text-sm text-gray-500 mb-4">
              <span>12 units</span>
              <span>85% occupied</span>
            </div>
            <div className="flex space-x-2">
              <Link to="/properties/1" className="btn-primary text-sm px-4 py-2">
                View Details
              </Link>
              <button className="btn-secondary text-sm px-4 py-2">
                Edit
              </button>
            </div>
          </div>
          
          <div className="card hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold">Downtown Condo</h3>
              <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                Active
              </span>
            </div>
            <p className="text-gray-600 mb-4">456 Oak Avenue, New York, NY</p>
            <div className="flex justify-between text-sm text-gray-500 mb-4">
              <span>8 units</span>
              <span>100% occupied</span>
            </div>
            <div className="flex space-x-2">
              <Link to="/properties/2" className="btn-primary text-sm px-4 py-2">
                View Details
              </Link>
              <button className="btn-secondary text-sm px-4 py-2">
                Edit
              </button>
            </div>
          </div>
          
          <div className="card border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-center p-8 hover:border-primary-300 transition-colors">
            <div className="text-4xl mb-4">+</div>
            <h3 className="text-xl font-semibold mb-2">Add New Property</h3>
            <p className="text-gray-600 mb-4">Add a new property to your portfolio</p>
            <button className="btn-primary">
              Add Property
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertiesPage
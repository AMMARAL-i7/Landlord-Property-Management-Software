import { Link } from 'react-router-dom'

const MaintenancePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Maintenance</h1>
          <p className="text-gray-600 mt-2">Track and manage maintenance requests</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-600">Open Requests</p>
                <p className="text-2xl font-bold text-red-600">3</p>
              </div>
              <div className="text-2xl">🔧</div>
            </div>
          </div>
          <div className="card">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-yellow-600">2</p>
              </div>
              <div className="text-2xl">🛠️</div>
            </div>
          </div>
          <div className="card">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">12</p>
              </div>
              <div className="text-2xl">✅</div>
            </div>
          </div>
          <div className="card">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-600">Avg. Response</p>
                <p className="text-2xl font-bold text-primary-600">2.5h</p>
              </div>
              <div className="text-2xl">⏱️</div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold">Maintenance Requests</h2>
              <p className="text-gray-600">Recent maintenance issues and repairs</p>
            </div>
            <button className="btn-primary mt-4 md:mt-0">
              New Request
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex items-center mb-2">
                    <h3 className="font-medium">Leaky Faucet</h3>
                    <span className="ml-2 bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      High
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Kitchen sink is leaking in unit 3B</p>
                  <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                    <span>Sunset Apartments</span>
                    <span>•</span>
                    <span>John Doe</span>
                    <span>•</span>
                    <span>Submitted: Oct 10, 2024</span>
                  </div>
                </div>
                <div className="mt-4 md:mt-0 flex items-center space-x-2">
                  <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    Open
                  </span>
                  <Link to="/maintenance/1" className="text-primary-600 hover:text-primary-800 text-sm">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex items-center mb-2">
                    <h3 className="font-medium">AC Not Cooling</h3>
                    <span className="ml-2 bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      Medium
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Air conditioning not working in living room</p>
                  <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                    <span>Downtown Condo</span>
                    <span>•</span>
                    <span>Sarah Johnson</span>
                    <span>•</span>
                    <span>Submitted: Oct 9, 2024</span>
                  </div>
                </div>
                <div className="mt-4 md:mt-0 flex items-center space-x-2">
                  <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    In Progress
                  </span>
                  <Link to="/maintenance/2" className="text-primary-600 hover:text-primary-800 text-sm">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MaintenancePage
import { Link } from 'react-router-dom'

const LeasesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Leases</h1>
          <p className="text-gray-600 mt-2">Manage rental agreements and contracts</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card text-center">
            <div className="text-3xl mb-2">📝</div>
            <h3 className="text-xl font-semibold mb-1">Active Leases</h3>
            <p className="text-3xl font-bold text-primary-600">7</p>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-2">⏰</div>
            <h3 className="text-xl font-semibold mb-1">Expiring Soon</h3>
            <p className="text-3xl font-bold text-yellow-600">2</p>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-2">📋</div>
            <h3 className="text-xl font-semibold mb-1">Draft Leases</h3>
            <p className="text-3xl font-bold text-gray-600">1</p>
          </div>
        </div>
        
        <div className="card">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold">Lease Agreements</h2>
              <p className="text-gray-600">Manage all rental contracts</p>
            </div>
            <button className="btn-primary mt-4 md:mt-0">
              Create New Lease
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-600 border-b border-gray-200">
                  <th className="pb-3">Tenant</th>
                  <th className="pb-3">Property</th>
                  <th className="pb-3">Start Date</th>
                  <th className="pb-3">End Date</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4">
                    <p className="font-medium">John Doe</p>
                    <p className="text-sm text-gray-600">john@example.com</p>
                  </td>
                  <td className="py-4">
                    <p>Sunset Apartments</p>
                    <p className="text-sm text-gray-600">Unit 3B</p>
                  </td>
                  <td className="py-4">Jan 1, 2024</td>
                  <td className="py-4">Dec 31, 2024</td>
                  <td className="py-4">
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      Active
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <Link to="/leases/1" className="text-primary-600 hover:text-primary-800">
                        View
                      </Link>
                      <button className="text-gray-600 hover:text-gray-900">
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4">
                    <p className="font-medium">Sarah Johnson</p>
                    <p className="text-sm text-gray-600">sarah@example.com</p>
                  </td>
                  <td className="py-4">
                    <p>Downtown Condo</p>
                    <p className="text-sm text-gray-600">Unit 5A</p>
                  </td>
                  <td className="py-4">Mar 15, 2024</td>
                  <td className="py-4">Mar 14, 2025</td>
                  <td className="py-4">
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      Active
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <Link to="/leases/2" className="text-primary-600 hover:text-primary-800">
                        View
                      </Link>
                      <button className="text-gray-600 hover:text-gray-900">
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LeasesPage
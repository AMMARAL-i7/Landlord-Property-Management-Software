import { Link } from 'react-router-dom'

const TenantsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Tenants</h1>
          <p className="text-gray-600 mt-2">Manage your tenants and rental agreements</p>
        </div>
        
        <div className="card">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold">Tenant List</h2>
              <p className="text-gray-600">7 active tenants</p>
            </div>
            <button className="btn-primary mt-4 md:mt-0">
              Add New Tenant
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-600 border-b border-gray-200">
                  <th className="pb-3">Tenant</th>
                  <th className="pb-3">Property</th>
                  <th className="pb-3">Lease Status</th>
                  <th className="pb-3">Next Payment</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium mr-3">
                        JD
                      </div>
                      <div>
                        <p className="font-medium">John Doe</p>
                        <p className="text-sm text-gray-600">john@example.com</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <p>Sunset Apartments</p>
                    <p className="text-sm text-gray-600">Unit 3B</p>
                  </td>
                  <td className="py-4">
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      Active
                    </span>
                  </td>
                  <td className="py-4">
                    <p>$1,200</p>
                    <p className="text-sm text-gray-600">Due in 5 days</p>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <Link to="/tenants/1" className="text-primary-600 hover:text-primary-800">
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
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-purple-500 flex items-center justify-center text-white font-medium mr-3">
                        SJ
                      </div>
                      <div>
                        <p className="font-medium">Sarah Johnson</p>
                        <p className="text-sm text-gray-600">sarah@example.com</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <p>Downtown Condo</p>
                    <p className="text-sm text-gray-600">Unit 5A</p>
                  </td>
                  <td className="py-4">
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      Active
                    </span>
                  </td>
                  <td className="py-4">
                    <p>$1,800</p>
                    <p className="text-sm text-gray-600">Due in 12 days</p>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <Link to="/tenants/2" className="text-primary-600 hover:text-primary-800">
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

export default TenantsPage
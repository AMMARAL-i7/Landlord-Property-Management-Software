import { Link } from 'react-router-dom'

const PaymentsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Payments</h1>
          <p className="text-gray-600 mt-2">Track rent payments and financial records</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-600">Total Received</p>
                <p className="text-2xl font-bold text-green-600">$12,400</p>
              </div>
              <div className="text-2xl">💰</div>
            </div>
          </div>
          <div className="card">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">$3,200</p>
              </div>
              <div className="text-2xl">⏳</div>
            </div>
          </div>
          <div className="card">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-600">Overdue</p>
                <p className="text-2xl font-bold text-red-600">$800</p>
              </div>
              <div className="text-2xl">⚠️</div>
            </div>
          </div>
          <div className="card">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-600">This Month</p>
                <p className="text-2xl font-bold text-primary-600">$4,200</p>
              </div>
              <div className="text-2xl">📅</div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold">Payment History</h2>
              <p className="text-gray-600">Recent rent payments and transactions</p>
            </div>
            <button className="btn-primary mt-4 md:mt-0">
              Record Payment
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-600 border-b border-gray-200">
                  <th className="pb-3">Tenant</th>
                  <th className="pb-3">Property</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Method</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4">
                    <p className="font-medium">John Doe</p>
                    <p className="text-sm text-gray-600">Unit 3B</p>
                  </td>
                  <td className="py-4">Sunset Apartments</td>
                  <td className="py-4 font-medium">$1,200</td>
                  <td className="py-4">Oct 5, 2024</td>
                  <td className="py-4">Bank Transfer</td>
                  <td className="py-4">
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      Completed
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <Link to="/payments/1" className="text-primary-600 hover:text-primary-800">
                        View
                      </Link>
                      <button className="text-gray-600 hover:text-gray-900">
                        Receipt
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4">
                    <p className="font-medium">Sarah Johnson</p>
                    <p className="text-sm text-gray-600">Unit 5A</p>
                  </td>
                  <td className="py-4">Downtown Condo</td>
                  <td className="py-4 font-medium">$1,800</td>
                  <td className="py-4">Oct 3, 2024</td>
                  <td className="py-4">Credit Card</td>
                  <td className="py-4">
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      Completed
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <Link to="/payments/2" className="text-primary-600 hover:text-primary-800">
                        View
                      </Link>
                      <button className="text-gray-600 hover:text-gray-900">
                        Receipt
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

export default PaymentsPage
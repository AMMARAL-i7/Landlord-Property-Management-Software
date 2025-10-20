import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const DashboardPage = () => {
  const user = useSelector(state => state.auth.user)

  // Mock data for demonstration
  const stats = {
    properties: 3,
    activeLeases: 7,
    revenue: 4200,
    maintenance: 2
  }

  const recentActivity = [
    { id: 1, action: 'New lease signed', property: 'Sunset Apartments', time: '2 hours ago', type: 'success' },
    { id: 2, action: 'Rent payment received', property: 'Downtown Condo', time: '1 day ago', type: 'success' },
    { id: 3, action: 'Maintenance request', property: 'Garden Villas', time: '2 days ago', type: 'warning' },
    { id: 4, action: 'Property added', property: 'Lakeview Complex', time: '3 days ago', type: 'info' }
  ]

  const quickActions = [
    { id: 1, title: 'Add Property', icon: '🏢', color: 'bg-blue-500', link: '/properties' },
    { id: 2, title: 'Create Lease', icon: '📝', color: 'bg-green-500', link: '/leases' },
    { id: 3, title: 'Add Tenant', icon: '👤', color: 'bg-purple-500', link: '/tenants' },
    { id: 4, title: 'Record Payment', icon: '💰', color: 'bg-yellow-500', link: '/payments' }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, <span className="text-primary-600">{user?.firstName}!</span>
            </h1>
            <p className="text-gray-600">Here's what's happening with your properties today</p>
          </div>
          <div className="mt-4 md:mt-0">
            <button className="btn-primary flex items-center gap-2">
              <span>+</span> Add New Property
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Properties</p>
                <p className="text-3xl font-bold text-primary-600">{stats.properties}</p>
              </div>
              <div className="text-3xl">🏢</div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Link to="/properties" className="text-primary-600 hover:text-primary-800 text-sm font-medium flex items-center gap-1">
                View all <span>→</span>
              </Link>
            </div>
          </div>
          
          <div className="card hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Active Leases</p>
                <p className="text-3xl font-bold text-primary-600">{stats.activeLeases}</p>
              </div>
              <div className="text-3xl">📝</div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Link to="/leases" className="text-primary-600 hover:text-primary-800 text-sm font-medium flex items-center gap-1">
                View all <span>→</span>
              </Link>
            </div>
          </div>
          
          <div className="card hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Revenue This Month</p>
                <p className="text-3xl font-bold text-primary-600">${stats.revenue}</p>
              </div>
              <div className="text-3xl">💰</div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Link to="/payments" className="text-primary-600 hover:text-primary-800 text-sm font-medium flex items-center gap-1">
                View details <span>→</span>
              </Link>
            </div>
          </div>
          
          <div className="card hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Maintenance</p>
                <p className="text-3xl font-bold text-primary-600">{stats.maintenance}</p>
              </div>
              <div className="text-3xl">🔧</div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Link to="/maintenance" className="text-primary-600 hover:text-primary-800 text-sm font-medium flex items-center gap-1">
                View requests <span>→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <div className="card mb-8">
              <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-4">
                {quickActions.map(action => (
                  <Link 
                    key={action.id}
                    to={action.link}
                    className={`${action.color} text-white rounded-lg p-4 text-center hover:opacity-90 transition-opacity`}
                  >
                    <div className="text-2xl mb-2">{action.icon}</div>
                    <div className="text-sm font-medium">{action.title}</div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Upcoming Tasks */}
            <div className="card">
              <h2 className="text-xl font-bold mb-6">Upcoming Tasks</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="text-yellow-500 mt-1">⚠️</div>
                  <div>
                    <p className="font-medium">Lease renewal due</p>
                    <p className="text-sm text-gray-600">Sunset Apartments - 3 days</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-blue-500 mt-1">📅</div>
                  <div>
                    <p className="font-medium">Property inspection</p>
                    <p className="text-sm text-gray-600">Downtown Condo - 1 week</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Recent Activity</h2>
                <Link to="/activity" className="text-primary-600 hover:text-primary-800 text-sm font-medium">
                  View all
                </Link>
              </div>
              
              <div className="space-y-4">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-start gap-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === 'success' ? 'bg-green-100 text-green-600' :
                      activity.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {activity.type === 'success' ? '✅' : activity.type === 'warning' ? '⚠️' : 'ℹ️'}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{activity.action}</p>
                      <p className="text-sm text-gray-600">{activity.property}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600">
                      <span>⋯</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Property Overview */}
            <div className="card mt-8">
              <h2 className="text-xl font-bold mb-6">Property Overview</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-gray-600 border-b border-gray-200">
                      <th className="pb-3">Property</th>
                      <th className="pb-3">Units</th>
                      <th className="pb-3">Occupancy</th>
                      <th className="pb-3 text-right">Monthly Rent</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4">
                        <div>
                          <p className="font-medium">Sunset Apartments</p>
                          <p className="text-sm text-gray-600">Los Angeles, CA</p>
                        </div>
                      </td>
                      <td className="py-4">12</td>
                      <td className="py-4">
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{width: '85%'}}></div>
                          </div>
                          <span>85%</span>
                        </div>
                      </td>
                      <td className="py-4 text-right">$18,400</td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4">
                        <div>
                          <p className="font-medium">Downtown Condo</p>
                          <p className="text-sm text-gray-600">New York, NY</p>
                        </div>
                      </td>
                      <td className="py-4">8</td>
                      <td className="py-4">
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{width: '100%'}}></div>
                          </div>
                          <span>100%</span>
                        </div>
                      </td>
                      <td className="py-4 text-right">$12,800</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-6 text-center">
                <Link to="/properties" className="text-primary-600 hover:text-primary-800 font-medium flex items-center justify-center gap-1">
                  View all properties <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage

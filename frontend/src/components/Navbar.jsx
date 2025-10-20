import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../redux/slices/authSlice'
import { selectIsAuthenticated, selectCurrentUser } from '../redux/slices/authSlice'

const Navbar = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const user = useSelector(selectCurrentUser)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)

  const handleLogout = () => {
    dispatch(logout())
    setIsProfileMenuOpen(false)
    navigate('/login')
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const toggleProfileMenu = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen)
  }

  // Navigation items for authenticated users
  const authNavItems = [
    { name: 'Dashboard', path: '/dashboard', icon: '📊' },
    { name: 'Properties', path: '/properties', icon: '🏢' },
    { name: 'Tenants', path: '/tenants', icon: '👤' },
    { name: 'Leases', path: '/leases', icon: '📝' },
    { name: 'Payments', path: '/payments', icon: '💰' },
    { name: 'Maintenance', path: '/maintenance', icon: '🔧' },
  ]

  // Navigation items for public users
  const publicNavItems = [
    { name: 'Home', path: '/', icon: '🏠' },
    { name: 'Features', path: '/#features', icon: '⭐' },
    { name: 'Pricing', path: '/#pricing', icon: '💵' },
  ]

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-primary-600 flex items-center">
                <span className="mr-2">🏠</span>
                <span>Rentify</span>
              </span>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              {isAuthenticated ? (
                <>
                  {authNavItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 hover:text-primary-600 transition-colors"
                    >
                      <span className="mr-1">{item.icon}</span>
                      {item.name}
                    </Link>
                  ))}
                </>
              ) : (
                <>
                  {publicNavItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 hover:text-primary-600 transition-colors"
                    >
                      <span className="mr-1">{item.icon}</span>
                      {item.name}
                    </Link>
                  ))}
                </>
              )}
            </div>
          </div>

          {/* Right side - Auth buttons or user menu */}
          <div className="flex items-center">
            {isAuthenticated ? (
              // Authenticated user menu
              <div className="ml-3 relative">
                <div className="flex items-center space-x-4">
                  {/* Notifications */}
                  <button className="p-1 rounded-full text-gray-600 hover:text-gray-900 focus:outline-none">
                    <span className="sr-only">View notifications</span>
                    <span className="relative inline-block">
                      <span>🔔</span>
                      <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400"></span>
                    </span>
                  </button>
                  
                  {/* Profile dropdown */}
                  <div className="relative">
                    <button
                      onClick={toggleProfileMenu}
                      className="flex text-sm rounded-full focus:outline-none"
                      id="user-menu"
                      aria-haspopup="true"
                    >
                      <span className="sr-only">Open user menu</span>
                      <div className="h-8 w-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-medium">
                        {user?.firstName?.charAt(0) || 'U'}
                      </div>
                    </button>
                    
                    {/* Profile dropdown menu */}
                    {isProfileMenuOpen && (
                      <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                        <div className="px-4 py-2 border-b border-gray-200">
                          <p className="text-sm font-medium text-gray-900">{user?.firstName} {user?.lastName}</p>
                          <p className="text-xs text-gray-500">{user?.email}</p>
                          <p className="text-xs text-gray-500 capitalize mt-1">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                              user?.role === 'landlord' 
                                ? 'bg-purple-100 text-purple-800' 
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                              {user?.role === 'landlord' ? '🏢 Landlord' : '👤 Tenant'}
                            </span>
                          </p>
                        </div>
                        <Link
                          to="/profile"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={() => setIsProfileMenuOpen(false)}
                        >
                          Your Profile
                        </Link>
                        <Link
                          to="/settings"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={() => setIsProfileMenuOpen(false)}
                        >
                          Settings
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Sign out
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              // Public auth buttons
              <div className="hidden md:flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="btn-primary text-sm px-4 py-2"
                >
                  Get started
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={toggleMobileMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
              >
                <span className="sr-only">Open main menu</span>
                {isMobileMenuOpen ? (
                  <span className="text-2xl">✕</span>
                ) : (
                  <span className="text-2xl">☰</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="pt-2 pb-3 space-y-1">
            {isAuthenticated ? (
              <>
                {authNavItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className="flex items-center pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-900 hover:bg-gray-50 hover:border-gray-300"
                    onClick={toggleMobileMenu}
                  >
                    <span className="mr-2">{item.icon}</span>
                    {item.name}
                  </Link>
                ))}
              </>
            ) : (
              <>
                {publicNavItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className="flex items-center pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-900 hover:bg-gray-50 hover:border-gray-300"
                    onClick={toggleMobileMenu}
                  >
                    <span className="mr-2">{item.icon}</span>
                    {item.name}
                  </Link>
                ))}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <Link
                    to="/login"
                    className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-900 hover:bg-gray-50 hover:border-gray-300"
                    onClick={toggleMobileMenu}
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/register"
                    className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-900 hover:bg-gray-50 hover:border-gray-300"
                    onClick={toggleMobileMenu}
                  >
                    Get started
                  </Link>
                </div>
              </>
            )}
          </div>
          
          {isAuthenticated && (
            <div className="pt-4 pb-3 border-t border-gray-200">
              <div className="flex items-center px-4">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-medium">
                    {user?.firstName?.charAt(0) || 'U'}
                  </div>
                </div>
                <div className="ml-3">
                  <div className="text-base font-medium text-gray-900">{user?.firstName} {user?.lastName}</div>
                  <div className="text-sm font-medium text-gray-500">{user?.email}</div>
                </div>
              </div>
              <div className="mt-3 space-y-1">
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-100"
                  onClick={toggleMobileMenu}
                >
                  Your Profile
                </Link>
                <Link
                  to="/settings"
                  className="block px-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-100"
                  onClick={toggleMobileMenu}
                >
                  Settings
                </Link>
                <button
                  onClick={() => {
                    handleLogout()
                    toggleMobileMenu()
                  }}
                  className="block w-full text-left px-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-100"
                >
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}

export default Navbar
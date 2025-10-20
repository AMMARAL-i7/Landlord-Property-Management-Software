import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary-600 flex items-center gap-2">
              <span className="text-3xl">🏠</span>
              Rentify
            </h1>
          </div>
          <div className="flex gap-4">
            <Link to="/login" className="btn-secondary hover:scale-105 transition-transform">
              Login
            </Link>
            <Link to="/register" className="btn-primary hover:scale-105 transition-transform">
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-6 py-12 md:py-20">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Smart Property Management Made Simple
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Manage properties, tenants, leases, and rent collection all in one powerful platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/register" className="btn-primary text-lg px-8 py-3 hover:scale-105 transition-transform">
              Start Free Trial
            </Link>
            <button className="btn-secondary text-lg px-8 py-3 hover:scale-105 transition-transform flex items-center gap-2">
              <span>▶</span> Watch Demo
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 md:mt-20 grid md:grid-cols-3 gap-8">
          <div className="card text-center hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
            <div className="text-4xl mb-4">🏢</div>
            <h3 className="text-xl font-semibold mb-2">Property Management</h3>
            <p className="text-gray-600 mb-4">
              List and manage multiple properties and units with ease
            </p>
            <ul className="text-left text-sm text-gray-600 space-y-1">
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>Add and organize properties</span>
              </li>
              <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">✓</span>
                <span>Track unit availability</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>View property details</span>
              </li>
            </ul>
          </div>
          
          <div className="card text-center hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-2">Rent Collection</h3>
            <p className="text-gray-600 mb-4">
              Automated rent collection with online payment integration
            </p>
            <ul className="text-left text-sm text-gray-600 space-y-1">
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>Online payments</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>Payment tracking</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>Late fee calculation</span>
              </li>
            </ul>
          </div>
          
          <div className="card text-center hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
            <div className="text-4xl mb-4">🔧</div>
            <h3 className="text-xl font-semibold mb-2">Maintenance Tracking</h3>
            <p className="text-gray-600 mb-4">
              Track and manage maintenance requests efficiently
            </p>
            <ul className="text-left text-sm text-gray-600 space-y-1">
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>Tenant requests</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>Status tracking</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>Cost management</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-20 bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">What Our Users Say</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-primary-50 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">JD</div>
                <div className="ml-4">
                  <h4 className="font-semibold">John Doe</h4>
                  <p className="text-sm text-gray-600">Property Manager</p>
                </div>
              </div>
              <p className="text-gray-700 italic">"Rentify has completely transformed how I manage my properties. The automation features save me hours every week!"</p>
            </div>
            <div className="bg-primary-50 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">SJ</div>
                <div className="ml-4">
                  <h4 className="font-semibold">Sarah Johnson</h4>
                  <p className="text-sm text-gray-600">Landlord</p>
                </div>
              </div>
              <p className="text-gray-700 italic">"The tenant screening and rent collection features are game-changers. I've reduced my vacancy rate by 30%!"</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Simplify Your Property Management?</h3>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Join thousands of landlords and property managers who trust Rentify</p>
          <Link to="/register" className="btn-secondary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3 font-bold">
            Start Your Free Trial
          </Link>
          <p className="mt-4 text-primary-200">No credit card required • 14-day free trial</p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 mt-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="text-2xl">🏠</span>
                Rentify
              </h4>
              <p className="text-gray-400">Smart property management for modern landlords</p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Product</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Resources</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Company</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Rentify. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default HomePage

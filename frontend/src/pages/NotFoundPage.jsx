import { Link } from 'react-router-dom'

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        <div className="text-9xl font-bold text-primary-600 mb-4 animate-bounce">404</div>
        <h2 className="text-3xl font-semibold text-gray-800 mt-4 mb-4">Page Not Found</h2>
        <p className="text-gray-600 mt-2 mb-8 text-lg max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link to="/" className="btn-primary px-8 py-3 text-lg flex items-center gap-2">
            <span>🏠</span>
            <span>Go Home</span>
          </Link>
          <Link to="/dashboard" className="btn-secondary px-8 py-3 text-lg flex items-center gap-2">
            <span>📊</span>
            <span>Dashboard</span>
          </Link>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto">
          <h3 className="text-xl font-bold mb-4 text-gray-800">Need Help?</h3>
          <p className="text-gray-600 mb-6">
            If you think this is a mistake, please contact our support team.
          </p>
          <Link to="/support" className="text-primary-600 hover:text-primary-800 font-medium flex items-center justify-center gap-1">
            <span>📞</span>
            <span>Contact Support</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage

import { Link } from 'react-router-dom'

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <nav className="p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">MyBank</h1>
        <div>
          <Link to="/login" className="mr-4">Login</Link>
          <Link to="/signup" className="px-4 py-2 rounded">
            Sign Up
          </Link>
        </div>
      </nav>

      <div className="text-center mt-32">
        <h1 className="text-5xl font-bold mb-6">Modern Banking</h1>
        <p className="text-xl mb-8">Secure, fast, and built for you.</p>

        <Link 
          to="/signup" 
          className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg mr-4"
        >
          Get Started
        </Link>

        {/* 💥 Test Sentry error button */}
        <button
          onClick={() => { throw new Error("This is your first error!"); }}
          className="bg-red-500 text-white px-6 py-3 rounded-lg text-lg mt-8"
        >
          Break the World
        </button>
      </div>
    </div>
  )
}

export default LandingPage

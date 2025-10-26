import { Link } from 'react-router-dom';
import { FaBook, FaUsers, FaExchangeAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Decentralized Book Exchange Network
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Connect with nearby readers, share books, and build your community. 
            Lend, swap, or give away books to promote reading and reduce waste.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!user && (
              <>
                <Link to="/register" className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100">
                  Get Started
                </Link>
                <Link to="/login" className="bg-transparent border-2 border-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600">
                  Login
                </Link>
              </>
            )}
            {user && (
              <Link to="/books" className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100">
                Browse Books
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-gray-50 hover:shadow-lg transition">
              <FaBook className="text-5xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-3">List Your Books</h3>
              <p className="text-gray-600">
                Add books from your collection with details, photos, and availability status
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-gray-50 hover:shadow-lg transition">
              <FaMapMarkerAlt className="text-5xl text-purple-600 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-3">Location-Based</h3>
              <p className="text-gray-600">
                Connect with readers in your area for easy book exchanges
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-gray-50 hover:shadow-lg transition">
              <FaUsers className="text-5xl text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-3">Build Community</h3>
              <p className="text-gray-600">
                Rate and review to build trust and expand your reading network
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-8">Benefits</h2>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">📚 Reduce Waste</h3>
                <p className="text-gray-600">Share books instead of buying new ones, reducing environmental impact</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">💰 Save Money</h3>
                <p className="text-gray-600">Access books through lending and swapping without purchasing</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">🌟 Build Connections</h3>
                <p className="text-gray-600">Meet fellow readers in your community and share your love of books</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

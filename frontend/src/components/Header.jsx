import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaBook, FaUser, FaSignOutAlt, FaHome, FaList, FaPlusCircle } from 'react-icons/fa';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold">
            <FaBook className="text-3xl" />
            <span>Book Exchange</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="flex items-center space-x-1 hover:text-gray-200">
              <FaHome />
              <span>Home</span>
            </Link>
            <Link to="/books" className="flex items-center space-x-1 hover:text-gray-200">
              <FaList />
              <span>Browse Books</span>
            </Link>
            {user && (
              <>
                <Link to="/add-book" className="flex items-center space-x-1 hover:text-gray-200">
                  <FaPlusCircle />
                  <span>Add Book</span>
                </Link>
                <Link to="/my-books" className="hover:text-gray-200">My Books</Link>
                <Link to="/exchanges" className="hover:text-gray-200">Exchanges</Link>
                <Link to="/profile" className="hover:text-gray-200">
                  <FaUser className="inline mr-1" />
                  {user.name}
                </Link>
                <button onClick={handleLogout} className="flex items-center space-x-1 hover:text-gray-200">
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </>
            )}
            {!user && (
              <>
                <Link to="/login" className="hover:text-gray-200">Login</Link>
                <Link to="/register" className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-100">
                  Sign Up
                </Link>
              </>
            )}
          </nav>

          {/* Mobile Menu */}
          <div className="md:hidden">
            {user ? (
              <div className="flex items-center space-x-2">
                <Link to="/profile">
                  <FaUser className="text-2xl" />
                </Link>
              </div>
            ) : (
              <Link to="/login" className="text-sm">Login</Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

import { Link } from 'react-router-dom';

const RouteTest = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Route Test Page</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link to="/" className="bg-blue-500 text-white p-4 rounded text-center hover:bg-blue-600">
          Home
        </Link>
        <Link to="/login" className="bg-green-500 text-white p-4 rounded text-center hover:bg-green-600">
          Login
        </Link>
        <Link to="/register" className="bg-purple-500 text-white p-4 rounded text-center hover:bg-purple-600">
          Register
        </Link>
        <Link to="/books" className="bg-orange-500 text-white p-4 rounded text-center hover:bg-orange-600">
          Browse Books
        </Link>
        <Link to="/add-book" className="bg-red-500 text-white p-4 rounded text-center hover:bg-red-600">
          Add Book
        </Link>
        <Link to="/profile" className="bg-indigo-500 text-white p-4 rounded text-center hover:bg-indigo-600">
          Profile
        </Link>
        <Link to="/my-books" className="bg-pink-500 text-white p-4 rounded text-center hover:bg-pink-600">
          My Books
        </Link>
        <Link to="/exchanges" className="bg-teal-500 text-white p-4 rounded text-center hover:bg-teal-600">
          Exchanges
        </Link>
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-gray-600">Click any button above to test routing</p>
      </div>
    </div>
  );
};

export default RouteTest;

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaBook, FaTrash, FaEdit } from 'react-icons/fa';

const API_URL = 'http://localhost:5000/api';

const MyBooks = () => {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get(`${API_URL}/books`);
      // Filter books owned by current user
      const myBooks = res.data.filter(book => book.owner._id === user?._id);
      setBooks(myBooks);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (bookId) => {
    if (!window.confirm('Are you sure you want to delete this book?')) return;

    try {
      await axios.delete(`${API_URL}/books/${bookId}`);
      setBooks(books.filter(book => book._id !== bookId));
      alert('Book deleted successfully');
    } catch (error) {
      alert('Failed to delete book');
    }
  };

  if (!user) {
    return <div className="text-center py-12">Please login to view your books</div>;
  }

  if (loading) return <div className="text-center py-12">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">My Books</h1>
        <Link
          to="/add-book"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Add New Book
        </Link>
      </div>

      {books.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <FaBook className="text-6xl text-gray-400 mx-auto mb-4" />
          <p className="text-xl text-gray-600 mb-4">You haven't added any books yet</p>
          <Link
            to="/add-book"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 inline-block"
          >
            Add Your First Book
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((book) => (
            <div key={book._id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                <FaBook className="text-6xl text-white opacity-50" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{book.title}</h3>
                <p className="text-gray-600 mb-2">by {book.author}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {book.genre.slice(0, 2).map((g, i) => (
                    <span key={i} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      {g}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded text-sm font-semibold ${
                    book.exchangeType === 'lend' ? 'bg-green-100 text-green-800' :
                    book.exchangeType === 'swap' ? 'bg-blue-100 text-blue-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {book.exchangeType}
                  </span>
                  <span className={`px-3 py-1 rounded text-sm ${
                    book.status === 'available' ? 'bg-green-100 text-green-800' :
                    book.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {book.status}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDelete(book._id)}
                    className="flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700 flex items-center justify-center"
                  >
                    <FaTrash className="mr-2" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBooks;

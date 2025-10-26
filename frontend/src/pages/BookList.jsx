import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaSearch, FaMapMarkerAlt, FaBook, FaStar } from 'react-icons/fa';

const API_URL = 'http://localhost:5000/api';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      console.log('Fetching books...');
      const res = await axios.get(`${API_URL}/books`);
      console.log('Books fetched successfully:', res.data.length);
      setBooks(res.data);
      setError(null);
    } catch (error) {
      console.error('Error fetching books:', error);
      setError('Failed to fetch books');
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Loading books...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-xl text-red-600 mb-4">{error}</p>
          <button 
            onClick={fetchBooks}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Browse Books</h1>
      
      {books.length === 0 ? (
        <div className="text-center py-16">
          <FaBook className="text-8xl text-gray-300 mx-auto mb-6" />
          <h3 className="text-2xl font-semibold text-gray-600 mb-2">No books found</h3>
          <p className="text-gray-500">Be the first to add a book to the exchange!</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">
              {books.length} {books.length === 1 ? 'Book' : 'Books'} Found
            </h2>
          </div>

          <div className="space-y-6">
            {books.map((book, index) => (
              <div
                key={book._id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
              >
                <div className="flex">
                  {/* Book Info Section */}
                  <div className="w-48 h-64 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center relative">
                    <div className="text-center">
                      <FaBook className="text-6xl text-blue-400 mb-4" />
                      <div className="text-blue-600 font-bold text-lg">
                        {book.genre?.[0]?.toUpperCase() || 'BOOK'}
                      </div>
                    </div>
                    
                    {/* Exchange Type Badge */}
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide backdrop-blur-sm ${
                        book.exchangeType === 'lend' ? 'bg-emerald-500 text-white' :
                        book.exchangeType === 'swap' ? 'bg-blue-500 text-white' :
                        'bg-purple-500 text-white'
                      }`}>
                        {book.exchangeType}
                      </span>
                    </div>

                    {/* Price Badge */}
                    {book.lendAmount && (
                      <div className="absolute bottom-4 left-4">
                        <span className="px-4 py-2 rounded-xl text-lg font-bold bg-white/95 text-emerald-600 shadow-lg">
                          ₹{book.lendAmount}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Book Details */}
                  <div className="flex-1 p-8">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                          {book.title}
                        </h3>
                        <p className="text-lg text-gray-600 mb-3">by {book.author}</p>
                        
                        {/* Genres */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {book.genre?.slice(0, 3).map((g, i) => (
                            <span key={i} className="px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800">
                              {g}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Status */}
                      <div className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        book.status === 'available' ? 'bg-green-100 text-green-800' :
                        book.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {book.status}
                      </div>
                    </div>

                    {/* Owner Info */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                          {book.owner?.name?.charAt(0)?.toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{book.owner?.name}</p>
                          {book.location?.city && (
                            <div className="flex items-center text-gray-500 text-sm">
                              <FaMapMarkerAlt className="mr-1 text-red-400" />
                              <span>{book.location.city}, {book.location.state}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {book.owner?.rating > 0 && (
                        <div className="text-right">
                          <div className="flex items-center space-x-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <FaStar 
                                  key={i} 
                                  className={`text-sm ${i < Math.floor(book.owner.rating) ? 'text-yellow-400' : 'text-gray-300'}`} 
                                />
                              ))}
                            </div>
                            <span className="text-sm font-semibold text-gray-600">
                              {book.owner.rating.toFixed(1)}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    {book.description && (
                      <p className="text-gray-600 mb-6 line-clamp-2">
                        {book.description}
                      </p>
                    )}

                    {/* Action Button */}
                    <div className="flex justify-end">
                      <Link
                        to={`/books/${book._id}`}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BookList;
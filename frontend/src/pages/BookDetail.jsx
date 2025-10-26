import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaMapMarkerAlt, FaStar, FaBook } from 'react-icons/fa';

const API_URL = 'http://localhost:5000/api';

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [book, setBook] = useState(null);
  const [showRequest, setShowRequest] = useState(false);
  const [requestData, setRequestData] = useState({
    type: '',
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      const res = await axios.get(`${API_URL}/books/${id}`);
      setBook(res.data);
      setRequestData({ ...requestData, type: res.data.exchangeType });
    } catch (error) {
      console.error('Error fetching book:', error);
    }
  };

  const handleRequestExchange = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await axios.post(`${API_URL}/exchanges`, {
        bookId: id,
        type: requestData.type,
        startDate: requestData.startDate,
        endDate: requestData.endDate
      });
      alert('Exchange request sent!');
      setShowRequest(false);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to send request');
    }
  };

  if (!book) return <div className="text-center py-12">Loading...</div>;

  const isOwner = user && book.owner._id === user._id;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/2 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center h-96">
            <FaBook className="text-9xl text-white opacity-50" />
          </div>
          <div className="md:w-1/2 p-8">
            <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
            <p className="text-2xl text-gray-600 mb-4">by {book.author}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {book.genre.map((g, i) => (
                <span key={i} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  {g}
                </span>
              ))}
            </div>

            <div className="mb-4">
              <span className={`inline-block px-4 py-2 rounded font-semibold ${
                book.exchangeType === 'lend' ? 'bg-green-100 text-green-800' :
                book.exchangeType === 'swap' ? 'bg-blue-100 text-blue-800' :
                'bg-purple-100 text-purple-800'
              }`}>
                {book.exchangeType}
              </span>
            </div>

            <p className="text-gray-700 mb-4">{book.description}</p>

            <div className="border-t pt-4">
              <h3 className="font-semibold mb-2">Owner Information</h3>
              <div className="flex items-center mb-2">
                <span className="font-medium">{book.owner.name}</span>
                {book.owner.rating > 0 && (
                  <div className="flex items-center ml-2">
                    <FaStar className="text-yellow-400" />
                    <span className="ml-1">{book.owner.rating.toFixed(1)}</span>
                  </div>
                )}
              </div>
              {book.location?.city && (
                <div className="flex items-center text-gray-600">
                  <FaMapMarkerAlt className="mr-1" />
                  <span>{book.location.city}, {book.location.state}</span>
                </div>
              )}
            </div>

            {!isOwner && book.status === 'available' && (
              <button
                onClick={() => setShowRequest(!showRequest)}
                className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
              >
                Request {book.exchangeType === 'give' ? 'this book' : book.exchangeType === 'lend' ? 'to borrow' : 'to swap'}
              </button>
            )}
          </div>
        </div>

        {showRequest && (
          <div className="p-8 bg-gray-50 border-t">
            <h3 className="text-xl font-semibold mb-4">Request Exchange</h3>
            <div className="space-y-4">
              {book.exchangeType === 'lend' && (
                <>
                  <div>
                    <label className="block mb-2">Start Date</label>
                    <input
                      type="date"
                      className="w-full border border-gray-300 rounded px-3 py-2"
                      value={requestData.startDate}
                      onChange={(e) => setRequestData({ ...requestData, startDate: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block mb-2">End Date</label>
                    <input
                      type="date"
                      className="w-full border border-gray-300 rounded px-3 py-2"
                      value={requestData.endDate}
                      onChange={(e) => setRequestData({ ...requestData, endDate: e.target.value })}
                    />
                  </div>
                </>
              )}
              <button
                onClick={handleRequestExchange}
                className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
              >
                Send Request
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookDetail;

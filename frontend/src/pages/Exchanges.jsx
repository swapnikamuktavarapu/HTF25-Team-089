import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaBook, FaCheck, FaTimes, FaStar } from 'react-icons/fa';
import RatingModal from '../components/RatingModal';
import RatingDisplay from '../components/RatingDisplay';

const API_URL = 'http://localhost:5000/api';

const Exchanges = () => {
  const { user } = useAuth();
  const [exchanges, setExchanges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ratingModal, setRatingModal] = useState({ isOpen: false, exchange: null, userRole: null });

  useEffect(() => {
    fetchExchanges();
  }, []);

  const fetchExchanges = async () => {
    try {
      const res = await axios.get(`${API_URL}/exchanges/my-exchanges`);
      setExchanges(res.data);
    } catch (error) {
      console.error('Error fetching exchanges:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRateExchange = async (ratingData) => {
    try {
      await axios.put(`${API_URL}/exchanges/${ratingData.exchangeId}/rate`, ratingData);
      alert('Rating submitted successfully!');
      fetchExchanges();
    } catch (error) {
      alert('Failed to submit rating');
    }
  };

  const openRatingModal = (exchange, userRole) => {
    setRatingModal({ isOpen: true, exchange, userRole });
  };

  const closeRatingModal = () => {
    setRatingModal({ isOpen: false, exchange: null, userRole: null });
  };

  const handleStatusUpdate = async (exchangeId, status) => {
    try {
      await axios.put(`${API_URL}/exchanges/${exchangeId}/status`, { status });
      alert(`Exchange ${status} successfully!`);
      fetchExchanges();
    } catch (error) {
      alert('Failed to update exchange status');
    }
  };

  if (!user) {
    return <div className="text-center py-12">Please login to view exchanges</div>;
  }

  if (loading) return <div className="text-center py-12">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Exchanges</h1>

      {exchanges.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <FaBook className="text-6xl text-gray-400 mx-auto mb-4" />
          <p className="text-xl text-gray-600">No exchanges yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {exchanges.map((exchange) => (
            <div key={exchange._id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold">{exchange.book.title}</h3>
                  <p className="text-gray-600">by {exchange.book.author}</p>
                </div>
                <span className={`px-3 py-1 rounded ${
                  exchange.status === 'completed' ? 'bg-green-100 text-green-800' :
                  exchange.status === 'approved' ? 'bg-blue-100 text-blue-800' :
                  exchange.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {exchange.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Owner</p>
                  <p className="font-medium">
                    {exchange.owner._id === user._id ? 'You' : exchange.owner.name}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Requester</p>
                  <p className="font-medium">
                    {exchange.requester._id === user._id ? 'You' : exchange.requester.name}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Type</p>
                  <p className="font-medium capitalize">{exchange.type}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Created</p>
                  <p className="font-medium">
                    {new Date(exchange.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Action buttons for pending exchanges */}
              {exchange.status === 'pending' && (
                <div className="flex gap-4">
                  {exchange.owner._id === user._id && (
                    <>
                      <button
                        onClick={() => handleStatusUpdate(exchange._id, 'approved')}
                        className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 flex items-center justify-center"
                      >
                        <FaCheck className="mr-2" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(exchange._id, 'cancelled')}
                        className="flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700 flex items-center justify-center"
                      >
                        <FaTimes className="mr-2" />
                        Decline
                      </button>
                    </>
                  )}
                  {exchange.requester._id === user._id && (
                    <button
                      onClick={() => handleStatusUpdate(exchange._id, 'cancelled')}
                      className="flex-1 bg-gray-600 text-white py-2 rounded hover:bg-gray-700"
                    >
                      Cancel Request
                    </button>
                  )}
                </div>
              )}

              {/* Action buttons for approved exchanges */}
              {exchange.status === 'approved' && (
                <div className="flex gap-4">
                  <button
                    onClick={() => handleStatusUpdate(exchange._id, 'completed')}
                    className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 flex items-center justify-center"
                  >
                    <FaCheck className="mr-2" />
                    Mark as Completed
                  </button>
                </div>
              )}

              {/* Rating section for completed exchanges */}
              {exchange.status === 'completed' && (
                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-3">Rate Your Experience</h4>
                  <div className="flex gap-4">
                    {exchange.requester._id === user._id && !exchange.borrowerRating && (
                      <button
                        onClick={() => openRatingModal(exchange, 'borrower')}
                        className="flex-1 bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600 flex items-center justify-center"
                      >
                        <FaStar className="mr-2" />
                        Rate Lender
                      </button>
                    )}
                    {exchange.owner._id === user._id && !exchange.lenderRating && (
                      <button
                        onClick={() => openRatingModal(exchange, 'lender')}
                        className="flex-1 bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600 flex items-center justify-center"
                      >
                        <FaStar className="mr-2" />
                        Rate Borrower
                      </button>
                    )}
                    {(exchange.borrowerRating || exchange.lenderRating) && (
                      <div className="flex-1 text-center text-gray-600">
                        <FaStar className="mx-auto mb-2 text-yellow-400" />
                        <p>Rating submitted</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {exchange.status === 'approved' && exchange.owner._id === user._id && (
                <button
                  onClick={() => handleStatusUpdate(exchange._id, 'completed')}
                  className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                >
                  Mark as Completed
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Rating Modal */}
      <RatingModal
        isOpen={ratingModal.isOpen}
        onClose={closeRatingModal}
        onRate={handleRateExchange}
        exchangeId={ratingModal.exchange?._id}
        userRole={ratingModal.userRole}
      />
    </div>
  );
};

export default Exchanges;

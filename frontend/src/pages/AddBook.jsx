import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { requestLocationPermission } from '../utils/locationUtils';
import { FaMapMarkerAlt, FaLocationArrow } from 'react-icons/fa';

const API_URL = 'http://localhost:5000/api';

const AddBook = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    genre: [],
    description: '',
    condition: 'good',
    exchangeType: 'lend',
    lendAmount: '',
    contactDetails: {
      email: '',
      phone: '',
      whatsapp: ''
    },
    location: {
      city: user?.location?.city || '',
      state: user?.location?.state || '',
      country: user?.location?.country || ''
    }
  });

  const [selectedGenres, setSelectedGenres] = useState([]);
  const [locationLoading, setLocationLoading] = useState(false);
  const availableGenres = ['fiction', 'non-fiction', 'mystery', 'sci-fi', 'romance', 'thriller', 'biography'];

  const handleGenreToggle = (genre) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter(g => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const handleGetCurrentLocation = async () => {
    setLocationLoading(true);
    try {
      const locationData = await requestLocationPermission();
      setFormData({
        ...formData,
        location: {
          ...formData.location,
          city: locationData.city,
          state: locationData.state,
          country: locationData.country,
          latitude: locationData.latitude,
          longitude: locationData.longitude
        }
      });
      alert('Location detected successfully!');
    } catch (error) {
      alert('Unable to detect location. Please enter manually.');
    } finally {
      setLocationLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedGenres.length) {
      alert('Please select at least one genre');
      return;
    }

    if (formData.exchangeType === 'lend') {
      if (!formData.lendAmount || !formData.contactDetails.email || !formData.contactDetails.phone) {
        alert('Please fill all required lend details');
        return;
      }
    }

    try {
      await axios.post(`${API_URL}/books`, {
        ...formData,
        genre: selectedGenres
      });
      alert('Book added successfully!');
      navigate('/my-books');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add book');
    }
  };

  if (!user) {
    return <div className="text-center py-12">Please login to add a book</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-4xl font-bold mb-8">Add a Book</h1>
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8 space-y-6">
        <div>
          <label className="block mb-2 font-semibold">Book Title *</label>
          <input
            type="text"
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">Author *</label>
          <input
            type="text"
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={formData.author}
            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">ISBN</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={formData.isbn}
            onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">Genre *</label>
          <div className="flex flex-wrap gap-2">
            {availableGenres.map(genre => (
              <button
                key={genre}
                type="button"
                onClick={() => handleGenreToggle(genre)}
                className={`px-3 py-1 rounded ${
                  selectedGenres.includes(genre)
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block mb-2 font-semibold">Description</label>
          <textarea
            rows="4"
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">Condition</label>
          <select
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={formData.condition}
            onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
          >
            <option value="excellent">Excellent</option>
            <option value="good">Good</option>
            <option value="fair">Fair</option>
            <option value="poor">Poor</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 font-semibold">Exchange Type *</label>
          <select
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={formData.exchangeType}
            onChange={(e) => setFormData({ ...formData, exchangeType: e.target.value })}
          >
            <option value="lend">Lend</option>
            <option value="swap">Swap</option>
            <option value="give">Give Away</option>
          </select>
        </div>

        {formData.exchangeType === 'lend' && (
          <div className="bg-blue-50 p-6 rounded-lg space-y-4">
            <h3 className="font-semibold text-blue-800 mb-3">Lend Details *</h3>
            <div>
              <label className="block mb-2 text-sm font-medium">Lend Amount (₹)</label>
              <input
                type="number"
                required
                placeholder="e.g., 50"
                className="w-full border border-blue-300 rounded px-3 py-2"
                value={formData.lendAmount}
                onChange={(e) => setFormData({ ...formData, lendAmount: e.target.value })}
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">Contact Email *</label>
              <input
                type="email"
                required
                placeholder="your-email@example.com"
                className="w-full border border-blue-300 rounded px-3 py-2"
                value={formData.contactDetails.email}
                onChange={(e) => setFormData({
                  ...formData,
                  contactDetails: { ...formData.contactDetails, email: e.target.value }
                })}
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">Phone Number *</label>
              <input
                type="tel"
                required
                placeholder="+91 9876543210"
                className="w-full border border-blue-300 rounded px-3 py-2"
                value={formData.contactDetails.phone}
                onChange={(e) => setFormData({
                  ...formData,
                  contactDetails: { ...formData.contactDetails, phone: e.target.value }
                })}
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">WhatsApp (Optional)</label>
              <input
                type="tel"
                placeholder="+91 9876543210"
                className="w-full border border-blue-300 rounded px-3 py-2"
                value={formData.contactDetails.whatsapp}
                onChange={(e) => setFormData({
                  ...formData,
                  contactDetails: { ...formData.contactDetails, whatsapp: e.target.value }
                })}
              />
            </div>
          </div>
        )}

         <div className="border-t pt-4">
           <h3 className="font-semibold mb-3">Location</h3>
           <div className="mb-4">
             <button
               type="button"
               onClick={handleGetCurrentLocation}
               disabled={locationLoading}
               className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center space-x-2"
             >
               <FaLocationArrow className={locationLoading ? 'animate-spin' : ''} />
               <span>{locationLoading ? 'Detecting...' : 'Use Current Location'}</span>
             </button>
           </div>
           <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block mb-2 text-sm">City</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={formData.location.city}
                onChange={(e) => setFormData({
                  ...formData,
                  location: { ...formData.location, city: e.target.value }
                })}
              />
            </div>
            <div>
              <label className="block mb-2 text-sm">State</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={formData.location.state}
                onChange={(e) => setFormData({
                  ...formData,
                  location: { ...formData.location, state: e.target.value }
                })}
              />
            </div>
            <div>
              <label className="block mb-2 text-sm">Country</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={formData.location.country}
                onChange={(e) => setFormData({
                  ...formData,
                  location: { ...formData.location, country: e.target.value }
                })}
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-semibold"
        >
          Add Book
        </button>
      </form>
    </div>
  );
};

export default AddBook;

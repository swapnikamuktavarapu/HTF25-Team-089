import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaStar } from 'react-icons/fa';

const API_URL = 'http://localhost:5000/api';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: { city: '', state: '', country: '' }
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`${API_URL}/auth/profile`);
      setProfile(res.data);
      setFormData({
        name: res.data.name,
        location: res.data.location || { city: '', state: '', country: '' }
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_URL}/auth/profile`, formData);
      await fetchProfile();
      setEditing(false);
      alert('Profile updated!');
    } catch (error) {
      alert('Failed to update profile');
    }
  };

  if (!profile) return <div className="text-center py-12">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-4xl font-bold mb-8">My Profile</h1>

      <div className="bg-white rounded-lg shadow-md p-8">
        {!editing ? (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-2">{profile.name}</h2>
              <p className="text-gray-600">{profile.email}</p>
            </div>

            {profile.rating > 0 && (
              <div className="mb-4 flex items-center">
                <FaStar className="text-yellow-400 mr-2" />
                <span className="text-lg font-semibold">{profile.rating.toFixed(1)}</span>
                <span className="text-gray-600 ml-2">({profile.ratingCount} ratings)</span>
              </div>
            )}

            {profile.location && (
              <div className="mb-6">
                <h3 className="font-semibold mb-2">Location</h3>
                <p className="text-gray-600">
                  {profile.location.city && `${profile.location.city}, `}
                  {profile.location.state && `${profile.location.state}, `}
                  {profile.location.country}
                </p>
              </div>
            )}

            <button
              onClick={() => setEditing(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Edit Profile
            </button>
          </div>
        ) : (
          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label className="block mb-2 font-semibold">Name</label>
              <input
                type="text"
                required
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold">City</label>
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
              <label className="block mb-2 font-semibold">State</label>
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
              <label className="block mb-2 font-semibold">Country</label>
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

            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  setFormData({
                    name: profile.name,
                    location: profile.location || { city: '', state: '', country: '' }
                  });
                }}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Profile;

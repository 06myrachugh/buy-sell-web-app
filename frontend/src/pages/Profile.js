import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Edit3, Check, X, Star, Calendar, Phone, Mail } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';
import Sidebar from '../components/SideBar';
import TitleBar from '../components/TitleBar';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [profileData, setProfileData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    describe: '',
    avatar: '/default-avatar.png',
    dob: '',
    contact: '',
    average_rating: null,
    total_reviews: 0
  });
  const [originalProfileData, setOriginalProfileData] = useState({});

  // Fetch authentication token and user data
  const getAuthToken = () => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    const user = localStorage.getItem('user') || sessionStorage.getItem('user');
    return { token, user };
  };

  // Fetch profile data
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const { token, user } = getAuthToken();

        if (!token || !user) {
          toast.error('Authentication required');
          navigate('/login');
          return;
        }

        let parsedUser;
        try {
          parsedUser = JSON.parse(user);
        } catch (error) {
          console.error("Error parsing user data:", error);
          navigate('/login');
          return;
        }

        const response = await axios.get('http://localhost:4000/profile/get', {
          headers: { 
            Authorization: token, 
            User_Data: JSON.stringify(parsedUser) 
          }
        });

        const fetchedProfileData = response.data.bioData || {};
        setProfileData(fetchedProfileData);
        setOriginalProfileData(fetchedProfileData);
        setIsLoading(false);
      } catch (error) {
        console.error('Profile fetch error:', error);
        toast.error('Failed to load profile');
        navigate('/login');
      }
    };

    fetchProfileData();
  }, [navigate]);

  // Save profile changes
  const handleSaveProfile = async () => {
    try {
      const { token, user } = getAuthToken();

      if (!token || !user) {
        toast.error('Authentication required');
        navigate('/login');
        return;
      }

      let parsedUser = JSON.parse(user);

      const response = await axios.put('http://localhost:4000/profile/update', profileData, {
        headers: { 
          Authorization: token, 
          User_Data: JSON.stringify(parsedUser) 
        }
      });

      toast.success('Profile updated successfully');
      setOriginalProfileData(response.data.bioData);
      setProfileData(response.data.bioData);
      setEditMode(false);
    } catch (error) {
      console.error('Profile update error:', error);
      toast.error(error.response?.data?.msg || 'Failed to update profile');
    }
  };

  // Cancel edit mode
  const handleCancelEdit = () => {
    setProfileData(originalProfileData);
    setEditMode(false);
  };

  // Handle input changesStar
  const handleChange = (key, value) => {
    setProfileData(prev => ({ ...prev, [key]: value }));
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-6">
      <Sidebar />
      <TitleBar title="Profile Page" />
      <Toaster position="top-right" />
      
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl flex overflow-hidden">
        {/* Profile Sidebar */}
        <div className="w-1/3 bg-gradient-to-b from-blue-600 to-blue-700 p-6 flex flex-col">
          <div className="relative top-6 left-1 w-[26%] bg-yellow-400 text-white px-3 py-1  flex">
            <Star className="mr-1" size={16} />
            <span className="text-sm font-bold">
              {console.log(profileData)}
              {profileData.average_rating || 'N/A'}
            </span>
          </div>
          <img 
            src={'https://res.cloudinary.com/dy7p8b11o/image/upload/v1738759425/banners/uahki4waolgoniib36eo.jpg'} 
            alt="Profile" 
            className="w-48 h-48 rounded-full border-4 border-white/30 object-cover shadow-lg mb-6 self-center " 
          />
          <h1 className="text-2xl font-bold text-white text-center">
            {profileData.first_name} {profileData.last_name}
          </h1>
          <p className="text-sm text-white/80 mt-2 text-center">
            {profileData.describe || 'No description'}
          </p>
          
          {/* Additional Contact Info */}
          <div className="mt-6 w-full space-y-3">
            {profileData.email && (
              <div className="flex items-center text-white/80">
                <Mail className="mr-2" size={16} />
                <span className="text-sm truncate">{profileData.email}</span>
              </div>
            )}
            {profileData.contact && (
              <div className="flex items-center text-white/80">
                <Phone className="mr-2" size={16} />
                <span className="text-sm">{profileData.contact}</span>
              </div>
            )}
            {profileData.dob && (
              <div className="flex items-center text-white/80">
                <Calendar className="mr-2" size={16} />
                <span className="text-sm">{new Date(profileData.dob).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>

        {/* Profile Details */}
        <div className="w-2/3 p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Profile Details</h2>
            {/* <div className="flex-row space-x-2">
              <button 
                onClick={editMode ? handleSaveProfile : () => setEditMode(true)} 
                className={`px-20 rounded-lg flex-row w-[100%] transition ${
                  editMode ? 'bg-green-500 hover:bg-green-600' : 'bg-blue-500 hover:bg-blue-600'
                } text-white`}
              >
                {editMode ? <><Check size={20} /> Save</> : <><Edit3 size={20} /> Edit</>}
              </button>
              {editMode && (
                <button 
                  onClick={handleCancelEdit} 
                  className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg"
                >
                  <X size={20} />
                </button>
              )}
            </div> */}
            <div className="flex items-center gap-3 w-[40%] mt-4">
              <button 
                onClick={editMode ? handleSaveProfile : () => setEditMode(true)}
                className={`
                  flex items-center justify-center gap-2 px-6 py-3 rounded-lg
                  font-medium text-white transition-all duration-200
                  shadow-md hover:shadow-lg transform hover:-translate-y-0.5
                  flex-1 min-w-[120px]
                  ${editMode 
                    ? 'bg-green-500 hover:bg-green-600 active:bg-green-700' 
                    : 'bg-blue-500 hover:bg-blue-600 active:bg-blue-700'
                  }
                `}
              >
                {editMode ? (
                  <>
                    <Check className="w-5 h-5" strokeWidth={2.5} />
                    <span>Save</span>
                  </>
                ) : (
                  <>
                    <Edit3 className="w-5 h-5" strokeWidth={2.5} />
                    <span>Edit</span>
                  </>
                )}
              </button>

              {editMode && (
                <button 
                  onClick={handleCancelEdit}
                  className="
                    flex items-center justify-center p-3 rounded-lg
                    bg-red-500 hover:bg-red-600 active:bg-red-700
                    text-white transition-all duration-200
                    shadow-md hover:shadow-lg
                    transform hover:-translate-y-0.5
                  "
                  title="Cancel"
                >
                  <X className="w-5 h-5" strokeWidth={2.5} />
                </button>
              )}
            </div>
          </div>

          {/* Profile Fields */}
          <div className="grid grid-cols-2 gap-6">
            {Object.entries(profileData)
              .filter(([key]) => !['avatar', 'average_rating', 'total_reviews'].includes(key))
              .map(([key, value]) => (
                <div key={key} className="group">
                  <label className="block text-xs text-gray-500 mb-1">
                    {key.replace('_', ' ').toUpperCase()}
                  </label>
                  {editMode ? (
                    <input 
                      type={key === 'dob' ? 'date' : 'text'} 
                      value={key === 'dob' && value ? new Date(value).toISOString().split('T')[0] : (value || '')} 
                      onChange={e => handleChange(key, e.target.value)} 
                      className="w-full border-b border-blue-500 focus:outline-none pb-1" 
                    />
                  ) : (
                    <p className="font-medium text-gray-700">
                      {key === 'dob' && value 
                        ? new Date(value).toLocaleDateString() 
                        : (value || 'Not specified')}
                    </p>
                  )}
                </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
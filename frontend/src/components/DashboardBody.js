import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BodyDashboard = () => {
  const navigate = useNavigate();

  const handleQuickSearch = () => {
    navigate('/search');
  };

  const handleActiveOrders = () => {
    navigate('/orders/seller');
  };

  const handleRecentActivity = () => {
    navigate('/orders/buyer');
  };

  return (
    <div className="p-12">
      <div className="bg-white shadow-md rounded-lg p-10 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">
          Welcome to Your Buy Sell Platform
        </h1>
        <div className="grid grid-cols-3 gap-8">
          <div className="bg-slate-50 p-5 rounded-lg hover:bg-slate-100 transition-colors">
            <h3 className="text-lg font-semibold mb-3">Quick Search</h3>
            <p className="text-slate-600 mb-4">Find items quickly and easily</p>
            <button 
              onClick={handleQuickSearch} 
              className="flex items-center text-indigo-600 hover:text-indigo-700"
            >
              Start Search <ChevronRight size={18} className="ml-2" />
            </button>
          </div>
          <div className="bg-slate-50 p-5 rounded-lg hover:bg-slate-100 transition-colors">
            <h3 className="text-lg font-semibold mb-3">Active Orders</h3>
            <p className="text-slate-600 mb-4">Track and manage your orders</p>
            <button 
              onClick={handleActiveOrders}
              className="flex items-center text-indigo-600 hover:text-indigo-700"
            >
              View Orders <ChevronRight size={18} className="ml-2" />
            </button>
          </div>
          <div className="bg-slate-50 p-5 rounded-lg hover:bg-slate-100 transition-colors">
            <h3 className="text-lg font-semibold mb-3">Recent Activity</h3>
            <p className="text-slate-600 mb-4">Stay updated with your transactions</p>
            <button 
              onClick={handleRecentActivity}
              className="flex items-center text-indigo-600 hover:text-indigo-700"
            >
              View Activity <ChevronRight size={18} className="ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BodyDashboard;
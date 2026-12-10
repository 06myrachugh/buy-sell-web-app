import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/SideBar';
import TitleBar from '../components/TitleBar';
import { useNavigate } from 'react-router-dom';

const OrdersDashboardSeller = () => {
  const navigate = useNavigate();
  const [sellerOrders, setSellerOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('pending');
  const [otpInput, setOtpInput] = useState({});

  useEffect(() => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    const user1 = localStorage.getItem('user') || sessionStorage.getItem('user');

    if(!token || !user1) {
      navigate("/login");
      return;
    }

    let parsedUser;
    try {
      parsedUser = JSON.parse(user1);
    } catch (error) {
      console.error("Error parsing user data:", error);
      return;
    }

    if (!token || !user1) {
      setLoading(false);
      setError('No authentication token or user data found.');
      return;
    }

    const fetchSellerOrders = async () => {
      try {
        const response = await axios.get('http://localhost:4000/orders/api/get_seller_orders', {
          headers: { 
            Authorization: `${token}`, 
            User_Data: JSON.stringify(parsedUser) 
          },
        });

        setSellerOrders(response.data || []);
      } catch (err) {
        console.error('Error fetching seller orders:', err);
        setError('Failed to fetch orders. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchSellerOrders();
  }, []);

  const handleCloseTransaction = (orderId) => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    const user1 = localStorage.getItem('user') || sessionStorage.getItem('user');

    let parsedUser;
    try {
      parsedUser = JSON.parse(user1);
    } catch (error) {
      console.error("Error parsing user data:", error);
      return;
    }

    const otp = otpInput[orderId];

    if (!otp) {
      alert('Please enter the OTP.');
      return;
    }

    axios
      .post(`http://localhost:4000/orders/api/close/${orderId}`, 
        { otp }, 
        {
          headers: { 
            'Authorization': `${token}`, 
            'User_Data': JSON.stringify(parsedUser) 
          },
        }
      )
      .then(() => {
        // Remove the order from the list
        setSellerOrders(prevOrders => 
          prevOrders.filter(order => order._id !== orderId)
        );
        // Clear the OTP input
        setOtpInput(prev => ({...prev, [orderId]: ''}));
        alert('Transaction closed successfully!');
      })
      .catch((error) => {
        console.error('Error closing order:', error);
        alert(error.response?.data?.error || 'Failed to close order. Please try again.');
      });
  };

  const statusCounts = {
    pending: sellerOrders.filter(order => order.status === 'pending').length,
    completed: sellerOrders.filter(order => order.status === 'completed').length,
  };

  const filteredOrders = (() => {
    switch (selectedStatus) {
      case 'pending':
        return sellerOrders.filter(order => order.status === 'pending');
      case 'completed':
        return sellerOrders.filter(order => order.status === 'completed');
      default:
        return [];
    }
  })();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger text-center" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
      <Sidebar />
      <TitleBar title="Deliveries" />
      {/* <ChatBot /> */}
    <div className="container absolute left-16 mt-24 ml-24">
      <div className="card shadow-lg">
        <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
          <h2 className="mb-0">Orders to Deliver</h2>
          <div className="text-end">
            <small>Total Orders: {sellerOrders.length}</small>
          </div>
        </div>
        <div className="card-body">
          <div className="order-status-tabs nav nav-tabs mb-3">
            {['pending'].map((status) => (
              <button
                key={status}
                className={`nav-link ${selectedStatus === status ? 'active' : ''}`}
                onClick={() => setSelectedStatus(status)}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
                <span className="badge bg-light text-dark ms-2">{statusCounts[status]}</span>
              </button>
            ))}
          </div>

          <div className="orders-list" style={{ maxHeight: '80vh', overflowY: 'auto' }}>
            {filteredOrders.length === 0 ? (
              <div className="alert alert-info text-center" role="alert">
                No {selectedStatus} orders found
              </div>
            ) : (
              filteredOrders.map((order) => (
                <div key={order._id} className="card mb-3 shadow-sm">
                  <div className="card-header d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">Order #{order._id}</h5>
                    <span
                      className={`badge bg-${
                        order.status === 'pending' ? 'warning' : 'success'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <div className="card-body">
                    <p className="mb-1">
                      <strong>Buyer:</strong> {order.buyerID.name || 'Unknown Buyer'}
                    </p>
                    {order.sellers.map((sellerOrder, index) => (
                      <div key={index}>
                        {sellerOrder.items.map((item, itemIndex) => (
                          <div key={itemIndex}>
                            <p className="mb-1">
                              <strong>Item:</strong> {item.itemID.name}
                              <span className="ms-2">
                                <strong>Quantity:</strong> {item.quantity}
                              </span>
                            </p>
                          </div>
                        ))}
                      </div>
                    ))}
                    <p className="mb-1">
                      <strong>Total Amount:</strong> ${Number(order.amount).toFixed(2)}
                    </p>
                    {order.status === 'pending' && (
                      <div className="mt-3">
                        <div className="input-group">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter OTP"
                            value={otpInput[order._id] || ''}
                            onChange={(e) => 
                              setOtpInput(prev => ({
                                ...prev, 
                                [order._id]: e.target.value
                              }))
                            }
                          />
                          <button
                            className="btn btn-success"
                            onClick={() => handleCloseTransaction(order._id)}
                          >
                            Close Transaction
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
    </div>

  );
};

export default OrdersDashboardSeller;
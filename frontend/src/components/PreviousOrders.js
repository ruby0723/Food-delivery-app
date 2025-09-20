import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom'; 
import axios from "axios";

const PreviousOrders = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();  

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get("http://localhost:5000/previousOrders");
        setOrders(response.data);
      } catch (error) {
        console.error("Error fetching orders:", error.message);
      }
    };

    fetchOrders();
  }, []);

  const handleBackClick = () => {
    navigate('/'); 
  };

  return (
    <div className="previous-orders-page">
       <button onClick={handleBackClick} style={{ margin: '20px 0', padding: '10px' }}>
            Back to Restaurant List
       </button>
      <h2>Your Previous Orders</h2>
      <ul className="orders-list">
        {orders.map((order) => (
          <li key={order.orderId} className="order-card">
            <h3>Order #{order.orderId}</h3>
            <div className="order-details">
              <div>Items: 1</div>
              <div>Total Amount: Rs.{order.amount.toFixed(2)}</div>
            </div>
            <div>Ordered on: {new Date(order.dateOfOrder).toLocaleDateString()}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PreviousOrders;

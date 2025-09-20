import React, { useContext } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import RestaurantList from './components/RestaurantList';
import DishesMenu from './components/DishesMenu';
import Cart from './components/Cart';
import PreviousOrders from './components/PreviousOrders';  // Import PreviousOrders component
import { RestaurantContext } from './contexts/RestaurantContext';
import './App.css';

const App = () => {
  const { selectedRestaurant } = useContext(RestaurantContext);

  return (
    <Router>
      <div className="container">
        <h2 className="food-delivery-header">Food Delivery App</h2> {/* New header */}
        <Cart style={{ position: 'absolute', right: '20px', top: '20px' }} />
        
        <Routes>
          <Route path="/" element={<RestaurantList />} />
          <Route path="/restaurant/:id" element={<DishesMenu />} />
          <Route path="/previousOrders" element={<PreviousOrders />} /> {/* Add this route */}
        </Routes>
      </div>
    </Router>
  );
};

export default App;

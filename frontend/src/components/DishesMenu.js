import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';  
import DishCard from './DishCard';
import { RestaurantContext } from '../contexts/RestaurantContext';

const DishesMenu = () => {
  const { selectedRestaurant } = useContext(RestaurantContext);
  const { id } = useParams(); 
  const [restaurant, setRestaurant] = useState(null);
  const navigate = useNavigate();  

 
  useEffect(() => {
    if (id && selectedRestaurant) {
      setRestaurant(selectedRestaurant);
    }
  }, [id, selectedRestaurant]);


  const handleBackClick = () => {
    navigate('/'); 
  };

  return (
    <div>
      {restaurant ? (
        <>
          <button onClick={handleBackClick} style={{ margin: '20px 0', padding: '10px' }}>
            Back to Restaurant List
          </button>
          <h2>{restaurant.name} - Menu</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            {restaurant.menu.map((dish) => (
              <DishCard key={dish.name} dish={dish} />
            ))}
          </div>
        </>
      ) : (
        <p>Restaurant not found.</p>
      )}
    </div>
  );
};

export default DishesMenu;

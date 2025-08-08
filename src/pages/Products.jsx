import React from 'react';
import { plants } from '../data/plants';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../slices/cartSlice';

export default function Products() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const handleAdd = (plant) => {
    dispatch(addToCart(plant));
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Plantas de Interior</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        {plants.map((plant) => {
          const isInCart = cartItems.find(item => item.id === plant.id);
          return (
            <div key={plant.id} style={{ border: '1px solid #ccc', padding: '1rem' }}>
              <img src={plant.image} alt={plant.name} style={{ width: '100%' }} />
              <h3>{plant.name}</h3>
              <p>${plant.price}</p>
              <button disabled={!!isInCart} onClick={() => handleAdd(plant)}>Añadir a la cesta</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
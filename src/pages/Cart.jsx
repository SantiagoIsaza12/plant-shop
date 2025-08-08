import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { incrementQuantity, decrementQuantity, removeItem } from '../slices/cartSlice';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { items, totalPrice, totalQuantity } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Carrito de Compras</h2>
      <p>Total de plantas: {totalQuantity}</p>
      <p>Coste total: ${totalPrice}</p>
      {items.map(item => (
        <div key={item.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
          <img src={item.image} alt={item.name} style={{ width: '50px', marginRight: '1rem' }} />
          <span>{item.name} - ${item.price}</span>
          <button onClick={() => dispatch(incrementQuantity(item.id))}>+</button>
          <span>{item.quantity}</span>
          <button onClick={() => dispatch(decrementQuantity(item.id))}>-</button>
          <button onClick={() => dispatch(removeItem(item.id))}>Eliminar</button>
        </div>
      ))}
      <button onClick={() => alert('Próximamente')}>Pagar</button>
      <Link to="/products"><button>Continuar comprando</button></Link>
    </div>
  );
}
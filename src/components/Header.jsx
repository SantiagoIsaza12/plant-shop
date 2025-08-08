import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Header() {
  const totalQuantity = useSelector(state => state.cart.totalQuantity);
  return (
    <header style={{ padding: '1rem', background: '#cce5cc', display: 'flex', justifyContent: 'space-between' }}>
      <nav>
        <Link to="/">Inicio</Link> | <Link to="/products">Productos</Link> | <Link to="/cart">Carrito</Link>
      </nav>
      <div>🛒 {totalQuantity}</div>
    </header>
  );
}
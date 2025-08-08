import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div style={{ textAlign: 'center', padding: '2rem', backgroundImage: 'url(https://source.unsplash.com/1600x900/?plants)', backgroundSize: 'cover', color: '#fff' }}>
      <h1>Plant Paradise</h1>
      <p>Tu tienda de plantas en línea para llenar tu hogar de vida y color.</p>
      <Link to="/products"><button style={{ padding: '1rem 2rem', fontSize: '1rem' }}>Comenzar</button></Link>
    </div>
  );
}
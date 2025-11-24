import React from 'react';
import { useShop } from '../context/ShopContext';

const Header = ({ setIsCartOpen }) => {
  const { cart } = useShop();
  return (
    <div className="header">
      <h2>🚀 Vite Shop</h2>
      <div className="nav-buttons">
        <button onClick={() => setIsCartOpen(false)}>Home</button>
        <button onClick={() => setIsCartOpen(true)}>Cart 🛒 ({cart.length})</button>
      </div>
    </div>
  );
};
export default Header;
import React from 'react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom'; // Link import kiya

const Header = () => {
  const { cart } = useShop();
  
  return (
    <div className="header">
      {/* Logo pe click karke bhi Home ja sakte hain */}
      <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
        <h2>🚀 Vite Shop</h2>
      </Link>

      <div className="nav-buttons">
        {/* Home Button */}
        <Link to="/">
          <button>Home</button>
        </Link>

        {/* Cart Button */}
        <Link to="/cart">
          <button>Cart 🛒 ({cart.length})</button>
        </Link>
      </div>
    </div>
  );
};

export default Header;
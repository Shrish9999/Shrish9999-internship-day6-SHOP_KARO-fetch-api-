import React from 'react';
import { useShop } from '../context/ShopContext';

const CartPage = () => {
  // Functions import kiye context se
  const { cart, total, removeFromCart, updateQty } = useShop();

  if (cart.length === 0) return <h2>Cart khali hai!</h2>;

  return (
    <div className="cart-container">
      {cart.map((prod) => (
        <div key={prod.id} className="cart-item">
          <div className="cart-details">
            <span className="img-emoji">{prod.img}</span>
            <div><h4>{prod.name}</h4><p>₹ {prod.price}</p></div>
          </div>
          <div className="qty-control">
            
            {/* updateQty use kiya */}
            <button onClick={() => prod.qty > 1 && updateQty(prod.id, prod.qty - 1)}>-</button>
            
            <span>{prod.qty}</span>
            
            <button onClick={() => updateQty(prod.id, prod.qty + 1)}>+</button>
          
          </div>
          
          {/* removeFromCart use kiya */}
          <button className="btn-remove" onClick={() => removeFromCart(prod)}>🗑️</button>
        </div>
      ))}
      <div className="total-box"><h3>Total: ₹ {total}</h3></div>
    </div>
  );
};
export default CartPage;
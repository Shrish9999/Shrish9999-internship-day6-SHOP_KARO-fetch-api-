import React from 'react';
import { useShop } from '../context/ShopContext';

const ProductList = () => {
  // Ab humne 'addToCart' function nikala context se
  const { products, cart, addToCart } = useShop();

  return (
    <div className="product-container">
      {products.map((product) => {
        const isInCart = cart.some((c) => c.id === product.id);
        return (
          <div key={product.id} className="card">
            <span className="img-emoji">{product.img}</span>
            <h3>{product.name}</h3>
            <p>₹ {product.price}</p>
            {isInCart ? (
              <button disabled className="btn-disabled">Added ✔️</button>
            ) : (
              // Yahan hum direct function call kar rahe hain
              <button className="btn-add" onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};
export default ProductList;
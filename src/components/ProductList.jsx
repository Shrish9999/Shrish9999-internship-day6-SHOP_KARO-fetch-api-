import React from 'react';
import { useShop } from '../context/ShopContext';

const ProductList = () => {
  const { products, cart, addToCart } = useShop();

  // Agar data load nahi hua abhi tak
  if (products.length === 0) {
    return <h2 style={{textAlign: 'center', marginTop: '50px'}}>Loading Products... ⏳</h2>;
  }

  return (
    <div className="product-container">
      {products.map((product) => {
        const isInCart = cart.some((c) => c.id === product.id);
        return (
          <div key={product.id} className="card" style={{ minHeight: '350px', display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
            <div>
                <span className="img-emoji" style={{fontSize: '3rem'}}>{product.img}</span>
                {/* API Title */}
                <h3 style={{ fontSize: '1rem', margin: '10px 0' }}>{product.name}</h3>
                {/* API Body (Description) */}
                <p style={{ fontSize: '0.8rem', color: '#666' }}>{product.body.substring(0, 50)}...</p>
                <p style={{ fontWeight: 'bold', color: 'green' }}>₹ {product.price}</p>
            </div>
            
            {isInCart ? (
              <button disabled className="btn-disabled">Added ✔️</button>
            ) : (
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
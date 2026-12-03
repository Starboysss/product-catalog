import React from 'react';
import './ProductCard.css';

function ProductCard({ 
  title, 
  price, 
  category = "General", 
  inStock, 
  onAddToCart, 
  children 
}) {
  // Format price to have a comma and 2 decimals (e.g., 1,299.00)
  const formattedPrice = price.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  return (
    <div className={`product-card ${!inStock ? 'out-of-stock' : ''}`}>
      <div className="card-header">
        <h3>{title}</h3>
        {children} {/* Renders the special label (New/Sale) */}
      </div>
      
      <p className="category">{category}</p>
      <p className="price">₱{formattedPrice}</p>
      
      <div className="card-actions">
        {inStock ? (
          <>
            <span className="in-stock-label">In Stock</span>
            <button onClick={() => onAddToCart(title)}>Add to Cart</button>
          </>
        ) : (
          <>
            <span className="out-stock-label">Out of Stock</span>
            <button disabled>Add to Cart</button>
          </>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
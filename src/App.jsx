import { useState } from 'react';
import { products } from './data/products';
import ProductCard from './components/ProductCard';
import './App.css';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [lastAdded, setLastAdded] = useState('');

  // Callback function passed to child
  const handleAddToCart = (productTitle) => {
    setCartCount(prevCount => prevCount + 1);
    setLastAdded(productTitle);
  };

  return (
    <div className="app-container">
      <header>
        <h1>CVSU Mini Store</h1>
        <div className="cart-message">
          {cartCount === 0 
            ? "Your cart is empty." 
            : `Items added to cart: ${cartCount} (Last added: ${lastAdded})`}
        </div>
      </header>

      <main className="product-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            category={product.category}
            inStock={product.inStock}
            onAddToCart={handleAddToCart}
          >
            {/* Passing children prop to at least two cards */}
            {product.id === 1 && <span className="badge new">New</span>}
            {product.id === 2 && <span className="badge sale">Sale</span>}
          </ProductCard>
        ))}
      </main>
    </div>
  );
}

export default App;
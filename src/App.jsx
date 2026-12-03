import { useState, useEffect } from 'react';
import { products } from './data/products';
import ProductCard from './components/ProductCard';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  // Lab 3 State (Cart)
  const [cartCount, setCartCount] = useState(0);
  const [lastAdded, setLastAdded] = useState('');

  // Lab 4 State (Search & Filter)
  const [searchText, setSearchText] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('default');

  // Debounce Effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 300);

    return () => clearTimeout(timer); // Cleanup function
  }, [searchText]);

  // Callback function
  const handleAddToCart = (productTitle) => {
    setCartCount(prevCount => prevCount + 1);
    setLastAdded(productTitle);
  };

  // Clear Filters function
  const handleClearFilters = () => {
    setSearchText('');
    setDebouncedSearch('');
    setCategory('All');
    setSortOrder('default');
  };

  // FILTERING AND SORTING LOGIC
  // 1. Create a copy so we don't modify the original array
  let filteredProducts = [...products];

  // 2. Filter by search text (ignore case)
  if (debouncedSearch) {
    filteredProducts = filteredProducts.filter(p => 
      p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }

  // 3. Filter by category
  if (category !== 'All') {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }

  // 4. Sort by price
  if (sortOrder === 'low-to-high') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'high-to-low') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  // Document Title Effect
  useEffect(() => {
    document.title = `CVSU Mini Store (${filteredProducts.length} results)`;
  }, [filteredProducts.length]);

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

      {/* Render the SearchBar component */}
      <SearchBar 
        searchText={searchText}
        onSearchChange={setSearchText}
        category={category}
        onCategoryChange={setCategory}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
        onClear={handleClearFilters}
      />

      {/* Display result count */}
      <p className="results-count">
        Showing {filteredProducts.length} of {products.length} products
      </p>

      {/* Display Empty State or Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <p>No products found. Try a different keyword or category.</p>
        </div>
      ) : (
        <main className="product-grid">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              title={product.title}
              price={product.price}
              category={product.category}
              inStock={product.inStock}
              onAddToCart={handleAddToCart}
            >
              {product.id === 1 && <span className="badge new">New</span>}
              {product.id === 2 && <span className="badge sale">Sale</span>}
            </ProductCard>
          ))}
        </main>
      )}
    </div>
  );
}

export default App;
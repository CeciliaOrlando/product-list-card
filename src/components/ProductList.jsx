// src/components/ProductList.jsx
import React from 'react';
import ProductCard from './ProductCard';
import productsData from '../data.json';

// Recibimos la prop onAddToCart
function ProductList({ onAddToCart }) { // 
  return (
    <div className="product-list">
      <h2>Nuestros Productos</h2>
      <div className="products-grid">
        {productsData.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart} // Pasamos la función a ProductCard
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
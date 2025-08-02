import React from 'react';

function ProductCard({ product, onAddToCart }) {
  const { name, category, price, image } = product;

  // Vite maneja las rutas de las imágenes en la carpeta `public`
  // o podemos importarlas directamente.
  // Para este caso, asumimos que las imágenes están en `public/images`
  const imageUrl = `${import.meta.env.BASE_URL}images/${image.split('/').pop()}`;

  return (
    <div className="product-card">
      <img src={imageUrl} alt={name} className="product-image" />
      <div className="product-info">
        <span className="product-category">{category}</span>
        <h3 className="product-name">{name}</h3>
        <p className="product-price">${price.toFixed(2)}</p>
        <button
          className="add-to-cart-btn"
          onClick={() => onAddToCart(product)}
        >
          Añadir al Carrito
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
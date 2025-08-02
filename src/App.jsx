// src/App.jsx
import React, { useState } from 'react'; // Importamos useState
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart'; // Lo crearemos en el siguiente paso
import './App.css';

function App() {
  // Estado para el carrito: un array de objetos de productos con una propiedad 'quantity'
  const [cartItems, setCartItems] = useState([]); // 

  // Función para añadir un producto al carrito
  const addToCart = (productToAdd) => {
    setCartItems(prevItems => { // 
      // Comprobar si el producto ya está en el carrito
      const existingItem = prevItems.find(item => item.id === productToAdd.id);

      if (existingItem) {
        // Si existe, incrementa su cantidad
        return prevItems.map(item =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Si no existe, añádelo con cantidad 1
        return [...prevItems, { ...productToAdd, quantity: 1 }];
      }
    });
  };

  // Función para incrementar la cantidad de un producto en el carrito
  const incrementQuantity = (productId) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Función para decrementar la cantidad de un producto en el carrito
  const decrementQuantity = (productId) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ).filter(item => item.quantity > 0) // Elimina el producto si la cantidad llega a 0
    );
  };

  // Función para remover un producto del carrito completamente
  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  return (
    <div className="App">
      <nav className="navbar">
        <div className="navbar-brand">Panadería Online</div>
        <div className="navbar-cart">
          🛒 Ítems: {cartItems.reduce((total, item) => total + item.quantity, 0)}
        </div>
      </nav>
      <main>
        <ProductList onAddToCart={addToCart} />
        <ShoppingCart
          cartItems={cartItems}
          onIncrement={incrementQuantity}
          onDecrement={decrementQuantity}
          onRemove={removeFromCart}
        />
      </main>
      <footer className="footer">
        <p>&copy; 2025 Panadería Online. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
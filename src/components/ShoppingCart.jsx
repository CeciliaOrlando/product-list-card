import React from 'react';
import PropTypes from 'prop-types';

function ShoppingCart({ cartItems, onIncrement, onDecrement, onRemove }) {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="shopping-cart">
      <h2>Tu Carrito</h2>
      {cartItems.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <div>
          {cartItems.map(item => {
            const imageUrl = `${import.meta.env.BASE_URL}images/${item.image.split('/').pop()}`;
            return (
              <div key={item.id} className="cart-item">
                <img src={imageUrl} alt={item.name} className="cart-item-image" />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>${item.price.toFixed(2)}</p>
                </div>
                <div className="cart-item-controls">
                  <button onClick={() => onDecrement(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onIncrement(item.id)}>+</button>
                  <button onClick={() => onRemove(item.id)} className="remove-from-cart-btn">🗑️</button>
                </div>
              </div>
            )
          })}
          <div className="cart-total">
            <p>Total: ${total.toFixed(2)}</p>
          </div>
          <button className="checkout-button" onClick={() => alert('Iniciando proceso de compra...')}>
            Comprar Ahora
          </button>
        </div>
      )}
    </div>
  );
}

ShoppingCart.propTypes = {
  cartItems: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
  })).isRequired,
  onIncrement: PropTypes.func.isRequired,
  onDecrement: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};

export default ShoppingCart;
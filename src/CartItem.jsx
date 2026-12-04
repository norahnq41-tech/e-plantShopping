import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  // Convert a cost string like "$15" into the number 15
  const parseCost = (cost) => parseFloat(String(cost).replace('$', ''));

  // Total cost of all items in the cart
  const calculateTotalAmount = () => {
    return cart
      .reduce((total, item) => total + parseCost(item.cost) * item.quantity, 0)
      .toFixed(2);
  };

  // Subtotal for one item (unit price x quantity)
  const calculateTotalCost = (item) => {
    return (parseCost(item.cost) * item.quantity).toFixed(2);
  };

  // Total number of plants in the cart
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const handleContinueShopping = (e) => {
    onContinueShopping(e);
  };

  const handleCheckoutShopping = () => {
    alert('Functionality to be added for future reference');
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      // Quantity would drop to 0, so remove the item from the cart
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  // Styles
  const containerStyle = { maxWidth: '800px', margin: '30px auto', padding: '20px' };
  const itemStyle = { display: 'flex', gap: '20px', alignItems: 'center', border: '1px solid #ddd', borderRadius: '10px', padding: '15px', marginBottom: '15px' };
  const imageStyle = { width: '120px', height: '120px', objectFit: 'cover', borderRadius: '8px' };
  const qtyButtonStyle = { width: '32px', height: '32px', fontSize: '18px', border: '1px solid #ccc', borderRadius: '5px', backgroundColor: '#f1f1f1', cursor: 'pointer' };
  const buttonStyle = { padding: '12px 25px', fontSize: '16px', border: 'none', borderRadius: '5px', color: 'white', backgroundColor: '#4CAF50', cursor: 'pointer' };

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>
        Total Cart Amount: ${calculateTotalAmount()}
      </h2>
      <p style={{ textAlign: 'center' }}>Total Plants in Cart: {totalItems}</p>

      {cart.length === 0 && (
        <p style={{ textAlign: 'center', margin: '30px 0' }}>Your cart is empty.</p>
      )}

      <div>
        {cart.map(item => (
          <div style={itemStyle} key={item.name}>
            <img style={imageStyle} src={item.image} alt={item.name} />
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 5px' }}>{item.name}</h3>
              <p style={{ margin: '0 0 10px' }}>Unit Price: {item.cost}</p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <button style={qtyButtonStyle} onClick={() => handleDecrement(item)}>-</button>
                <span style={{ fontSize: '18px', minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                <button style={qtyButtonStyle} onClick={() => handleIncrement(item)}>+</button>
              </div>

              <p style={{ margin: '0 0 10px', fontWeight: 'bold' }}>
                Subtotal: ${calculateTotalCost(item)}
              </p>

              <button
                style={{ ...buttonStyle, backgroundColor: '#e53935', padding: '8px 18px', fontSize: '14px' }}
                onClick={() => handleRemove(item)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '25px' }}>
        <button style={buttonStyle} onClick={(e) => handleContinueShopping(e)}>
          Continue Shopping
        </button>
        <button style={buttonStyle} onClick={handleCheckoutShopping}>
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;

import { useCart } from "../context/CartContext";
import "./ProductCard.css";

function Cart() {
  const { cartItems, addToCart, decreaseQuantity, clearCart } = useCart();

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <div className="cart-container">
          <ul>
            {cartItems.map((item) => (
              <li key={item.id} className="cart-item">
                <img src={`/images/${item.image}`} alt={item.name} />
                <div>
                  <h3>{item.name}</h3>
                  <p>${item.price}</p>
                  <p>Quantity: {item.quantity}</p>
                  <div>
                    <button onClick={() => addToCart(item)}>➕</button>
                    <button onClick={() => decreaseQuantity(item.id)}>➖</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <h3>Total: ${totalPrice.toFixed(2)}</h3>
          <button onClick={clearCart}>Clear Cart</button>
        </div>
      )}
    </div>
  );
}

export default Cart;

import { useCart } from "../context/CartContext";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { cartItems, addToCart } = useCart();

  // Safe check for product
  if (!product) return null;

  const existingItem = cartItems.find(
    (item) => item.id === product.id
  );

  const imageSrc = product.image ? `/images/${product.image}` : "https://via.placeholder.com/150";

  return (
    <div className="product-card">
      <img
        src={imageSrc}
        alt={product.name}
        className="product-image"
      />
      <h3>{product.name}</h3>
      <p>${product.price}</p>

      {existingItem && <p className="in-cart">In Cart: {existingItem.quantity}</p>}

      <button className="btn" onClick={() => addToCart(product)}>
        {existingItem ? "Add More" : "Add To Cart"}
      </button>
    </div>
  );
}

export default ProductCard;

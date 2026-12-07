import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatInrFromUsd } from "../utils/formatPrice";

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useCart();

  const handleMoveToCart = (item) => {
    addToCart(item);
    toggleWishlist(item);
  };

  const handleMoveAllToCart = () => {
    wishlist.forEach((item) => {
      addToCart(item);
      toggleWishlist(item);
    });
  };

  if (wishlist.length === 0) {
    return (
      <main className="container">
        <div className="status-box">
          <h2>Your wishlist is empty</h2>
          <p>Click the heart icon on any product to save it for later.</p>
          <Link
            to="/"
            className="btn btn-primary"
            style={{ marginTop: "1rem", display: "inline-block" }}
          >
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container">
      <div className="cart-header">
        <h1>Saved Wishlist ({wishlist.length})</h1>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleMoveAllToCart}
        >
          Move All to Cart
        </button>
      </div>

      <section className="product-grid">
        {wishlist.map((item) => (
          <article key={item.id} className="product-card">
            <Link to={`/product/${item.id}`} className="product-img-wrapper">
              <img src={item.image} alt={item.title} loading="lazy" />
            </Link>

            <div className="product-info">
              <span className="product-category">{item.category}</span>
              <Link to={`/product/${item.id}`} className="product-title">
                {item.title}
              </Link>

              <div className="product-meta">
                <span className="product-price">
                  {formatInrFromUsd(item.price)}
                </span>
                <span className="product-rating">★ {item.rating?.rate}</span>
              </div>

              <div className="card-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => handleMoveToCart(item)}
                >
                  Move to Cart
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => toggleWishlist(item)}
                >
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
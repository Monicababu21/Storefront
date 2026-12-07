import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatInrFromUsd } from "../utils/formatPrice";

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const saved = isWishlisted(product.id);

  return (
    <article className="product-card">
      <div className="card-top-row">
        <span className="product-category">{product.category}</span>
        <button
          type="button"
          className={`wishlist-btn ${saved ? "wishlisted" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          title={saved ? "Saved in wishlist" : "Save to wishlist"}
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>

      <Link to={`/product/${product.id}`} className="product-img-wrapper">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>

      <div className="product-info">
        <Link to={`/product/${product.id}`} className="product-title">
          {product.title}
        </Link>

        <div className="product-meta">
          <span className="product-price">{formatInrFromUsd(product.price)}</span>
          <span className="product-rating">
            ★ {product.rating?.rate} <span>({product.rating?.count})</span>
          </span>
        </div>

        <div className="card-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
          <Link to={`/product/${product.id}`} className="btn btn-outline btn-sm">
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
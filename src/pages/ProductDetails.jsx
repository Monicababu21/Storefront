import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { convertUsdToInr, formatInr } from "../utils/formatPrice";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isWishlisted } = useCart();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [qtyToAdd, setQtyToAdd] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        setQtyToAdd(1);

        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) {
          throw new Error("Could not load product details.");
        }

        const rawText = await res.text();
        if (!rawText) {
          throw new Error("Product not found.");
        }

        const data = JSON.parse(rawText);
        setProduct(data);

        const relatedRes = await fetch(
          `https://fakestoreapi.com/products/category/${encodeURIComponent(
            data.category
          )}`
        );
        if (relatedRes.ok) {
          const relatedData = await relatedRes.json();
          setRelated(
            relatedData.filter((item) => item.id !== data.id).slice(0, 4)
          );
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  if (loading) return <Loader text="Loading product details..." />;
  if (error) return <ErrorMessage message={error} />;

  const saved = isWishlisted(product.id);
  const unitPriceInr = convertUsdToInr(product.price);

  const handleAddSelectedQty = () => {
    for (let i = 0; i < qtyToAdd; i += 1) {
      addToCart({ ...product, priceInr: unitPriceInr });
    }
  };

  return (
    <main className="container">
      <Link to="/" className="back-link">
        ← Back to Products
      </Link>

      <div className="details-card">
        <div className="details-img-box">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="details-rating">
            ★ {product.rating?.rate} / 5 ({product.rating?.count} reviews)
          </p>
          <p className="details-price">{formatInr(unitPriceInr)}</p>
          <p className="details-description">{product.description}</p>

          <div className="details-qty-row" style={{ marginBottom: "1rem" }}>
            <span style={{ marginRight: "0.75rem", fontWeight: 600 }}>
              Quantity:
            </span>
            <div className="quantity-controls">
              <button
                type="button"
                onClick={() => setQtyToAdd((prev) => Math.max(1, prev - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span>{qtyToAdd}</span>
              <button
                type="button"
                onClick={() => setQtyToAdd((prev) => prev + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <div className="details-buttons">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleAddSelectedQty}
            >
              Add to Cart ({formatInr(unitPriceInr * qtyToAdd)})
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => toggleWishlist(product)}
            >
              {saved ? "♥ Saved in Wishlist" : "♡ Save to Wishlist"}
            </button>
          </div>

          <div className="delivery-box">
            <span>✓ Free standard delivery across India</span>
            <span>✓ 30-day return policy</span>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="related-section">
          <h2>More in {product.category}</h2>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
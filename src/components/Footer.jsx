import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3 className="brand-logo">Storefront</h3>
          <p className="footer-copy">
            Responsive React storefront powered by Storefront with live cart
            and wishlist state.
          </p>
        </div>
        <div>
          <h4>Navigation</h4>
          <ul className="footer-links">
            <li>
              <Link to="/">Products</Link>
            </li>
            <li>
              <Link to="/wishlist">Wishlist</Link>
            </li>
            <li>
              <Link to="/cart">Shopping Cart</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4>Store Info</h4>
          <p className="footer-copy">
            Demo storefront environment. Cart & checkout run client-side.
          </p>
        </div>
      </div>
    </footer>
  );
}
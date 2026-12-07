import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { convertUsdToInr, formatInr } from "../utils/formatPrice";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart, grandTotal } =
    useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [orderSummary, setOrderSummary] = useState(null);

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const summary = {
      orderId: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: customerName.trim() || "Guest Shopper",
      address: address.trim() || "Standard Address",
      paymentMethod,
      total: grandTotal,
    };
    setOrderSummary(summary);
    clearCart();
    setShowCheckout(false);
    setCustomerName("");
    setAddress("");
  };

  if (cart.length === 0) {
    return (
      <main className="container">
        <div className="status-box">
          <h2>{orderSummary ? "Order Confirmed!" : "Your cart is empty"}</h2>
          {orderSummary ? (
            <div className="order-receipt">
              <p>
                <strong>Order ID:</strong> {orderSummary.orderId}
              </p>
              <p>
                <strong>Customer:</strong> {orderSummary.customerName}
              </p>
              <p>
                <strong>Payment:</strong> {orderSummary.paymentMethod}
              </p>
              <p>
                <strong>Total Paid:</strong> {formatInr(orderSummary.total)}
              </p>
            </div>
          ) : (
            <p>Browse products and add items to get started.</p>
          )}
          <Link
            to="/"
            className="btn btn-primary"
            style={{ marginTop: "1.25rem", display: "inline-block" }}
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <button type="button" onClick={clearCart} className="btn btn-outline">
          Clear Cart
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => {
            const unitInr = item.priceInr ?? convertUsdToInr(item.price);
            return (
              <div key={item.id} className="cart-item">
                <img
                  src={item.image}
                  alt={item.title}
                  className="cart-item-img"
                />
                <div className="cart-item-details">
                  <Link to={`/product/${item.id}`} className="cart-item-title">
                    {item.title}
                  </Link>
                  <p className="cart-item-unit-price">
                    {formatInr(unitInr)} each
                  </p>
                  <div className="quantity-controls">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="cart-item-actions">
                  <p className="cart-item-total">
                    {formatInr(unitInr * item.quantity)}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="btn-remove"
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatInr(grandTotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <hr />
          <div className="summary-row summary-total">
            <span>Grand Total</span>
            <span>{formatInr(grandTotal)}</span>
          </div>

          {!showCheckout ? (
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={() => setShowCheckout(true)}
            >
              Proceed to Checkout
            </button>
          ) : (
            <form onSubmit={handleCheckoutSubmit} className="checkout-form">
              <label className="form-field">
                <span>Full Name</span>
                <input
                  type="text"
                  required
                  placeholder="Alex Morgan"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </label>

              <label className="form-field">
                <span>Shipping Address</span>
                <input
                  type="text"
                  required
                  placeholder="123 Market Street, Suite 4"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </label>

              <label className="form-field">
                <span>Payment Method</span>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="UPI">UPI / Digital Wallet</option>
                  <option value="Card">Credit / Debit Card</option>
                  <option value="Cash on Delivery">Cash on Delivery</option>
                </select>
              </label>

              <button type="submit" className="btn btn-primary btn-full">
                Place Order ({formatInr(grandTotal)})
              </button>
            </form>
          )}
        </aside>
      </div>
    </main>
  );
}
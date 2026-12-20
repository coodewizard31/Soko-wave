import { useState } from "react";
import { Trash2 } from "lucide-react";
import { CategoryIcon } from "./Icons";

const PAYMENT_METHODS = [
  {
    id: "mpesa",
    label: "M-Pesa",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect width="14" height="20" x="5" y="2" rx="2" />
        <path d="M12 18h.01" />
      </svg>
    ),
  },
  {
    id: "card",
    label: "Card",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <line x1="2" x2="22" y1="10" y2="10" />
      </svg>
    ),
  },
  {
    id: "cash",
    label: "Cash",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect width="20" height="12" x="2" y="6" rx="2" />
        <circle cx="12" cy="12" r="2" />
        <path d="M6 12h.01M18 12h.01" />
      </svg>
    ),
  },
];

function Checkout({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onClearCart,
  onShowToast,
}) {
  const [paymentMethod, setPaymentMethod] = useState("mpesa");
  const [phoneOrAddress, setPhoneOrAddress] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const progressPct = Math.min(100, Math.round((discountedSubtotal / 3000) * 100));
  const deliveryFee =
    discountedSubtotal === 0 || discountedSubtotal >= 3000 ? 0 : 250;
  const total = discountedSubtotal + deliveryFee;

  function handleApplyPromo() {
    if (promoInput.trim().toUpperCase() === "WAVE10") {
      setPromoApplied(true);
      onShowToast?.("Promo WAVE10 applied (10% off)");
    } else {
      onShowToast?.("Try promo code WAVE10");
    }
  }

  function handlePlaceOrder(e) {
    e.preventDefault();
    if (cartItems.length === 0) return;
    const orderId = `SKW-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlaced({
      id: orderId,
      total,
      method: PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.label,
      count: cartItems.reduce((s, i) => s + i.qty, 0),
    });
    onClearCart();
    setPromoApplied(false);
    setPromoInput("");
  }

  function handleDone() {
    setOrderPlaced(null);
    setPhoneOrAddress("");
    onClose();
  }

  return (
    <div
      className="drawer-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Your SokoMart bag"
    >
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h2>Your Bag</h2>
            <p className="drawer-sub">
              {discountedSubtotal >= 3000
                ? "You unlocked FREE same-day delivery!"
                : discountedSubtotal > 0
                  ? `Add KSh ${Math.round(3000 - discountedSubtotal).toLocaleString()} more for free delivery`
                  : "Add items from any category"}
            </p>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close bag"
          >
            ✕
          </button>
        </div>

        {orderPlaced ? (
          <div className="order-success">
            <div className="success-badge">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h3>Order Confirmed!</h3>
            <p className="order-id">Ref: {orderPlaced.id}</p>
            <p className="order-summary-text">
              {orderPlaced.count} {orderPlaced.count === 1 ? "item" : "items"} •{" "}
              <strong>KSh {Math.round(orderPlaced.total).toLocaleString()}</strong> via{" "}
              {orderPlaced.method}
            </p>
            <p className="order-eta">
              Your SokoMart rider will dispatch shortly.
            </p>
            <button
              type="button"
              className="btn-primary full-width"
              onClick={handleDone}
            >
              Continue Shopping
            </button>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="empty-state drawer-empty">
            <div className="empty-icon-box">
              <CategoryIcon iconKey="package" />
            </div>
            <h3>Your bag is empty</h3>
            <p>Spin the wheel or search to add fresh items to your bag.</p>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Browse Market
            </button>
          </div>
        ) : (
          <>
            <div className="drawer-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-row">
                  <div className="cart-row-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-meta">
                      KSh {item.price.toLocaleString()} each
                    </div>
                  </div>

                  <div className="qty-stepper small">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, item.qty - 1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, item.qty + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <div className="cart-row-total">
                    KSh {(item.price * item.qty).toLocaleString()}
                  </div>

                  <button
                    type="button"
                    className="cart-remove-btn"
                    onClick={() => onUpdateQty(item.id, 0)}
                    aria-label={`Remove ${item.name} from bag`}
                    title="Remove from bag"
                  >
                    <Trash2 size={14} strokeWidth={2.2} />
                  </button>
                </div>
              ))}
            </div>

            <form className="checkout-footer" onSubmit={handlePlaceOrder}>
              <div className="courier-progress">
                <div className="courier-progress-labels">
                  <span>Free delivery progress</span>
                  <span className="courier-pct">{progressPct}%</span>
                </div>
                <div className="courier-track">
                  <div
                    className="courier-fill"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              <div className="promo-row">
                <input
                  type="text"
                  placeholder="Promo code (WAVE10)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
                <button type="button" onClick={handleApplyPromo}>
                  {promoApplied ? "Applied" : "Apply"}
                </button>
              </div>

              <div className="payment-methods">
                <span className="field-label">Payment Method</span>
                <div className="payment-grid">
                  {PAYMENT_METHODS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`payment-chip ${paymentMethod === m.id ? "active" : ""}`}
                      onClick={() => setPaymentMethod(m.id)}
                    >
                      <span>{m.icon}</span>
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <label className="field-group">
                <span className="field-label">
                  {paymentMethod === "mpesa"
                    ? "M-Pesa Phone & Drop-off Location"
                    : "Delivery Address / Note"}
                </span>
                <input
                  type="text"
                  required
                  placeholder={
                    paymentMethod === "mpesa"
                      ? "e.g. 0712 345 678 · Kilimani"
                      : "e.g. Westlands, Ring Rd"
                  }
                  value={phoneOrAddress}
                  onChange={(e) => setPhoneOrAddress(e.target.value)}
                />
              </label>

              <div className="totals-box">
                <div className="total-line">
                  <span>Subtotal</span>
                  <span>KSh {Math.round(subtotal).toLocaleString()}</span>
                </div>
                {promoApplied && (
                  <div className="total-line promo-line">
                    <span>Promo (WAVE10)</span>
                    <span>−KSh {Math.round(discount).toLocaleString()}</span>
                  </div>
                )}
                <div className="total-line">
                  <span>Delivery</span>
                  <span>
                    {deliveryFee === 0 ? (
                      <strong className="free-text">FREE</strong>
                    ) : (
                      `KSh ${deliveryFee.toLocaleString()}`
                    )}
                  </span>
                </div>
                <div className="total-line grand">
                  <span>Total</span>
                  <span>KSh {Math.round(total).toLocaleString()}</span>
                </div>
              </div>

              <button type="submit" className="btn-primary full-width">
                Checkout · KSh {Math.round(total).toLocaleString()}
              </button>
            </form>
          </>
        )}
      </aside>
    </div>
  );
}

export default Checkout;

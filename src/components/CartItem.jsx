import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { decreaseQuantity, increaseQuantity, removeFromCart } from "../redux/CartSlice";

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="cart-page page-wrap">
      <section className="page-heading cart-heading">
        <span className="eyebrow">YOUR GREEN PICKS</span>
        <h1>Shopping <em>cart.</em></h1>
        <p>{totalItems} {totalItems === 1 ? "plant" : "plants"} in your basket</p>
      </section>

      {items.length === 0 ? (
        <section className="empty-cart">
          <div className="empty-icon">✳</div>
          <h2>Your cart is waiting to grow.</h2>
          <p>Find a leafy friend and make this space a little greener.</p>
          <Link to="/plants" className="button button-dark">Continue shopping <span aria-hidden="true">→</span></Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-list">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <span className="eyebrow">HOUSEPLANT</span>
                  <h2>{item.name}</h2>
                  <p>Unit price: ₹{item.price}</p>
                  <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                    <button onClick={() => dispatch(decreaseQuantity(item.id))} aria-label="Decrease quantity">−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch(increaseQuantity(item.id))} aria-label="Increase quantity">+</button>
                  </div>
                </div>
                <div className="cart-item-end">
                  <strong>₹{item.price * item.quantity}</strong>
                  <button className="remove-button" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
                </div>
              </article>
            ))}
            <Link to="/plants" className="text-link">← Continue shopping</Link>
          </section>

          <aside className="order-summary">
            <span className="eyebrow">YOUR ORDER</span>
            <h2>Order summary</h2>
            <div className="summary-line"><span>Items ({totalItems})</span><strong>₹{totalAmount}</strong></div>
            <div className="summary-line"><span>Delivery</span><strong>Free</strong></div>
            <div className="summary-total"><span>Total</span><strong>₹{totalAmount}</strong></div>
            <button className="button button-dark checkout-button" onClick={() => window.alert("Coming Soon! Checkout will be available soon.")}>Checkout <span aria-hidden="true">→</span></button>
            <p className="secure-note">A little green joy is on its way.</p>
          </aside>
        </div>
      )}
    </main>
  );
}
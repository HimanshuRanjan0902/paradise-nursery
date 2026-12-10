import React from "react";
import { NavLink, Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="navbar">
      <Link to="/" className="brand" aria-label="Paradise Nursery home">
        <span className="brand-mark">✳</span>
        <span>paradise<span className="brand-light">nursery</span></span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/plants">Plants</NavLink>
        <NavLink to="/about">About Us</NavLink>
      </nav>
      <Link to="/cart" className="cart-link" aria-label={`Shopping cart with ${cartCount} items`}>
        <span className="cart-symbol" aria-hidden="true">🛒</span>
        <span className="cart-label">Cart</span>
        <span className="cart-count">{cartCount}</span>
      </Link>
    </header>
  );
}

import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import AboutUs from "./components/AboutUs";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";

function Home() {
  return (
    <main className="hero">
      <div className="hero-shade" />
      <div className="hero-content">
        <span className="eyebrow hero-eyebrow">
          GROW A LITTLE HAPPINESS
        </span>
        <h1>
          Paradise<br />
          <em>Nursery</em>
        </h1>
        <p>
          Thoughtfully chosen plants to make your space feel more like you.
          Bring home a little calm, one leaf at a time.
        </p>
        <Link className="button button-light" to="/plants">
          Get Started <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="hero-note">
        <span>01 / 03</span>
        <span>PLANTS THAT FEEL LIKE HOME</span>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <footer className="site-footer">
        <span className="footer-brand">Paradise Nursery</span>
        <span>Grow beautifully. Live naturally.</span>
        <span>© {new Date().getFullYear()} Paradise Nursery</span>
      </footer>
    </>
  );
}

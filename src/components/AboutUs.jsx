import React from "react";
import { Link } from "react-router-dom";

export default function AboutUs() {
  return (
    <main className="about-page page-wrap">
      <section className="about-hero">
        <div>
          <span className="eyebrow">OUR STORY</span>
          <h1>More green.<br /><em>More life.</em></h1>
          <p>At Paradise Nursery, we believe a little greenery can make a big difference. We help plant lovers bring nature into their homes with thoughtfully selected houseplants and simple, friendly guidance.</p>
          <Link to="/plants" className="button button-dark">Explore our plants <span aria-hidden="true">→</span></Link>
        </div>
        <img src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1100&q=85" alt="Sunlit room filled with indoor plants" />
      </section>
      <section className="values-grid">
        <article><span>01</span><h2>Picked with care</h2><p>We focus on beautiful, home-friendly plants that bring character and calm to your space.</p></article>
        <article><span>02</span><h2>Here to help</h2><p>We make plant shopping approachable, whether this is your first leaf or your fiftieth.</p></article>
        <article><span>03</span><h2>Grow at your pace</h2><p>Find the right plant for your room, routine, and the kind of green you love.</p></article>
      </section>
    </main>
  );
}
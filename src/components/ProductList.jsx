import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/CartSlice";
import { categories } from "../data/plants";

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const addedIds = cartItems.map((item) => item.id);

  return (
    <main className="catalog-page page-wrap">
      <section className="page-heading">
        <span className="eyebrow">THE GREEN COLLECTION</span>
        <h1>Find your <em>happy place.</em></h1>
        <p>Meet your new leafy companions. Choose a plant that feels right at home.</p>
      </section>

      {categories.map((category) => (
        <section className="plant-category" key={category.name}>
          <div className="category-heading">
            <div><h2>{category.name}</h2><p>{category.description}</p></div>
            <span className="plant-total">06 PLANTS</span>
          </div>
          <div className="plant-grid">
            {category.plants.map((plant) => {
              const isAdded = addedIds.includes(plant.id);
              return (
                <article className="plant-card" key={plant.id}>
                  <div className="plant-image-wrap">
                    <img src={plant.image} alt={plant.name} loading="lazy" />
                    <span className="plant-tag">HOUSEPLANT</span>
                  </div>
                  <div className="plant-info">
                    <div className="plant-title-row"><h3>{plant.name}</h3><strong>₹{plant.price}</strong></div>
                    <p>{plant.description}</p>
                    <button
                      className={`button add-button ${isAdded ? "added" : ""}`}
                      onClick={() => dispatch(addToCart(plant))}
                      disabled={isAdded}
                    >
                      {isAdded ? "Added to Cart ✓" : "Add to Cart +"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
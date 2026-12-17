"use client";

import { useState } from "react";
import { ArrowRight, Search, ShoppingBag, SlidersHorizontal } from "lucide-react";

const products = [
  ["Pure Himalayan Desi Ghee", "Desi Ghee", "/assets/ghee.jpg?v=2"],
  ["Wild Himalayan Honey", "Himalayan Honey", "/assets/honey.jpg?v=2"],
  ["Traditional Pahadi Pickle", "Pahadi Pickles", "/assets/pickle.jpg?v=2"],
  ["Himalayan Spice Collection", "Spices", "/assets/spices.jpg?v=2"],
  ["Pahadi Pulses", "Pulses", "/assets/grains.jpg?v=2"],
];

export default function Shop() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const visible = products.filter(([name, group]) =>
    (category === "All" || group === category) &&
    name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="shop-page">
      <header className="shop-nav">
        <a className="shop-logo" href="/">BISHT <small>NATURALS</small></a>
        <nav><a href="/">Home</a><a href="/shop">Shop</a><a href="/#story">Our Story</a></nav>
        <a className="shop-bag" href="/"><ShoppingBag /></a>
      </header>
      <section className="shop-hero">
        <div><small>THE HIMALAYAN COLLECTION</small><h1>Shop the <em>Goodness</em></h1></div>
      </section>
      <section className="shop-tools">
        <div className="shop-search"><Search /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" /></div>
        <div className="shop-filters">
          {["All", "Desi Ghee", "Himalayan Honey", "Pahadi Pickles", "Spices", "Pulses"].map((item) => (
            <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        <button className="filter-icon"><SlidersHorizontal /> Filters</button>
      </section>
      <section className="shop-grid">
        {visible.map(([name, group, image]) => (
          <article className="shop-card" key={name}>
            <div className="shop-card-image"><span>Demo product</span><img src={image} alt={name} /></div>
            <small>{group}</small>
            <h2>{name}</h2>
            <p>Size and price to be confirmed</p>
            <a href={`https://wa.me/919286255771?text=${encodeURIComponent(`Namaste Bisht Naturals! I am interested in ${name}. Please share availability and delivery details.`)}`} target="_blank" rel="noreferrer">Order on WhatsApp <ArrowRight /></a>
          </article>
        ))}
      </section>
      <p className="shop-demo">Demo catalogue - prices and availability shown only after merchant confirmation.</p>
    </main>
  );
}

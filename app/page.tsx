"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Camera,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  category: string;
  image: string;
  price: string;
  variant: string;
};

const products: Product[] = [
  { id: 1, name: "Pure Himalayan Desi Ghee", category: "Desi Ghee", image: "/assets/ghee.jpg?v=2", price: "Demo price", variant: "Size to be confirmed" },
  { id: 2, name: "Wild Himalayan Honey", category: "Himalayan Honey", image: "/assets/honey.jpg?v=2", price: "Demo price", variant: "Size to be confirmed" },
  { id: 3, name: "Traditional Pahadi Pickle", category: "Pahadi Pickles", image: "/assets/pickle.jpg?v=2", price: "Demo price", variant: "Size to be confirmed" },
  { id: 4, name: "Himalayan Spice Collection", category: "Spices", image: "/assets/spices.jpg?v=2", price: "Demo price", variant: "Size to be confirmed" },
  { id: 5, name: "Pahadi Pulses", category: "Pulses", image: "/assets/grains.jpg?v=2", price: "Demo price", variant: "Weight to be confirmed" },
];

const categories = [
  { name: "Desi Ghee", text: "Golden, aromatic and rooted in mountain tradition.", image: "/assets/ghee.jpg?v=2" },
  { name: "Himalayan Honey", text: "Raw, natural sweetness from Himalayan blooms.", image: "/assets/honey.jpg?v=2" },
  { name: "Pahadi Pickles", text: "Bold family recipes with a true taste of the hills.", image: "/assets/pickle.jpg?v=2" },
  { name: "Himalayan Spices", text: "Fragrant spices, selected for honest everyday flavour.", image: "/assets/spices.jpg?v=2" },
  { name: "Pahadi Pulses", text: "Wholesome grains nurtured by mountain soil.", image: "/assets/grains.jpg?v=2" },
];

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <a href="/" className={`brand ${light ? "brand-light" : ""}`} aria-label="Bisht Naturals home">
      <span className="brand-seal">
        <svg viewBox="0 0 64 64" role="img" aria-label="Bisht Naturals monogram">
          <path d="M32 9C20 16 13 27 14 39c1 9 8 16 18 16s17-7 18-16C51 27 44 16 32 9Z" />
          <path d="M32 19v28M32 31c-7-1-12-5-15-10M32 36c7-1 12-5 15-10" />
          <text x="32" y="52">BN</text>
        </svg>
      </span>
      <span>
        <strong>BISHT</strong>
        <small>NATURALS</small>
      </span>
    </a>
  );
}

function ProductJar({ type = "ghee", small = false }: { type?: string; small?: boolean }) {
  const tone =
    type.includes("Honey") ? "honey" :
    type.includes("Pickle") ? "pickle" :
    type.includes("Spice") ? "spice" : "ghee";
  return (
    <div className={`jar-scene ${small ? "jar-small" : ""}`}>
      <div className={`jar jar-${tone}`}>
        <div className="jar-lid"><span /></div>
        <div className="jar-neck" />
        <div className="jar-glass">
          <div className="jar-shine" />
          <div className="jar-label">
            <BrandMark />
            <b>{tone === "ghee" ? "DESI GHEE" : tone === "honey" ? "HONEY" : tone === "pickle" ? "PAHADI\nPICKLE" : "HIMALAYAN\nSPICES"}</b>
            <small>FROM UTTARAKHAND</small>
          </div>
        </div>
      </div>
      <div className="jar-shadow" />
    </div>
  );
}

export default function Home() {
  const [intro, setIntro] = useState(() =>
    typeof window === "undefined" ? true : !sessionStorage.getItem("bn-intro")
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState<number[]>([]);

  const closeIntro = () => {
    sessionStorage.setItem("bn-intro", "1");
    setIntro(false);
  };

  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const filteredProducts = useMemo(
    () => products.filter((product) =>
      `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase())
    ),
    [search]
  );

  const updateCart = (id: number, change: number) => {
    setCart((current) => {
      const next = Math.max(0, (current[id] || 0) + change);
      return { ...current, [id]: next };
    });
  };

  const whatsappUrl = (product?: Product) => {
    const base = "https://wa.me/919286255771";
    const message = product
      ? `Namaste Bisht Naturals! I am interested in ${product.name}. Please share availability and delivery details.`
      : "Namaste Bisht Naturals! I am interested in your Himalayan products. Please share more details.";
    return `${base}?text=${encodeURIComponent(message)}`;
  };

  return (
    <>
      <AnimatePresence>
        {intro && (
          <motion.div className="intro" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
            <div className="intro-mountains"><i /><i /><i /></div>
            <motion.div className="intro-brand" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7 }}>
              <BrandMark light />
              <p>From the Heart of the Himalayas</p>
            </motion.div>
            <button className="skip-intro" onClick={closeIntro}>Skip</button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="announcement">Complimentary care note on every Himalayan order <span>•</span> Delivery details confirmed at checkout</div>

      <header className="nav-shell">
        <BrandMark />
        <nav className={menuOpen ? "nav-open" : ""} aria-label="Primary navigation">
          <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="/shop" onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#roots" onClick={() => setMenuOpen(false)}>Himalayan Roots</a>
          <a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <div className="nav-actions">
          <button onClick={() => setSearchOpen(true)} aria-label="Search"><Search /></button>
          <button aria-label="Account"><UserRound /></button>
          <button className="bag-button" onClick={() => setCartOpen(true)} aria-label={`Shopping bag with ${cartCount} items`}>
            <ShoppingBag /><b>{cartCount}</b>
          </button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main>
        <section className="hero">
          <img className="hero-bg" src="/assets/hero-mountains.jpg" alt="Cinematic Himalayan mountain landscape" />
          <div className="hero-overlay" />
          <div className="hero-grain" />
          <motion.div className="hero-copy" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.2 }}>
            <div className="eyebrow"><span /> HIMALAYAN GOODNESS</div>
            <h1>Pure Himalayan Goodness.<br /><em>Delivered to Your Doorstep.</em></h1>
            <p className="hindi">पहाड़ों का स्वाद, आपके घर तक।</p>
            <p className="hero-description">Discover traditional Pahadi flavours, inspired by the rich food heritage of Uttarakhand.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="/shop">Explore Our Products <ArrowRight /></a>
              <a className="button button-ghost" href={whatsappUrl()} target="_blank" rel="noreferrer">Order on WhatsApp</a>
            </div>
          </motion.div>

          <motion.div className="hero-products" initial={{ opacity: 0, scale: 0.92, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.35 }}>
            <div className="sun-disc" />
            <motion.div className="product-float jar-main" animate={{ y: [0, -12, 0], rotate: [-1, 1, -1] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
              <ProductJar type="ghee" />
            </motion.div>
            <motion.div className="product-float jar-side-left" animate={{ y: [0, -8, 0], rotate: [2, -2, 2] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
              <ProductJar type="Honey" small />
            </motion.div>
            <motion.div className="product-float jar-side-right" animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
              <ProductJar type="Pickle" small />
            </motion.div>
            <div className="wood-platform"><span>EST. IN THE HIMALAYAS</span></div>
            <div className="floating-leaf leaf-a">❧</div>
            <div className="floating-leaf leaf-b">❧</div>
          </motion.div>
        </section>

        <section className="categories section" id="shop">
          <div className="section-heading">
            <div className="eyebrow dark"><span /> OUR COLLECTION</div>
            <h2>Discover the Taste<br />of the <em>Himalayas</em></h2>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <motion.article className="category-card" key={category.name} whileHover={{ y: -8 }} transition={{ duration: 0.25 }}>
                <div className="category-image">
                  <img src={category.image} alt={`${category.name} collection`} />
                  <div className="category-number">0{index + 1}</div>
                </div>
                <div className="category-copy">
                  <h3>{category.name}</h3>
                  <p>{category.text}</p>
                  <a href="/shop">Shop Now <ArrowRight /></a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="products-section section">
          <div className="section-heading split-heading">
            <div>
              <div className="eyebrow dark"><span /> CURATED FOR YOU</div>
              <h2>Bring Home the Goodness<br />of the <em>Mountains</em></h2>
            </div>
            <a className="text-link" href="/shop">View all products <ArrowRight /></a>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <span className="demo-tag">Demo product</span>
                  <button className={wishlist.includes(product.id) ? "heart active" : "heart"} onClick={() => setWishlist((items) => items.includes(product.id) ? items.filter((id) => id !== product.id) : [...items, product.id])} aria-label="Add to wishlist">
                    <Heart fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
                  </button>
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <p>{product.category}</p>
                  <h3>{product.name}</h3>
                  <div className="product-meta"><span>{product.variant}</span><strong>{product.price}</strong></div>
                  <div className="product-actions">
                    <button onClick={() => updateCart(product.id, 1)}>Add to Cart</button>
                    <button onClick={() => window.open(whatsappUrl(product), "_blank", "noopener,noreferrer")}>Buy Now</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="demo-note">Product prices, sizes, stock and claims shown here are unverified demo data until the official catalogue is supplied.</p>
        </section>

        <section className="journey" id="roots">
          <div className="journey-sticky">
            <img src="/assets/himalayan-valley.jpg" alt="Illustrative Himalayan valley landscape" />
            <div className="journey-overlay" />
            <div className="journey-content">
              <div className="eyebrow light"><span /> THE JOURNEY</div>
              <h2>A Journey from the Mountains<br />to <em>Your Home</em></h2>
              <div className="journey-scenes">
                {["The Himalayas", "Traditional Heritage", "Careful Packaging", "Delivered to You"].map((scene, index) => (
                  <div className={index === 0 ? "journey-step active" : "journey-step"} key={scene}>
                    <b>0{index + 1}</b><span>{scene}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="story section" id="story">
          <div className="story-art">
            <img src="/assets/village.jpg" alt="Illustrative Uttarakhand village landscape" />
            <div className="story-seal">HIMALAYAN<br />HERITAGE</div>
          </div>
          <div className="story-copy">
            <div className="eyebrow dark"><span /> OUR STORY</div>
            <h2>Rooted in the Mountains.<br />Connected by <em>Tradition.</em></h2>
            <p>Bisht Naturals brings the traditional flavours of Uttarakhand closer to your home. Inspired by Himalayan heritage, our products celebrate the familiar tastes and traditions of the mountains.</p>
            <a className="button button-green" href="#roots">Discover Our Roots <ArrowRight /></a>
          </div>
        </section>

        <section className="trust section">
          <div className="trust-heading">
            <div className="eyebrow dark"><span /> THE BISHT PROMISE</div>
            <h2>Why choose <em>Bisht Naturals</em></h2>
          </div>
          <div className="trust-grid">
            {[
              ["01", "Himalayan Heritage", "Inspired by Uttarakhand traditions"],
              ["02", "Pahadi Flavours", "A celebration of regional taste"],
              ["03", "Quality-Focused", "Care at every chosen step"],
              ["04", "Carefully Packed", "Thoughtful, considered delivery"],
            ].map(([number, title, text]) => (
              <div className="trust-card" key={title}>
                <span>{number}</span><div className="trust-icon">✦</div><h3>{title}</h3><p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="reviews section" id="reviews">
          <div className="reviews-copy">
            <div className="eyebrow dark"><span /> FROM THE COMMUNITY</div>
            <h2>Loved Beyond<br />the <em>Mountains</em></h2>
            <p>Genuine customer stories will appear here only after they are supplied and approved.</p>
            <div className="review-arrows"><button aria-label="Previous review"><ChevronLeft /></button><button aria-label="Next review"><ChevronRight /></button></div>
          </div>
          <div className="review-placeholder">
            <Camera />
            <span>Instagram reviews</span>
            <p>Verified reels and customer names will be published here only with permission.</p>
            <a href="https://www.instagram.com/bishtnaturals/" target="_blank" rel="noreferrer">Visit @bishtnaturals</a>
          </div>
        </section>

        <section className="order-section section">
          <div className="section-heading centered">
            <div className="eyebrow dark"><span /> SIMPLE & PERSONAL</div>
            <h2>From Our Mountains<br />to <em>Your Doorstep</em></h2>
          </div>
          <div className="order-steps">
            {[
              ["1", "Explore", "Browse Himalayan ghee, honey, pickles, spices and pulses."],
              ["2", "Place Your Order", "Choose website checkout or a personal WhatsApp order."],
              ["3", "Get Delivered", "Receive your carefully packed Pahadi products."],
            ].map(([number, title, text]) => (
              <div className="order-step" key={title}><b>{number}</b><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandMark light />
            <p>Traditional Himalayan and Pahadi food products, bringing Uttarakhand flavours closer to home.</p>
            <div className="socials"><a href="https://www.instagram.com/bishtnaturals/" target="_blank" rel="noreferrer" aria-label="Instagram"><Camera /></a></div>
          </div>
          <div><h3>Shop</h3><a href="/shop">Desi Ghee</a><a href="/shop">Himalayan Honey</a><a href="/shop">Pahadi Pickles</a><a href="/shop">Spices</a><a href="/shop">Pulses</a></div>
          <div><h3>Explore</h3><a href="#story">Our Story</a><a href="#roots">Himalayan Roots</a><a href="#reviews">Reviews</a><a href="/shop">Bulk Orders</a></div>
          <div><h3>Help</h3><a href="/faq">FAQs</a><a href="/shipping">Shipping Policy</a><a href="/refunds">Refund & Cancellation</a><a href="/privacy">Privacy Policy</a></div>
          <div className="newsletter"><h3>Mountain letters</h3><p>Seasonal stories and product updates.</p><form onSubmit={(event) => event.preventDefault()}><input aria-label="Email address" type="email" placeholder="Your email address" /><button aria-label="Subscribe"><ArrowRight /></button></form></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Bisht Naturals. All rights reserved.</span><span>From the Heart of the Himalayas, With Love.</span></div>
      </footer>

      <a className="whatsapp-float" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Order on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3A13 13 0 0 0 5 22.8L3.2 29l6.4-1.7A13 13 0 1 0 16 3Zm7.5 18.2c-.3.9-1.7 1.7-2.4 1.8-.6.1-1.4.2-4.6-1-3.9-1.5-6.4-5.5-6.6-5.8-.2-.3-1.6-2.1-1.6-4s1-2.8 1.4-3.2c.3-.3.8-.5 1.1-.5h.8c.3 0 .6 0 .8.7.3.8 1 2.5 1.1 2.7.1.2.1.5 0 .7-.1.3-.2.5-.4.7l-.6.7c-.2.2-.4.4-.2.8.2.3 1 1.6 2.1 2.6 1.4 1.3 2.6 1.7 3 1.9.3.2.6.1.8-.1l1-1.2c.3-.3.5-.3.8-.2.3.1 2.1 1 2.5 1.2.3.2.5.3.6.5.1.2.1.9-.2 1.8Z" /></svg>
        <span>WhatsApp</span>
      </a>

      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} />
            <motion.aside className="cart-drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }}>
              <div className="drawer-head"><div><small>YOUR SELECTION</small><h2>Shopping Bag</h2></div><button onClick={() => setCartOpen(false)} aria-label="Close cart"><X /></button></div>
              {cartCount === 0 ? (
                <div className="empty-cart"><ShoppingBag /><h3>Your bag is empty</h3><p>Discover flavours rooted in the Himalayas.</p><button onClick={() => setCartOpen(false)}>Continue Shopping</button></div>
              ) : (
                <div className="cart-items">
                  {products.filter((product) => cart[product.id]).map((product) => (
                    <div className="cart-item" key={product.id}>
                      <img src={product.image} alt="" />
                      <div><h3>{product.name}</h3><p>{product.variant}</p><div className="quantity"><button onClick={() => updateCart(product.id, -1)}><Minus /></button><span>{cart[product.id]}</span><button onClick={() => updateCart(product.id, 1)}><Plus /></button></div></div>
                      <strong>{product.price}</strong>
                    </div>
                  ))}
                  <a className="checkout-button" href={whatsappUrl()} target="_blank" rel="noreferrer">Checkout via WhatsApp</a>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {searchOpen && (
          <motion.div className="search-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="search-close" onClick={() => setSearchOpen(false)} aria-label="Close search"><X /></button>
            <div className="search-inner">
              <small>SEARCH BISHT NATURALS</small>
              <div className="search-input"><Search /><input autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="What are you looking for?" /></div>
              <div className="search-results">
                {filteredProducts.map((product) => (
                  <button key={product.id} onClick={() => { setSearchOpen(false); updateCart(product.id, 1); }}><img src={product.image} alt="" /><span><b>{product.name}</b><small>{product.category}</small></span><Plus /></button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

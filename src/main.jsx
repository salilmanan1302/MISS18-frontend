import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Menu, Search, Heart, UserRound, ShoppingBag, X, ArrowRight,
  Plus, Minus, Trash2, Instagram, Facebook, Youtube, SlidersHorizontal,
  ChevronDown, Star, Truck, RefreshCw, ShieldCheck
} from "lucide-react";
import "./styles.css";

const categories = [
  { name: "Tops & Shirts", key: "Tops", image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1000&q=85", note: "Elevated everyday essentials" },
  { name: "Trousers", key: "Trousers", image: "https://images.unsplash.com/photo-1506629905607-d9a9d7e5a3d5?auto=format&fit=crop&w=1000&q=85", note: "Made for all-day movement" },
  { name: "Blazers", key: "Blazers", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=85", note: "A sharper point of view" },
  { name: "Dresses", key: "Dresses", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1000&q=85", note: "Effortless, from day to night" },
];

const products = [
  { id: 1, name: "The Everyday Linen Shirt", category: "Tops", price: 2490, color: "Ivory", image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=85", tag: "BESTSELLER" },
  { id: 2, name: "Tailored Wide-Leg Trousers", category: "Trousers", price: 3290, color: "Olive", image: "https://images.unsplash.com/photo-1506629905607-d9a9d7e5a3d5?auto=format&fit=crop&w=900&q=85", tag: "NEW" },
  { id: 3, name: "The Sculpted Blazer", category: "Blazers", price: 5490, color: "Sand", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85", tag: "LIMITED EDITION" },
  { id: 4, name: "Soft Structure Midi Dress", category: "Dresses", price: 3990, color: "Black", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=85", tag: "NEW" },
  { id: 5, name: "Relaxed Cotton Poplin", category: "Tops", price: 2190, color: "Blue", image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=85" },
  { id: 6, name: "The Weekend Knit", category: "Tops", price: 2890, color: "Sage", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85" },
  { id: 7, name: "Modern Straight Denim", category: "Trousers", price: 2990, color: "Indigo", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85" },
  { id: 8, name: "Evening Edit Top", category: "Tops", price: 2790, color: "Burgundy", image: "https://images.unsplash.com/photo-1564257577-0a1e1c9d4a9f?auto=format&fit=crop&w=900&q=85", tag: "NEW" },
];

const money = value => `₹${value.toLocaleString("en-IN")}`;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [panel, setPanel] = useState("");
  const [selected, setSelected] = useState(null);
  const [size, setSize] = useState("M");
  const [toast, setToast] = useState("");
  const [email, setEmail] = useState("");

  const filtered = useMemo(() => {
    let list = products.filter(p =>
      (activeCategory === "All" ||
       (activeCategory === "New Arrivals" ? p.tag === "NEW" : p.category === activeCategory)) &&
      `${p.name} ${p.category} ${p.color}`.toLowerCase().includes(search.toLowerCase())
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeCategory, search, sort]);

  const cartCount = cart.reduce((n, item) => n + item.qty, 0);
  const cartTotal = cart.reduce((n, item) => n + item.price * item.qty, 0);
  const notify = message => {
    setToast(message);
    window.clearTimeout(window.__miss18Toast);
    window.__miss18Toast = window.setTimeout(() => setToast(""), 2400);
  };
  const addToCart = (product, chosenSize = "M") => {
    setCart(old => {
      const found = old.find(item => item.id === product.id && item.size === chosenSize);
      return found
        ? old.map(item => item === found ? { ...item, qty: item.qty + 1 } : item)
        : [...old, { ...product, size: chosenSize, qty: 1 }];
    });
    notify("Added to your bag");
  };
  const updateQty = (id, chosenSize, delta) =>
    setCart(old => old.map(item =>
      item.id === id && item.size === chosenSize ? { ...item, qty: item.qty + delta } : item
    ).filter(item => item.qty > 0));
  const toggleWish = id =>
    setWishlist(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  const shop = category => {
    setActiveCategory(category);
    setSearch("");
    setMenuOpen(false);
    setPanel("");
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };
  const openProduct = product => { setSelected(product); setSize("M"); };

  return (
    <>
      <div className="announcement">
        <span>COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹2,999</span>
        <i>✦</i>
        <span>A NEW SEASON, A NEW STORY</span>
      </div>

      <header className="site-header">
        <button className="icon-button menu-trigger" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu /></button>
        <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>MISS<span>18</span></button>
        <div className="header-actions">
          <button className="icon-button" aria-label="Search" onClick={() => setSearchOpen(v => !v)}><Search /></button>
          <button className="icon-button count-icon" aria-label="Wishlist" onClick={() => setPanel("wishlist")}><Heart /><i>{wishlist.length}</i></button>
          <button className="icon-button account-button" aria-label="Account" onClick={() => notify("Account experience will be added in the next phase.")}><UserRound /></button>
          <button className="icon-button count-icon" aria-label="Shopping bag" onClick={() => setPanel("cart")}><ShoppingBag /><i>{cartCount}</i></button>
        </div>
      </header>

      {searchOpen && (
        <div className="search-bar">
          <Search size={18} />
          <input autoFocus value={search} onChange={e => { setSearch(e.target.value); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }} placeholder="Search products, categories..." />
          <button onClick={() => { setSearch(""); setSearchOpen(false); }} aria-label="Close search"><X /></button>
        </div>
      )}

      <main>
        <section className="hero">
          <img className="hero-image" src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2200&q=90" alt="MISS18 fashion campaign" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">THE NEW SEASON STARTS HERE</p>
            <h1>Made to<br />move with you.</h1>
            <p className="hero-subtitle">Considered pieces. Confident everyday style.</p>
            <button className="light-button" onClick={() => shop("All")}>DISCOVER THE COLLECTION <ArrowRight size={16} /></button>
          </div>
          <div className="hero-caption">MISS18 / THE NEW SEASON EDIT</div>
        </section>

        <section className="category-block" id="collections">
          <div className="section-heading">
            <p className="eyebrow">A WARDROBE, REIMAGINED</p>
            <h2>Find your kind of style.</h2>
            <p>Thoughtful silhouettes for wherever the day takes you.</p>
          </div>
          <div className="category-grid">
            {categories.map(item => (
              <button className="category-card" key={item.key} onClick={() => shop(item.key)}>
                <img src={item.image} alt={item.name} />
                <span className="category-copy"><small>{item.note}</small><b>{item.name}</b><em>EXPLORE <ArrowRight size={14} /></em></span>
              </button>
            ))}
          </div>
        </section>

        <section className="editorial-pair">
          <button className="editorial-card" onClick={() => shop("New Arrivals")}>
            <img src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1200&q=90" alt="New arrivals collection" />
            <span><small>JUST LANDED</small><b>New arrivals</b><em>SHOP THE EDIT <ArrowRight size={15} /></em></span>
          </button>
          <button className="editorial-card" onClick={() => shop("Tops")}>
            <img src="https://images.unsplash.com/photo-1566206091558-7f218b696731?auto=format&fit=crop&w=1200&q=90" alt="Evening edit collection" />
            <span><small>AFTER HOURS, ELEVATED</small><b>The evening edit</b><em>DISCOVER MORE <ArrowRight size={15} /></em></span>
          </button>
        </section>

        <section className="wide-feature flex-feature">
          <img src="https://images.unsplash.com/photo-1506629905607-d9a9d7e5a3d5?auto=format&fit=crop&w=1800&q=90" alt="Tailored trousers collection" />
          <div className="feature-copy"><p className="eyebrow">COMFORT IN EVERY MOVE</p><h2>Flex, your way.</h2><button className="text-button" onClick={() => shop("Trousers")}>SHOP TROUSERS <ArrowRight size={16} /></button></div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <p className="eyebrow">THE MISS18 EDIT</p>
            <h2>Pieces to love.</h2>
            <p>Meet the styles you'll reach for, again and again.</p>
          </div>
          <div className="shop-toolbar">
            <div className="shop-filters">
              {["All", "New Arrivals", "Tops", "Trousers", "Blazers", "Dresses"].map(cat => (
                <button className={activeCategory === cat ? "active" : ""} key={cat} onClick={() => setActiveCategory(cat)}>{cat}</button>
              ))}
            </div>
            <label className="sort-control"><SlidersHorizontal size={15} /><span>Sort</span>
              <select value={sort} onChange={e => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
                <option value="az">Name: A to Z</option>
              </select>
            </label>
          </div>

          {filtered.length ? (
            <div className="product-grid">
              {filtered.map(product => (
                <article className="product-card" key={product.id}>
                  <div className="product-photo" onClick={() => openProduct(product)}>
                    <img src={product.image} alt={product.name} />
                    {product.tag && <small className="product-tag">{product.tag}</small>}
                    <button className={`wish-button ${wishlist.includes(product.id) ? "wished" : ""}`} aria-label="Add to wishlist" onClick={e => { e.stopPropagation(); toggleWish(product.id); }}>
                      <Heart size={18} fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
                    </button>
                    <button className="quick-add" onClick={e => { e.stopPropagation(); addToCart(product); }}>QUICK ADD <Plus size={14} /></button>
                  </div>
                  <div className="product-info" onClick={() => openProduct(product)}>
                    <p>{product.category.toUpperCase()} <span>{product.color}</span></p>
                    <h3>{product.name}</h3>
                    <strong>{money(product.price)}</strong>
                  </div>
                </article>
              ))}
            </div>
          ) : <p className="no-results">No matching pieces. Try another search.</p>}
        </section>

        <section className="work-feature">
          <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2000&q=90" alt="Modern workwear collection" />
          <div className="feature-copy"><p className="eyebrow">THE MODERN WORK EDIT</p><h2>Confidence,<br />tailored.</h2><button className="light-button" onClick={() => shop("Blazers")}>SHOP WORKWEAR <ArrowRight size={16} /></button></div>
        </section>

        <section className="brand-values">
          <div><Truck /><h3>Complimentary shipping</h3><p>On orders above ₹2,999</p></div>
          <div><RefreshCw /><h3>Easy returns</h3><p>A little more peace of mind</p></div>
          <div><ShieldCheck /><h3>Secure checkout</h3><p>Your details stay protected</p></div>
        </section>

        <section className="review-section">
          <p className="eyebrow">KIND WORDS, ALWAYS</p>
          <h2>Made for real life. Loved in real life.</h2>
          <div className="review-grid">
            <article><div className="stars"><Star /><Star /><Star /><Star /><Star /></div><p>“The fit feels considered and the fabric is beautiful. Pieces I can wear all day.”</p><b>— A happy customer</b></article>
            <article><div className="stars"><Star /><Star /><Star /><Star /><Star /></div><p>“Effortless to style and so versatile. The kind of wardrobe staples I was looking for.”</p><b>— A happy customer</b></article>
            <article><div className="stars"><Star /><Star /><Star /><Star /><Star /></div><p>“Thoughtful details, flattering cuts and an elevated feel without trying too hard.”</p><b>— A happy customer</b></article>
          </div>
          <small className="demo-note">Sample testimonials shown for demonstration.</small>
        </section>

        <section className="store-section">
          <div className="store-image"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=90" alt="Fashion boutique interior" /></div>
          <div className="store-copy"><p className="eyebrow">COME SAY HELLO</p><h2>Find us<br />near you.</h2><p>Discover the MISS18 experience in person. Store locations and timings will be updated here.</p><div className="city-list"><span>AHMEDABAD</span><span>BANGALORE</span><span>DELHI NCR</span><span>JAIPUR</span><span>MUMBAI</span><span>PUNE</span><span>CHANDIGARH</span></div></div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand"><span className="brand footer-wordmark">MISS<span>18</span></span><p>Considered style for every version of you.</p><div className="social-links"><a href="#instagram" aria-label="Instagram"><Instagram /></a><a href="#facebook" aria-label="Facebook"><Facebook /></a><a href="#youtube" aria-label="YouTube"><Youtube /></a></div></div>
          <div className="footer-column"><h3>SHOP</h3><a href="#shop" onClick={() => shop("Tops")}>Tops & Shirts</a><a href="#shop" onClick={() => shop("Dresses")}>Dresses</a><a href="#shop" onClick={() => shop("Trousers")}>Trousers</a><a href="#shop" onClick={() => shop("Blazers")}>Blazers</a></div>
          <div className="footer-column"><h3>MISS18</h3><a href="#collections">Our collections</a><a href="#story">Our story</a><a href="#stores">Store locator</a><a href="#journal">Journal</a></div>
          <div className="footer-column"><h3>NEED HELP?</h3><a href="#contact">Contact us</a><a href="#shipping">Shipping policy</a><a href="#returns">Returns & exchange</a><a href="#privacy">Privacy policy</a></div>
          <div className="footer-column newsletter"><h3>THE MISS18 LETTER</h3><p>First looks, new arrivals and notes from our world.</p><form onSubmit={e => { e.preventDefault(); notify("Thanks for subscribing!"); setEmail(""); }}><input type="email" required placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)} /><button aria-label="Subscribe"><ArrowRight size={17} /></button></form><small>By subscribing, you agree to receive brand updates.</small></div>
        </div>
        <div className="footer-bottom"><span>© 2026 MISS18. ALL RIGHTS RESERVED.</span><span>INDIA · INR ₹</span><span>MADE WITH CARE.</span></div>
      </footer>

      <nav className="mobile-bottom-nav">
        <button className="selected" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><span>⌂</span>HOME</button>
        <button onClick={() => shop("All")}><span>▦</span>EXPLORE</button>
        <button onClick={() => shop("New Arrivals")}><span>☆</span>NEW</button>
        <button onClick={() => setPanel("wishlist")}><span>♡</span>WISHLIST</button>
        <button onClick={() => setPanel("cart")}><span>♧</span>CART</button>
      </nav>

      {menuOpen && <div className="scrim" onClick={() => setMenuOpen(false)}><aside className="side-panel menu-panel" onClick={e => e.stopPropagation()}><div className="panel-heading"><span className="brand">MISS<span>18</span></span><button className="icon-button" onClick={() => setMenuOpen(false)}><X /></button></div><p className="eyebrow">SHOP BY CATEGORY</p>{["New Arrivals", "Tops", "Trousers", "Blazers", "Dresses"].map(cat => <button className="menu-link" key={cat} onClick={() => shop(cat)}>{cat}<ArrowRight size={16} /></button>)}</aside></div>}

      {panel && <div className="scrim" onClick={() => setPanel("")}><aside className="side-panel" onClick={e => e.stopPropagation()}><div className="panel-heading"><h3>{panel === "cart" ? `YOUR BAG (${cartCount})` : `YOUR WISHLIST (${wishlist.length})`}</h3><button className="icon-button" onClick={() => setPanel("")}><X /></button></div>
        {panel === "cart" ? (cart.length ? <><div className="panel-items">{cart.map(item => <div className="cart-item" key={`${item.id}-${item.size}`}><img src={item.image} alt={item.name} /><div><h4>{item.name}</h4><p>Size: {item.size} · {item.color}</p><b>{money(item.price)}</b><div className="quantity"><button onClick={() => updateQty(item.id, item.size, -1)}><Minus size={13} /></button>{item.qty}<button onClick={() => updateQty(item.id, item.size, 1)}><Plus size={13} /></button><button onClick={() => updateQty(item.id, item.size, -item.qty)}><Trash2 size={13} /></button></div></div></div>)}</div><div className="cart-total"><p>Subtotal <b>{money(cartTotal)}</b></p><small>Shipping and taxes calculated at checkout.</small><button className="dark-button" onClick={() => notify("Checkout will be connected in the next development phase.")}>CONTINUE TO CHECKOUT <ArrowRight size={16} /></button></div></> : <div className="empty-panel"><ShoppingBag /><h3>Your bag is waiting.</h3><p>You have no items in your bag yet.</p><button className="dark-button" onClick={() => shop("All")}>EXPLORE COLLECTION</button></div>) : (wishlist.length ? <div className="panel-items">{products.filter(p => wishlist.includes(p.id)).map(p => <div className="cart-item" key={p.id}><img src={p.image} alt={p.name} /><div><h4>{p.name}</h4><b>{money(p.price)}</b><button className="move-to-bag" onClick={() => { addToCart(p); toggleWish(p.id); }}>ADD TO BAG</button></div></div>)}</div> : <div className="empty-panel"><Heart /><h3>Save what you love.</h3><p>Your favourite pieces will appear here.</p><button className="dark-button" onClick={() => shop("All")}>DISCOVER THE COLLECTION</button></div>)}
      </aside></div>}

      {selected && <div className="scrim modal-scrim" onClick={() => setSelected(null)}><div className="product-modal" onClick={e => e.stopPropagation()}><button className="modal-close icon-button" onClick={() => setSelected(null)}><X /></button><img src={selected.image} alt={selected.name} /><div className="modal-details"><p className="eyebrow">{selected.category.toUpperCase()}</p><h2>{selected.name}</h2><b>{money(selected.price)}</b><p>A versatile wardrobe piece designed to bring comfort and confidence to your everyday style.</p><label>SELECT SIZE</label><div className="size-options">{["XS", "S", "M", "L", "XL"].map(s => <button className={size === s ? "chosen" : ""} key={s} onClick={() => setSize(s)}>{s}</button>)}</div><button className="dark-button" onClick={() => { addToCart(selected, size); setSelected(null); setPanel("cart"); }}>ADD TO BAG — {money(selected.price)} <ShoppingBag size={16} /></button></div></div></div>}

      {toast && <div className="toast">{toast}<button onClick={() => setToast("")}><X size={14} /></button></div>}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);

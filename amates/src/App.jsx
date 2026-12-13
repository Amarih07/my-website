import { FaHome, FaFemale, FaMale, FaShoePrints, FaShoppingBag, FaInfoCircle, FaShoppingCart, FaSearch, FaTruck, FaWhatsapp, FaPhone } from 'react-icons/fa'
import { useState } from 'react'
import logo from './assets/logo.jpg'
import dress1 from './assets/dress1.jpg'
import bag1 from './assets/bag1.jpg'
import shoes1 from './assets/shoe1.jpg'

const products = [
  // 👗 WOMEN DRESS - 5
  { id: 1, name: "Women Ankara Dress - Elegant", price: 15000, old: 25000, img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=70", cat: "Women", rating: 4.5 },
  { id: 2, name: "Women Summer Dress", price: 18000, old: 28000, img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=70", cat: "Women", rating: 4.7 },
  { id: 3, name: "Women Party Dress", price: 22000, old: 35000, img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=70", cat: "Women", rating: 4.8 },
  { id: 4, name: "Women Fashion Dress", price: 20000, old: 32000, img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=70", cat: "Women", rating: 4.4 },
  { id: 5, name: "Women Long Dress", price: 17000, old: 26000, img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=70", cat: "Women", rating: 4.6 },

  // 👔 MEN DRESS - 5
  { id: 6, name: "Men Smart Shirt", price: 12000, old: 20000, img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=70", cat: "Men", rating: 4.5 },
  { id: 7, name: "Men Casual Outfit", price: 25000, old: 40000, img: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=600&q=70", cat: "Men", rating: 4.7 },
  { id: 8, name: "Men T-Shirt & Jeans", price: 15000, old: 24000, img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=70", cat: "Men", rating: 4.3 },
  { id: 9, name: "Men Premium Shirt", price: 14000, old: 22000, img: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=600&q=70", cat: "Men", rating: 4.6 },
  { id: 10, name: "Men Fashion Look", price: 28000, old: 45000, img: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=600&q=70", cat: "Men", rating: 4.8 },

  // 👟 SHOES - 5
  { id: 11, name: "Red Sneakers - Sport", price: 18000, old: 30000, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=70", cat: "Shoes", rating: 4.9 },
  { id: 12, name: "White Nike Sneakers", price: 20000, old: 32000, img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=70", cat: "Shoes", rating: 4.7 },
  { id: 13, name: "Stylish Shoes", price: 16000, old: 26000, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=70", cat: "Shoes", rating: 4.4 },
  { id: 14, name: "Comfort Sneakers", price: 19000, old: 30000, img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=600&q=70", cat: "Shoes", rating: 4.6 },
  { id: 15, name: "Premium Shoes", price: 24000, old: 38000, img: "https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=600&q=70", cat: "Shoes", rating: 4.8 },

  // 👜 BAGS - 5
  { id: 16, name: "Women Leather Handbag", price: 12000, old: 20000, img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=70", cat: "Bags", rating: 4.8 },
  { id: 17, name: "Women Fashion Bag", price: 14000, old: 22000, img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=70", cat: "Bags", rating: 4.6 },
  { id: 18, name: "Women Luxury Bag", price: 16000, old: 25000, img: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=600&q=70", cat: "Bags", rating: 4.7 },
  { id: 19, name: "Women Hand Bag - Pink", price: 13000, old: 21000, img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=600&q=70", cat: "Bags", rating: 4.5 },
  { id: 20, name: "Women Small Bag", price: 11000, old: 18000, img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=70", cat: "Bags", rating: 4.4 },
]

export default function App() {
  const [cart, setCart] = useState([])
  const [filter, setFilter] = useState("All")
  const [search, setSearch] = useState("")

  const addToCart = (p) => {
    const f = cart.find(c => c.id === p.id)
    if (f) setCart(cart.map(c => c.id === p.id ? { ...c, qty: c.qty + 1 } : c))
    else setCart([...cart, { ...p, qty: 1 }])
  }
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0)
  const filtered = products.filter(p => (filter === "All" || p.cat === filter) && p.name.toLowerCase().includes(search.toLowerCase()))

  const orderWhatsApp = () => {
    let msg = "Hello AMATES! I want to order:\n"
    cart.forEach(c => msg += `${c.name} x${c.qty} - ₦${c.price * c.qty}\n`)
    msg += `Total: ₦${total}`
    window.open(`https://wa.me/+2348086742504?text=${encodeURIComponent(msg)}`)
  }

  return (
    <div>
      <div className="topbar">🔥 FREE Delivery in Lagos and Asaba on orders over ₦20,000 | Nationwide Delivery Available!</div>

      <header className="header">
        <img src={logo} className="logo" alt="AMATES" />
        <div className="search-box">
          <input placeholder="Search dresses, bags, shoes..." value={search} onChange={e => setSearch(e.target.value)} />
          <button><FaSearch /> SEARCH</button>
        </div>
        <div className="cart-badge" onClick={() => document.getElementById('cart')?.scrollIntoView({ behavior: 'smooth' })}><FaShoppingCart /> Cart ({cart.length}) - ₦{total}</div>
      </header>

      <nav className="menu">
        <button onClick={() => { setFilter("All"); window.scrollTo({ top: 0, behavior: 'smooth' }) }}><FaHome /> Home</button>
        <button onClick={() => setFilter("Women")}><FaFemale /> Women</button>
        <button onClick={() => setFilter("Men")}><FaMale /> Men</button>
        <button onClick={() => setFilter("Shoes")}><FaShoePrints /> Shoes</button>
        <button onClick={() => setFilter("Bags")}><FaShoppingBag /> Bags</button>
        <button onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}><FaInfoCircle /> About</button>
        <button onClick={() => document.getElementById('cart')?.scrollIntoView({ behavior: 'smooth' })}><FaShoppingCart /> Cart</button>
      </nav>

      <div className="hero">
        <h1>Welcome to AMATES 🛍️</h1>
        <p>Best Fashion Deals in Nigeria — Up to 40% OFF Today!</p>
      </div>

      <div className="flash"><span>⚡ Flash Sales</span><span>Ends in 05:23:41</span></div>

      <div className="categories">
        <div className="cat-card" onClick={() => setFilter("Women")}>👗<br />Women</div>
        <div className="cat-card" onClick={() => setFilter("Men")}>👔<br />Men</div>
        <div className="cat-card" onClick={() => setFilter("Shoes")}>👟<br />Shoes</div>
        <div className="cat-card" onClick={() => setFilter("Bags")}>👜<br />Bags</div>
        <div className="cat-card" onClick={() => setFilter("All")}>✨<br />All Products</div>
      </div>

      <div className="grid">
        {filtered.map(p => (
          <div key={p.id} className="card">
            <div className="discount">-{Math.round((1 - p.price / p.old) * 100)}%</div>
            <img src={p.img} alt={p.name} />
            <div className="card-body">
              <h3>{p.name}</h3>
              <div className="stars">{"★".repeat(Math.round(p.rating))} {p.rating} (120)</div>
              <p className="old-price">₦{p.old}</p>
              <p className="price">₦{p.price}</p>
              <p className="free">✓ Free Lagos Delivery</p>
              <button className="add-btn" onClick={() => addToCart(p)}>ADD TO CART</button>
            </div>
          </div>
        ))}
      </div>

      <div className="about" id="about">
        <h2>About AMATES 🛍️</h2>
        <p>Welcome to <b>AMATES</b> — your trusted online fashion shop for Women, Men, Shoes & Bags!</p>
        <p>We bring you quality, stylish and trendy fashion at affordable prices. Look good, feel confident, every day!</p>
        <div className="delivery-box">
          <FaTruck /> Nationwide Delivery Available!<br />
          Lagos • Abuja • Asaba • Benin • PH • Enugu • Kano — All Nigeria!
        </div>
        <p>Order on WhatsApp today! Thank you for shopping with AMATES 💖</p>
      </div>

      {cart.length > 0 && (
        <div className="cart-box" id="cart">
          <h2>Your Cart</h2>
          {cart.map(c => <p key={c.id}>{c.name} x{c.qty} - ₦{c.price * c.qty}</p>)}
          <h3>Total: ₦{total}</h3>
          <button className="order-btn" onClick={orderWhatsApp}>Order on WhatsApp</button>
        </div>
      )}

      <div className="footer">
        <p><b>AMATES</b> © 2026 — Fashion for Everyone</p>
        <p><FaWhatsapp /> WhatsApp: 0808 674 2504 | <FaTruck /> Nationwide Delivery | <FaPhone /> Call Us</p>
      </div>
    </div>
  )
}
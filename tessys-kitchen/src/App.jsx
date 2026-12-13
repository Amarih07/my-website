import { useEffect } from 'react'

function App() {

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, { threshold: 0.15 })

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: 0, padding: 0, background: '#FFF8F0' }}>

      <style>{`html { scroll-behavior: smooth; }
        .reveal { opacity: 0; transform: translateY(30px); transition: all 0.8s ease; }
        .reveal.visible { opacity: 1; transform: translateY(0); }
      `}</style>
      {/* Navbar with Logo */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px 40px', background: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img src="/logo.png" alt="Tessy's Kitchen Logo" style={{ width: '90px', height: '90px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #FF7A45', boxShadow: '0 4px 15px rgba(0,0,0,0.15)' }} />
          <h2 style={{ margin: 0, color: '#D94F30', fontSize: '22px' }}>Tessy's Kitchen</h2>
        </div>
        <div style={{ display: 'flex', gap: '25px', fontWeight: 'bold', color: '#333' }}>
          <a href="#menu" style={{ textDecoration: 'none', color: '#333' }}>Menu</a>
          <a href="#about" style={{ textDecoration: 'none', color: '#333' }}>About</a>
          <a href="#contact" style={{ textDecoration: 'none', color: '#333' }}>Contact</a>
        </div>
      </div>
      {/* Hero Section - White & Orange Style */}
      <div style={{
        background: 'white',
        textAlign: 'center',
        padding: '80px 20px 70px 20px',
        borderBottom: '5px solid #FF7A45'
      }}>
        <p style={{ letterSpacing: '3px', fontSize: '13px', fontWeight: 'bold', textTransform: 'uppercase', color: '#FF7A45', margin: '0 0 15px 0' }}>
          Welcome to
        </p>
        <h1 className="balloon" style={{
          fontSize: '60px',
          margin: '0 0 15px 0',
          color: '#D94F30',
          fontFamily: 'Georgia, serif',
          lineHeight: '1.1'
        }}>
          Tessy's <span style={{ color: '#FF7A45' }}>Kitchen</span>
        </h1>
        <p style={{ fontSize: '20px', color: '#555', margin: '0 auto 10px auto', maxWidth: '600px', lineHeight: '1.6' }}>
          Fresh, Delicious Nigerian & Continental Meals
        </p>
        <p style={{ fontSize: '16px', color: '#888', margin: '0 auto 30px auto', maxWidth: '500px' }}>
          Smoky Jollof, tasty soups, juicy burgers & fresh juices — made with love!
        </p>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#menu" style={{ background: '#D94F30', color: 'white', padding: '15px 35px', borderRadius: '30px', fontSize: '17px', fontWeight: 'bold', textDecoration: 'none', boxShadow: '0 8px 20px rgba(217,79,48,0.3)' }}>
            🍽️ View Menu
          </a>
          <a href="#contact" style={{ background: 'white', color: '#D94F30', border: '2px solid #D94F30', padding: '15px 35px', borderRadius: '30px', fontSize: '17px', fontWeight: 'bold', textDecoration: 'none' }}>
            📞 Order Now
          </a>
        </div>
        <p style={{ marginTop: '30px', fontSize: '14px', color: '#FF7A45', fontWeight: 'bold' }}>⭐⭐⭐⭐⭐ Loved by families in Benin City</p>
      </div>

      {/* Menu Section */}
      <div id="menu" className="reveal" style={{ padding: '40px', background: '#FFF8F0' }}>
        <h2 className="balloon" style={{ textAlign: 'center', color: '#D94F30', fontSize: '32px' }}>Our Menu 🍽️</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginTop: '20px' }}>

          <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', width: '280px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <img src="/food1.png" alt="Grilled Chicken Salad" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 5px 0' }}>Grilled Chicken Salad</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>Fresh lettuce, grilled chicken, roasted veggies & chickpeas</p>
              <p style={{ color: '#D94F30', fontWeight: 'bold', fontSize: '18px' }}>₦4,500</p>
              <a href="https://wa.me/+2348159304087?text=Hello%20Tessy%27s%20Kitchen!%20I%20want%20to%20order" target="_blank" style={{ background: '#D94F30', color: 'white', padding: '12px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', display: 'block', textAlign: 'center' }}>
                Order Now
              </a>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', width: '280px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <img src="/food2.png" alt="Fresh Fruit Juice" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 5px 0' }}>Fresh Fruit Juice</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>Pineapple, orange, carrot & berry juice 🍹 — 100% fresh, no sugar added</p>
              <p style={{ color: '#D94F30', fontWeight: 'bold', fontSize: '18px' }}>₦2,500</p>
              <a href="https://wa.me/+2348159304087?text=Hello%20Tessy%27s%20Kitchen!%20I%20want%20to%20order" target="_blank" style={{ background: '#D94F30', color: 'white', padding: '12px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', display: 'block', textAlign: 'center' }}>
                Order Now
              </a>            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', width: '280px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <img src="/food3.png" alt="Toasted Sandwich" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 5px 0' }}>Toasted Sandwich</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>Crispy golden toasted bread with tasty filling inside</p>
              <p style={{ color: '#D94F30', fontWeight: 'bold', fontSize: '18px' }}>₦3,000</p>
              <a href="https://wa.me/+2348159304087?text=Hello%20Tessy%27s%20Kitchen!%20I%20want%20to%20order" target="_blank" style={{ background: '#D94F30', color: 'white', padding: '12px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', display: 'block', textAlign: 'center' }}>
                Order Now
              </a>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', width: '280px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <img src="/food4.png" alt="Fresh Fruit Cake" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 5px 0' }}>Fresh Fruit Cake</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>Soft cake 🎂 topped with kiwi, mango, cherries & almond flakes</p>
              <p style={{ color: '#D94F30', fontWeight: 'bold', fontSize: '18px' }}>₦8,000</p>
              <a href="https://wa.me/+2348159304087?text=Hello%20Tessy%27s%20Kitchen!%20I%20want%20to%20order" target="_blank" style={{ background: '#D94F30', color: 'white', padding: '12px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', display: 'block', textAlign: 'center' }}>
                Order Now
              </a>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', width: '280px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <img src="/food5.png" alt="Crispy Chicken Burger" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 5px 0' }}>Crispy Chicken Burger</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>Crunchy fried chicken, fresh salad, pickles & secret sauce + fries</p>
              <p style={{ color: '#D94F30', fontWeight: 'bold', fontSize: '18px' }}>₦5,500</p>
              <a href="https://wa.me/+2348159304087?text=Hello%20Tessy%27s%20Kitchen!%20I%20want%20to%20order" target="_blank" style={{ background: '#D94F30', color: 'white', padding: '12px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', display: 'block', textAlign: 'center' }}>
                Order Now
              </a>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', width: '280px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <img src="/food6.png" alt="Nigerian Foods" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 5px 0' }}>Nigerian Delight Platter</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>Jollof Rice, Egusi Soup, Pounded Yam, Fried Rice, Dodo, Moi Moi, Pepper Soup & more!</p>
              <p style={{ color: '#D94F30', fontWeight: 'bold', fontSize: '18px' }}>From ₦3,500</p>
              <a href="https://wa.me/+2348159304087?text=Hello%20Tessy%27s%20Kitchen!%20I%20want%20to%20order" target="_blank" style={{ background: '#D94F30', color: 'white', padding: '12px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', display: 'block', textAlign: 'center' }}>
                Order Now
              </a>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', width: '280px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <img src="/food7.png" alt="Veggie Sandwich" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 5px 0' }}>Veggie Sandwich</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>Whole wheat bread, fresh lettuce, tomato, beetroot & peppers</p>
              <p style={{ color: '#D94F30', fontWeight: 'bold', fontSize: '18px' }}>₦3,500</p>
              <a href="https://wa.me/+2348159304087?text=Hello%20Tessy%27s%20Kitchen!%20I%20want%20to%20order" target="_blank" style={{ background: '#D94F30', color: 'white', padding: '12px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', display: 'block', textAlign: 'center' }}>
                Order Now
              </a>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', width: '280px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <img src="/food8.png" alt="Nigerian Party Foods" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 5px 0' }}>Nigerian Party Pack</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>Egusi Soup, Fried Chicken, Dodo, Spring Rolls, Salads & more party packs</p>
              <p style={{ color: '#D94F30', fontWeight: 'bold', fontSize: '18px' }}>From ₦15,000</p>
              <a href="https://wa.me/+2348159304087?text=Hello%20Tessy%27s%20Kitchen!%20I%20want%20to%20order" target="_blank" style={{ background: '#D94F30', color: 'white', padding: '12px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', display: 'block', textAlign: 'center' }}>
                Order Now
              </a>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', width: '280px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <img src="/food9.png" alt="White Rice and Stew with Dodo" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 5px 0' }}>Rice & Stew + Dodo</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>White rice, rich tomato stew, sweet fried plantain</p>
              <p style={{ color: '#D94F30', fontWeight: 'bold', fontSize: '18px' }}>₦4,000</p>
              <a href="https://wa.me/+2348159304087?text=Hello%20Tessy%27s%20Kitchen!%20I%20want%20to%20order" target="_blank" style={{ background: '#D94F30', color: 'white', padding: '12px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', display: 'block', textAlign: 'center' }}>
                Order Now
              </a>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', width: '280px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <img src="/food10.png" alt="Nigerian Family Table" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 5px 0' }}>Family Table Pack</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>Jollof Rice, Grilled Fish, Pounded Yam, Pepper Soup, Fruits & drinks</p>
              <p style={{ color: '#D94F30', fontWeight: 'bold', fontSize: '18px' }}>From ₦25,000</p>
              <a href="https://wa.me/+2348159304087?text=Hello%20Tessy%27s%20Kitchen!%20I%20want%20to%20order" target="_blank" style={{ background: '#D94F30', color: 'white', padding: '12px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', display: 'block', textAlign: 'center' }}>
                Order Now
              </a>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', width: '280px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <img src="/food11.png" alt="Nigerian Combo Meals" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 5px 0' }}>Nigerian Combo Meals</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>Jollof + Dodo, White Rice + Stew, Moi Moi + Dodo, assorted soups & meats</p>
              <p style={{ color: '#D94F30', fontWeight: 'bold', fontSize: '18px' }}>From ₦4,500</p>
              <a href="https://wa.me/+2348159304087?text=Hello%20Tessy%27s%20Kitchen!%20I%20want%20to%20order" target="_blank" style={{ background: '#D94F30', color: 'white', padding: '12px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', display: 'block', textAlign: 'center' }}>
                Order Now
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* About Section */}
      <div id="about" className="reveal" style={{ padding: '60px 40px', background: 'white', textAlign: 'center' }}>
        <h2 style={{ color: '#D94F30', fontSize: '32px' }}>About Tessy's Kitchen ❤️</h2>
        <p style={{ maxWidth: '650px', margin: '20px auto', color: '#555', lineHeight: '1.8', fontSize: '17px' }}>
          Welcome to Tessy's Kitchen! We serve fresh, delicious Nigerian and continental meals made with love.
          From smoky Jollof Rice, Egusi Soup and Pounded Yam to fresh juices, burgers, cakes and salads — every bite tastes like home.
          We cook fresh daily for families, parties, and events.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap', marginTop: '30px' }}>
          <div style={{ background: '#FFF8F0', padding: '20px', borderRadius: '15px', width: '200px' }}>
            <h3 style={{ color: '#D94F30', margin: '0 0 10px 0' }}>🍲 Fresh Daily</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>We cook fresh every day, no reheating</p>
          </div>
          <div style={{ background: '#FFF8F0', padding: '20px', borderRadius: '15px', width: '200px' }}>
            <h3 style={{ color: '#D94F30', margin: '0 0 10px 0' }}>🚚 Fast Delivery</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>Hot and tasty, delivered to your door</p>
          </div>
          <div style={{ background: '#FFF8F0', padding: '20px', borderRadius: '15px', width: '200px' }}>
            <h3 style={{ color: '#D94F30', margin: '0 0 10px 0' }}>🎉 Party Packs</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>We cater for weddings & parties</p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="reveal" style={{ padding: '60px 40px', background: '#D94F30', color: 'white', textAlign: 'center' }}>
        <h2 className="balloon" style={{ fontSize: '32px', marginBottom: '15px' }}>Order Now! 📞</h2>
        <p style={{ fontSize: '18px', marginBottom: '25px' }}>Call or WhatsApp us to place your order</p>
        <p style={{ fontSize: '20px', fontWeight: 'bold' }}>📱 08159304087</p>
        <p style={{ fontSize: '16px' }}>📍 Benin City, Nigeria | 🕐 Open Daily: 8am - 10pm</p>
        <p>📧 Email: <a href="mailto:nmeso9508@gmail.com">nmeso9508@gmail.com</a></p>
        <p>📍 Address: 5 IDUSERI STREET OFF ISEKURE ROAD, EHUKU COMMUNITY, GRA, BENIN CITY, EDO STATE</p>
        <a href="https://wa.me/2348159304087" target="_blank" style={{ display: 'inline-block', marginTop: '25px', background: 'white', color: '#D94F30', padding: '14px 35px', borderRadius: '30px', fontWeight: 'bold', textDecoration: 'none', fontSize: '17px' }}>
          💬 Order on WhatsApp
        </a>
      </div>

      {/* Footer */}
      <div style={{ padding: '20px', background: '#222', color: 'white', textAlign: 'center', fontSize: '14px' }}>
        <p>© 2026 Tessy's Kitchen. Made with ❤️ in Benin City Nigeria.</p>
      </div>

    </div >
  )
}

export default App
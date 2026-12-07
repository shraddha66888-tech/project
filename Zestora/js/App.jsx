
import { useState } from 'react'
import './App.css'

const categories = [
  { name: 'Breakfast', icon: '🍳' },
  { name: 'Lunch', icon: '🥗' },
  { name: 'Dinner', icon: '🍝' },
  { name: 'Snacks', icon: '🥪' },
  { name: 'Desserts', icon: '🧁' },
  { name: 'Healthy', icon: '🥑' },
  { name: 'Vegan', icon: '🌱' },
]

const recipes = [
  {
    id: 1,
    name: 'Avocado Garden Salad',
    category: 'Healthy',
    time: '20 mins',
    level: 'Easy',
    rating: '4.9',
    image: 'photo-1512621776951-a57141f2eefd',
  },
  {
    id: 2,
    name: 'Fresh Vegetable Pasta',
    category: 'Lunch',
    time: '30 mins',
    level: 'Easy',
    rating: '4.8',
    image: 'photo-1473093295043-cdd812d0e601',
  },
  {
    id: 3,
    name: 'Healthy Breakfast Bowl',
    category: 'Breakfast',
    time: '15 mins',
    level: 'Easy',
    rating: '4.9',
    image: 'photo-1490645935967-10de6ba17061',
  },
  {
    id: 4,
    name: 'Creamy Sweet Dessert',
    category: 'Desserts',
    time: '35 mins',
    level: 'Medium',
    rating: '4.7',
    image: 'photo-1488477181946-6428a0291777',
  },
  {
    id: 5,
    name: 'Green Vegan Buddha Bowl',
    category: 'Vegan',
    time: '25 mins',
    level: 'Easy',
    rating: '4.9',
    image: 'photo-1540420773420-3366772f4999',
  },
  {
    id: 6,
    name: 'Delicious Dinner Plate',
    category: 'Dinner',
    time: '40 mins',
    level: 'Medium',
    rating: '4.8',
    image: 'photo-1547592180-85f173990554',
  },
  {
    id: 7,
    name: 'Healthy Snack Toast',
    category: 'Snacks',
    time: '10 mins',
    level: 'Easy',
    rating: '4.7',
    image: 'photo-1525351484163-7529414344d8',
  },
  {
    id: 8,
    name: 'Colorful Power Salad',
    category: 'Healthy',
    time: '20 mins',
    level: 'Easy',
    rating: '4.9',
    image: 'photo-1511690743698-d9d85f2fbf38',
  },
]

function App() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [favorites, setFavorites] = useState([])
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory =
      activeCategory === 'All' || recipe.category === activeCategory

    return matchesSearch && matchesCategory
  })

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    )
  }

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <div className="website">
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">🌿</span>
          <span>Zestora</span>
        </a>

        <nav className="nav-links">
          <a className="active" href="#home">Home</a>
          <a href="#recipes">Recipes</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
          <a href="#newsletter">Contact</a>
        </nav>

        <div className="nav-actions">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search recipes..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                document.getElementById('recipes')?.scrollIntoView({ behavior: 'smooth' })
              }}
            />
          </div>
          <a href="#recipes" className="nav-heart">
            ♡ <sup>{favorites.length}</sup>
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">🌿 DISCOVER · COOK · ENJOY</span>
          <h1>
            Taste the Goodness
            <br />
            of <span>Nature.</span>
          </h1>
          <p>
            Explore delicious, healthy and easy-to-make
            recipes crafted just for you.
          </p>

          <div className="hero-buttons">
            <a href="#recipes" className="btn-primary">
              Explore Recipes <span>→</span>
            </a>
            <a href="#about" className="btn-secondary">
              ▶ &nbsp; Discover Zestora
            </a>
          </div>

          <div className="happy-foodies">
            <div className="avatars">
              <span>👩🏻</span>
              <span>👨🏻</span>
              <span>👩🏽</span>
            </div>
            <span>10K+ Happy Foodies</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1000"
            alt="Fresh healthy food"
          />
          <div className="image-caption">
            <span>Fresh ingredients, happy living</span>
            <span>🌱</span>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section categories-section" id="categories">
        <div className="section-heading">
          <div>
            <span className="heading-line"></span>
            <h2>Browse by Category</h2>
          </div>
          <button
            className="text-link"
            onClick={() => setActiveCategory('All')}
          >
            View All →
          </button>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <button
              key={category.name}
              className={`category-card ${
                activeCategory === category.name ? 'selected' : ''
              }`}
              onClick={() => {
                setActiveCategory(category.name)
                document.getElementById('recipes')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <span className="category-icon">{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* POPULAR RECIPES */}
      <section className="section recipes-section" id="recipes">
        <div className="section-heading">
          <div>
            <span className="heading-line"></span>
            <h2>
              {activeCategory === 'All' ? 'Popular Recipes' : activeCategory + ' Recipes'}
            </h2>
          </div>
          <button
            className="text-link"
            onClick={() => {
              setActiveCategory('All')
              setSearch('')
            }}
          >
            View All →
          </button>
        </div>

        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <article className="recipe-card" key={recipe.id}>
              <div className="recipe-image">
                <img
                  src={`https://images.unsplash.com/${recipe.image}?w=600&h=400&fit=crop`}
                  alt={recipe.name}
                />
                <button
                  className={`favorite-btn ${
                    favorites.includes(recipe.id) ? 'liked' : ''
                  }`}
                  onClick={() => toggleFavorite(recipe.id)}
                  aria-label="Add to favorites"
                >
                  {favorites.includes(recipe.id) ? '♥' : '♡'}
                </button>
              </div>
              <div className="recipe-info">
                <h3>{recipe.name}</h3>
                <div className="recipe-meta">
                  <span>◷ {recipe.time}</span>
                  <span>♧ {recipe.level}</span>
                  <span className="rating">★ {recipe.rating}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <p className="no-results">
            No recipes found. Try another search! 🌱
          </p>
        )}
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="about-text">
          <span className="small-label">— &nbsp; Why Choose Zestora?</span>
          <h2>More Than Just<br />Recipes</h2>
          <p>
            Discover a world of flavors with easy recipes,
            healthy choices and a community that loves food.
          </p>
          <a href="#recipes" className="btn-primary">
            Learn More →
          </a>
        </div>

        <div className="benefits">
          <div>
            <span>🌿</span>
            <p>Healthy<br />Options</p>
          </div>
          <div>
            <span>👩‍🍳</span>
            <p>Easy<br />Instructions</p>
          </div>
          <div>
            <span>♡</span>
            <p>Trusted<br />by Food Lovers</p>
          </div>
        </div>

        <img
          className="about-image"
          src="https://images.unsplash.com/photo-1547592180-85f173990554?w=600"
          alt="Healthy food bowl"
        />
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter" id="newsletter">
        <div className="newsletter-icon">✉</div>
        <div className="newsletter-text">
          <h2>Get Delicious Recipes in Your Inbox!</h2>
          <p>Subscribe to our newsletter for fresh recipes and cooking tips.</p>
        </div>
        <form onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Subscribe →</button>
        </form>
        {subscribed && <p className="success-message">Thank you for subscribing! 🌿</p>}
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand">
              <span className="brand-icon">🌿</span>
              <span>Zestora</span>
            </a>
            <p>A World of Flavor Awaits.</p>
          </div>

          <nav className="footer-links">
            <a href="#home">Home</a>
            <a href="#recipes">Recipes</a>
            <a href="#categories">Categories</a>
            <a href="#about">About</a>
          </nav>

          <div className="social-links">
            <h3>Follow Us</h3>
            <div>
              <a href="https://instagram.com" aria-label="Instagram">◎</a>
              <a href="https://youtube.com" aria-label="YouTube">▶</a>
              <a href="https://pinterest.com" aria-label="Pinterest">℗</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Zestora. All rights reserved.</span>
          <div>
            <a href="#home">Privacy Policy</a>
            <a href="#home">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

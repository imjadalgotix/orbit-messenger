import { BrowserRouter as Router, Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import ProductPage from './pages/ProductPage'
import FeaturesPage from './pages/FeaturesPage'
import ContactPage from './pages/ContactPage'
import './App.css'

const navLinks = [
  { path: '/', label: 'Overview' },
  { path: '/product', label: 'Product' },
  { path: '/features', label: 'Features' },
  { path: '/contact', label: 'Launch' },
]

function AppShell() {
  const navigate = useNavigate()

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="badge">Orbit Messenger</div>
        <h1>Messaging built for teams in motion</h1>
        <p>
          Secure, fast, and relentlessly calm. Orbit is the modern messenger for product teams shipping across time
          zones.
        </p>
        <div className="hero-cta">
          <button onClick={() => navigate('/contact')}>Book a demo</button>
          <button className="ghost-btn" onClick={() => navigate('/product')}>
            View docs
          </button>
        </div>
      </header>

      <nav className="primary-nav">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            end={link.path === '/'}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <main className="content-panel">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Orbit Labs · Crafted for distributed teams.</p>
      </footer>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  )
}

export default App

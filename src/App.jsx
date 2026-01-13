import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Booking from './pages/Booking'
import Contact from './pages/Contact'
import Branches from './pages/Branches'
import Invoice from './pages/Invoice'
import AdminDashboard from './AdminDashboard'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import './App.css'
import ScrollToTop from './components/ScrollToTop'

// Note: Removed Navbar and Footer imports because MainLayout handles them

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app-container">
        {/* Navbar removed here because MainLayout provides it */}
        
        <Routes>
          {/* MainLayout wraps all these pages. It will add the Navbar and Footer automatically. */}
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="booking" element={<Booking />} />
            <Route path="contact" element={<Contact />} />
            <Route path="branches" element={<Branches />} />
            <Route path="invoice/:id" element={<Invoice />} />
            <Route path="admin" element={<AdminDashboard />} />
            
            {/* Legal Pages */}
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
          </Route>
        </Routes>
      </div>
    </Router>
  )
}

export default App
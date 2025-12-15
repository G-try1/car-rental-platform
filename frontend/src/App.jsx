
import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import AdminForms from './components/AdminForms'
import CarList from './components/CarList'
import HeroSection from './components/HeroSection'
import Register from './components/Register'
import RentalHistory from './components/RentalHistory'
import AnalyticsDashboard from './components/AnalyticsDashboard'
import Footer from './components/Footer'
import { ServiceProvider, useService } from './context/ServiceContext'

const Notification = () => {
  const { notification } = useService();
  if (!notification) return null;
  return (
    <div className="toast-container">
      <div className="toast" style={{
        borderLeftColor: notification.type === 'error' ? '#ef4444' : '#6366f1'
      }}>
        <span style={{ fontSize: '1.2rem' }}>
          {notification.type === 'error' ? '⚠️' : '✅'}
        </span>
        <div>
          <div style={{ fontWeight: 'bold' }}>{notification.type === 'error' ? 'Error' : 'Success'}</div>
          <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>{notification.message}</div>
        </div>
      </div>
    </div>
  )
}

function Home() {
  const navigate = useNavigate();
  return (
    <div className="animate-fade-in">
      <HeroSection onCtaClick={() => navigate('/fleet')} />
      <div style={{ marginTop: '4rem' }}>
        <div className="section-title">
          <h2>Featured Fleet</h2>
          <p>A glimpse of what awaits you.</p>
        </div>
        <CarList limit={3} />
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/fleet" className="btn-secondary" style={{ textDecoration: 'none' }}>
            View All Cars
          </Link>
        </div>
      </div>
    </div>
  );
}

function Fleet() {
  return (
    <div className="animate-fade-in">
      <div className="section-title">
        <h2>Our Premium Fleet</h2>
        <p>Select your vehicle and start your journey.</p>
      </div>
      <CarList />
    </div>
  );
}

function Admin() {
  return (
    <div className="animate-fade-in">
      <div className="section-title">
        <h2>Admin Console</h2>
        <p>Manage fleet and users.</p>
      </div>
      <AdminForms />
    </div>
  );
}

function App() {
  return (
    <ServiceProvider>
      <Router>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <Notification />

          <main className="container" style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/fleet" element={<Fleet />} />
              <Route path="/analytics" element={<AnalyticsDashboard />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/register" element={<Register />} />
              <Route path="/history" element={<RentalHistory />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </ServiceProvider>
  )
}

export default App

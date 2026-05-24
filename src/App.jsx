import React, { useContext, useState } from 'react';
import { AppContext } from './context/AppContext';
import Home from './pages/Home';
import WorkoutPlan from './pages/WorkoutPlan';
import CalorieCalculator from './pages/CalorieCalculator';
import Dashboard from './pages/Dashboard';
import DietPlan from './pages/DietPlan';
import Community from './pages/Community';
import GymLocations from './pages/GymLocations';
import { 
  Dumbbell, 
  Menu, 
  X, 
  User, 
  Flame, 
  LayoutDashboard, 
  Utensils, 
  CalendarRange, 
  BookOpen, 
  MapPin,
  Home as HomeIcon
} from 'lucide-react';

function App() {
  const { activeTab, setActiveTab, user } = useContext(AppContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Render active page component
  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'workout':
        return <WorkoutPlan />;
      case 'calorie':
        return <CalorieCalculator />;
      case 'dashboard':
        return <Dashboard />;
      case 'diet':
        return <DietPlan />;
      case 'community':
        return <Community />;
      case 'gyms':
        return <GymLocations />;
      default:
        return <Home />;
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home', icon: <HomeIcon size={16} /> },
    { id: 'workout', label: 'Workout', icon: <Dumbbell size={16} /> },
    { id: 'calorie', label: 'Calories', icon: <Utensils size={16} /> },
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={16} /> },
    { id: 'diet', label: 'Diet Plan', icon: <CalendarRange size={16} /> },
    { id: 'community', label: 'Community', icon: <BookOpen size={16} /> },
    { id: 'gyms', label: 'Gyms', icon: <MapPin size={16} /> }
  ];

  return (
    <div className="app-layout">
      {/* Sticky Glass Navbar */}
      <header className="main-header glass-panel">
        <div className="container nav-container">
          {/* Brand Logo */}
          <div onClick={() => setActiveTab('home')} className="brand-logo-area">
            <Dumbbell className="logo-icon text-primary animate-pulse-glow" size={26} />
            <span className="heading-bebas logo-text">
              APEX <span className="text-primary">ATHLETICS</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="desktop-nav">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`nav-item-link ${activeTab === link.id ? 'active' : ''}`}
              >
                {link.icon}
                <span>{link.label}</span>
              </button>
            ))}
          </nav>

          {/* User Status / Login CTA */}
          <div className="header-auth-status">
            {user.isLoggedIn ? (
              <div className="user-indicator" onClick={() => setActiveTab('dashboard')}>
                <User size={16} className="text-primary" />
                <span className="user-name-text text-light">{user.name.split(' ')[0]}</span>
              </div>
            ) : (
              <button onClick={() => { setActiveTab('home'); setTimeout(() => { document.getElementById('auth-card')?.scrollIntoView({ behavior: 'smooth' }); }, 100); }} className="btn btn-primary btn-sm nav-auth-btn">
                Join Now
              </button>
            )}

            {/* Mobile Hamburger toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="btn-mobile-menu"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} className="text-primary" /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation overlay */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay glass-panel animate-fade-in">
          <nav className="mobile-nav-list">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`mobile-nav-link ${activeTab === link.id ? 'active' : ''}`}
              >
                {link.icon}
                <span>{link.label}</span>
              </button>
            ))}
            {user.isLoggedIn ? (
              <div className="mobile-user-box" onClick={() => { setActiveTab('dashboard'); setMobileMenuOpen(false); }}>
                <User size={18} className="text-primary" />
                <span>Logged in as <strong>{user.name}</strong></span>
              </div>
            ) : (
              <button 
                onClick={() => { 
                  setActiveTab('home'); 
                  setMobileMenuOpen(false); 
                  setTimeout(() => { document.getElementById('auth-card')?.scrollIntoView({ behavior: 'smooth' }); }, 100); 
                }} 
                className="btn btn-primary mt-4"
              >
                Sign In
              </button>
            )}
          </nav>
        </div>
      )}

      {/* Page Routing Container */}
      <main className="main-page-container">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;

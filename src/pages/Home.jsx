import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Dumbbell, 
  Flame, 
  Utensils, 
  BarChart2, 
  Users, 
  MapPin, 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  User, 
  ChevronRight, 
  CheckCircle,
  Quote
} from 'lucide-react';

const Home = () => {
  const { setActiveTab, setUser } = useContext(AppContext);
  
  // Auth Form State
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', terms: false });
  const [errors, setErrors] = useState({});
  const [authSuccess, setAuthSuccess] = useState(false);

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Quote index
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);

  const quotes = [
    { text: "No Pain No Gain", sub: "Push past the limits to define your standard." },
    { text: "Discipline Beats Motivation", sub: "When motivation fades, consistency keeps you going." },
    { text: "Your Body Can Stand Almost Anything", sub: "It is your mind you have to convince." },
    { text: "Consistency Creates Champions", sub: "Every single rep, every single meal counts." }
  ];

  // Testimonials
  const testimonials = [
    {
      name: "David K.",
      time: "8 Months Transformation",
      before: "95 kg (30% BF)",
      after: "82 kg (12% BF)",
      quote: "APEX completely changed my approach. Tracking macros and using the generated plans kept me consistent for the first time in my life.",
      imageBefore: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=300",
      imageAfter: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=300"
    },
    {
      name: "Marcus R.",
      time: "1 Year Progress",
      before: "68 kg (Lean)",
      after: "78 kg (Athletic)",
      quote: "The personalized weight lifting recommendations are incredible. I gained 10kg of solid muscle using the Chest/Back splits.",
      imageBefore: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=300",
      imageAfter: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=300"
    }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLogin && !formData.name) {
      newErrors.name = 'Full name is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Success Simulation
    setAuthSuccess(true);
    setUser({
      name: isLogin ? 'Alex Mercer' : formData.name,
      email: formData.email,
      isLoggedIn: true
    });

    setTimeout(() => {
      setAuthSuccess(false);
      // Auto-navigate to Dashboard on successful login
      setActiveTab('dashboard');
    }, 1500);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !/\S+@\S+\.\S+/.test(newsletterEmail)) {
      alert('Please enter a valid email address');
      return;
    }
    setNewsletterSuccess(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setNewsletterSuccess(false);
    }, 3000);
  };

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-bg-container">
          <img 
            src="/src/assets/hero_background.png" 
            alt="Gym Workout Atmosphere" 
            className="hero-bg-img"
          />
        </div>
        <div className="container hero-content animate-fade-in">
          <span className="hero-badge badge badge-primary">Forge Your Path</span>
          <h1 className="heading-bebas hero-title">BUILD YOUR<br /><span className="text-primary">DREAM PHYSIQUE</span></h1>
          <p className="hero-subtitle">Track workouts, calculate calories, stay consistent, and transform yourself.</p>
          <div className="hero-ctas">
            <button onClick={() => setActiveTab('workout')} className="btn btn-primary">
              Start Journey <ChevronRight size={18} />
            </button>
            <button onClick={() => setActiveTab('diet')} className="btn btn-secondary">
              Explore Plans
            </button>
            <a href="#auth-card" className="btn btn-secondary hero-login-btn">
              Login / Signup
            </a>
          </div>
        </div>
      </section>

      {/* Hero-Split Section - Holds Auth Card */}
      <section id="auth-section" className="auth-section section-padding">
        <div className="container auth-container">
          <div className="auth-info-side">
            <h2 className="heading-bebas section-title text-gradient">WELCOME TO THE TEAM</h2>
            <p className="auth-desc">
              Create a free account to unlock our AI-powered Workout Plan recommendation engine, 
              calorie & macronutrient planner, custom weight progress logs, and active fitness community feed.
            </p>
            <div className="features-checklist">
              <div className="checklist-item">
                <CheckCircle className="text-primary" size={20} />
                <span>Smart Customized Training Routines</span>
              </div>
              <div className="checklist-item">
                <CheckCircle className="text-primary" size={20} />
                <span>Interactive Calories & Water trackers</span>
              </div>
              <div className="checklist-item">
                <CheckCircle className="text-primary" size={20} />
                <span>Visual progress weight graphers</span>
              </div>
            </div>
          </div>

          {/* Auth Card */}
          <div id="auth-card" className="auth-card-wrapper">
            <div className="glass-panel auth-card animate-pulse-glow">
              <div className="auth-tabs">
                <button 
                  onClick={() => { setIsLogin(true); setErrors({}); }} 
                  className={`auth-tab ${isLogin ? 'active' : ''}`}
                >
                  Login
                </button>
                <button 
                  onClick={() => { setIsLogin(false); setErrors({}); }} 
                  className={`auth-tab ${!isLogin ? 'active' : ''}`}
                >
                  Signup
                </button>
              </div>

              {authSuccess ? (
                <div className="auth-success-screen">
                  <CheckCircle size={60} className="text-primary spin-success" />
                  <h3>Success!</h3>
                  <p>{isLogin ? 'Welcome back to Apex Athletics!' : 'Account created successfully!'}</p>
                  <span className="loading-dots">Initializing Dashboard</span>
                </div>
              ) : (
                <form onSubmit={handleAuthSubmit} className="auth-form">
                  {!isLogin && (
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <div className="input-with-icon">
                        <User className="input-icon" size={18} />
                        <input 
                          type="text" 
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="e.g. John Doe" 
                          className={`input-field ${errors.name ? 'error' : ''}`}
                        />
                      </div>
                      {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <div className="input-with-icon">
                      <Mail className="input-icon" size={18} />
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="you@example.com" 
                        className={`input-field ${errors.email ? 'error' : ''}`}
                      />
                    </div>
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Password</label>
                    <div className="input-with-icon">
                      <Lock className="input-icon" size={18} />
                      <input 
                        type={showPassword ? 'text' : 'password'} 
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="••••••••" 
                        className={`input-field ${errors.password ? 'error' : ''}`}
                      />
                      <button 
                        type="button" 
                        onClick={() => setShowPassword(!showPassword)} 
                        className="btn-password-toggle"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.password && <span className="error-text">{errors.password}</span>}
                  </div>

                  <button type="submit" className="btn btn-primary btn-block">
                    {isLogin ? 'Sign In' : 'Create Account'}
                  </button>

                  <div className="divider"><span>OR</span></div>

                  <button 
                    type="button" 
                    onClick={() => {
                      setAuthSuccess(true);
                      setTimeout(() => {
                        setAuthSuccess(false);
                        setActiveTab('dashboard');
                      }, 1500);
                    }} 
                    className="btn btn-secondary google-btn"
                  >
                    <svg className="google-icon" viewBox="0 0 24 24" width="18" height="18">
                      <path fill="#EA4335" d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.62 14.98 1 12 1 7.35 1 3.37 3.68 1.48 7.58l3.82 2.96c.9-2.7 3.4-4.5 6.7-4.5z"/>
                      <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.4 3.58l3.76 2.91c2.2-2.02 3.67-5 3.67-8.64z"/>
                      <path fill="#FBBC05" d="M5.3 14.96c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28L1.48 7.58C.54 9.47 0 11.53 0 13.7s.54 4.23 1.48 6.12l3.82-2.86z"/>
                      <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.76-2.91c-1.1.74-2.5 1.18-4.2 1.18-3.3 0-5.8-1.8-6.7-4.5l-3.82 2.96C3.37 20.32 7.35 23 12 23z"/>
                    </svg>
                    Continue with Google
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Motivation Quotes Section */}
      <section className="quotes-section section-padding">
        <div className="container text-center">
          <Quote className="quote-icon text-primary" size={48} />
          <h2 className="heading-bebas quote-title">MOTIVATIONAL STRENGTH</h2>
          
          <div className="quotes-slider">
            {quotes.map((q, idx) => (
              <div 
                key={idx} 
                className={`quote-card glass-panel ${activeQuoteIndex === idx ? 'active' : ''}`}
                style={{ display: activeQuoteIndex === idx ? 'block' : 'none' }}
              >
                <h3 className="quote-text">"{q.text}"</h3>
                <p className="quote-sub">{q.sub}</p>
              </div>
            ))}
          </div>

          <div className="quote-dots">
            {quotes.map((_, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveQuoteIndex(idx)} 
                className={`quote-dot ${activeQuoteIndex === idx ? 'active' : ''}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Features Preview Section */}
      <section className="features-preview-section section-padding">
        <div className="container text-center">
          <span className="badge badge-primary">Core Modules</span>
          <h2 className="heading-bebas section-title text-gradient">UNLEASH YOUR CAPABILITIES</h2>
          <p className="section-subtitle">Navigate through our dashboard features designed to track and optimize your fitness lifestyle.</p>
          
          <div className="grid-responsive feature-grid">
            <div onClick={() => setActiveTab('workout')} className="feature-card glass-panel-neon glass-panel">
              <Dumbbell className="feature-icon text-primary" size={32} />
              <h3>Workout Plans</h3>
              <p>Generate smart training sets, reps, and weights customized to your goals.</p>
              <span className="feature-link">Open Planner <ChevronRight size={14} /></span>
            </div>

            <div onClick={() => setActiveTab('calorie')} className="feature-card glass-panel-neon glass-panel">
              <Utensils className="feature-icon text-primary" size={32} />
              <h3>Calorie Calculator</h3>
              <p>Manage daily macros, calculate BMR, and query our interactive food log database.</p>
              <span className="feature-link">Log Diet <ChevronRight size={14} /></span>
            </div>

            <div onClick={() => setActiveTab('dashboard')} className="feature-card glass-panel-neon glass-panel">
              <BarChart2 className="feature-icon text-primary" size={32} />
              <h3>Progress Tracking</h3>
              <p>Analyze weight trend lines, training grids, and unlock achievement badges.</p>
              <span className="feature-link">View Stats <ChevronRight size={14} /></span>
            </div>

            <div onClick={() => setActiveTab('diet')} className="feature-card glass-panel-neon glass-panel">
              <Flame className="feature-icon text-primary" size={32} />
              <h3>Premium Meal Plans</h3>
              <p>Select tailored nutrition routes (bulking, cutting, vegetarian) with recipes.</p>
              <span className="feature-link">View Menus <ChevronRight size={14} /></span>
            </div>

            <div onClick={() => setActiveTab('community')} className="feature-card glass-panel-neon glass-panel">
              <Users className="feature-icon text-primary" size={32} />
              <h3>Community Feed</h3>
              <p>Upload transformations, share motivational splits, and review articles.</p>
              <span className="feature-link">Join Feed <ChevronRight size={14} /></span>
            </div>

            <div onClick={() => setActiveTab('gyms')} className="feature-card glass-panel-neon glass-panel">
              <MapPin className="feature-icon text-primary" size={32} />
              <h3>Gym Locations</h3>
              <p>Locate the closest elite training centers and book free trial sessions.</p>
              <span className="feature-link">Find Gyms <ChevronRight size={14} /></span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Testimonials Section */}
      <section className="testimonials-section section-padding">
        <div className="container text-center">
          <span className="badge badge-primary">Success Stories</span>
          <h2 className="heading-bebas section-title text-gradient">TRANSFORMATION SHREDS</h2>
          <p className="section-subtitle">Real results from dedicated members who forged their dream physiques with our programs.</p>

          <div className="grid-responsive testimonials-grid">
            {testimonials.map((t, idx) => (
              <div key={idx} className="testimonial-card glass-panel">
                <div className="transformation-images">
                  <div className="photo-box">
                    <img src={t.imageBefore} alt={`${t.name} Before`} className="trans-img" />
                    <span className="photo-label before">BEFORE</span>
                  </div>
                  <div className="photo-box">
                    <img src={t.imageAfter} alt={`${t.name} After`} className="trans-img" />
                    <span className="photo-label after">AFTER</span>
                  </div>
                </div>
                <div className="testimonial-content">
                  <h4>{t.name}</h4>
                  <span className="time-badge">{t.time}</span>
                  <div className="weight-flow">
                    <span>{t.before}</span> → <span className="text-primary">{t.after}</span>
                  </div>
                  <p className="testimonial-quote">"{t.quote}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Footer / Newsletter Section */}
      <footer className="home-footer">
        <div className="container footer-content">
          <div className="footer-brand-side">
            <h2 className="heading-bebas brand-logo">APEX <span className="text-primary">ATHLETICS</span></h2>
            <p className="brand-pitch">Pushing the boundaries of human performance through modern tech and iron discipline.</p>
            <div className="social-links">
              <a href="#" className="social-link">Instagram</a>
              <a href="#" className="social-link">YouTube</a>
              <a href="#" className="social-link">X (Twitter)</a>
              <a href="#" className="social-link">TikTok</a>
            </div>
          </div>

          <div className="footer-links-side">
            <div className="footer-column">
              <h4>Quick Nav</h4>
              <ul>
                <li onClick={() => setActiveTab('workout')}>Workout Plan</li>
                <li onClick={() => setActiveTab('calorie')}>Calorie Tracker</li>
                <li onClick={() => setActiveTab('dashboard')}>Analytics Dashboard</li>
                <li onClick={() => setActiveTab('diet')}>Diet Plans</li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4>Support</h4>
              <ul>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Help Center</li>
                <li>Contact: info@apexathletics.com</li>
              </ul>
            </div>
          </div>

          <div className="footer-newsletter">
            <h4>STAY HUNGRY</h4>
            <p>Subscribe to receive weekly training advice, high protein recipes, and updates.</p>
            {newsletterSuccess ? (
              <div className="newsletter-success">
                <CheckCircle size={18} />
                <span>Subscription successful! Welcome.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
                <input 
                  type="email" 
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="your.email@gmail.com" 
                  className="input-field footer-input" 
                  required
                />
                <button type="submit" className="btn btn-primary">Join</button>
              </form>
            )}
          </div>
        </div>
        <div className="footer-bottom text-center">
          <p>© {new Date().getFullYear()} APEX ATHLETICS. Created for elite physical performance. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;

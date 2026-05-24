import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Star, 
  Award, 
  Search, 
  Compass, 
  CheckCircle, 
  ShieldAlert,
  Dumbbell
} from 'lucide-react';

const GymLocations = () => {
  const { gyms, bookTrialSession } = useContext(AppContext);

  // Search and Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  
  // Selected gym on map
  const [selectedGymId, setSelectedGymId] = useState(1);

  // Directions overlay display state
  const [showDirections, setShowDirections] = useState(false);

  // Success message state
  const [bookingSuccessId, setBookingSuccessId] = useState(null);

  // Handle booking action
  const handleBooking = (gymId) => {
    bookTrialSession(gymId);
    setBookingSuccessId(gymId);
    setTimeout(() => {
      setBookingSuccessId(null);
    }, 2500);
  };

  // Filter gyms list
  const filteredGyms = gyms.filter(gym => {
    const matchesCity = selectedCity === 'All' || gym.city === selectedCity;
    const matchesSearch = gym.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          gym.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          gym.trainer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSearch;
  });

  const activeGym = gyms.find(g => g.id === selectedGymId) || gyms[0];

  // SVG Pins coordinates mapping (Simulated Map)
  const pinCoords = {
    1: { x: 230, y: 45, label: "New York" },
    2: { x: 30, y: 75, label: "Los Angeles" },
    3: { x: 160, y: 55, label: "Chicago" }
  };

  return (
    <div className="gyms-page container section-padding">
      
      {/* Header */}
      <div className="page-header text-center animate-fade-in">
        <span className="badge badge-primary">Apex locator</span>
        <h1 className="heading-bebas page-title">ELITE TRAINING LOCATIONS</h1>
        <p className="section-subtitle">Find our high-end glassmorphism training facilities, view trainer availability, and book a free premium trial lifting session.</p>
      </div>

      {/* Filter panel */}
      <div className="gyms-filter-panel glass-panel">
        <div className="search-bar-wrapper">
          <Search className="search-icon" size={18} />
          <input 
            type="text" 
            placeholder="Search gym by name, address, or coach..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field search-input"
          />
        </div>

        <div className="city-filters-row">
          {['All', 'New York', 'Los Angeles', 'Chicago'].map((city, idx) => (
            <button 
              key={idx} 
              onClick={() => {
                setSelectedCity(city);
                setShowDirections(false);
                // Auto focus first gym in city
                const firstInCity = gyms.find(g => city === 'All' || g.city === city);
                if (firstInCity) setSelectedGymId(firstInCity.id);
              }}
              className={`cat-filter-btn ${selectedCity === city ? 'active' : ''}`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="gyms-grid-layout">
        
        {/* Left Side: Interactive Map and Directions */}
        <div className="gyms-map-column">
          <div className="glass-panel interactive-map-card text-center">
            <h3 className="heading-bebas text-gradient mb-2"><Compass size={16} /> INTERACTIVE US AREA MAP</h3>
            
            {/* SVG USA MAP Simulation */}
            <div className="svg-map-wrapper">
              <svg viewBox="0 0 300 130" className="usa-map-svg">
                {/* USA Silhouette Path (Simulated boxy USA boundaries for clean futuristic vibe) */}
                <path 
                  d="M 15 20 L 50 15 L 120 20 L 220 15 L 260 25 L 285 30 L 290 60 L 260 90 L 240 90 L 210 115 L 180 115 L 170 100 L 120 100 L 90 105 L 60 95 L 30 95 L 20 60 Z" 
                  fill="rgba(255,255,255,0.03)" 
                  stroke="rgba(255,255,255,0.1)" 
                  strokeWidth="1.5"
                />

                {/* Simulated GPS routing path if Directions are toggled */}
                {showDirections && (
                  <path 
                    d={`M 10 110 Q 80 110 ${pinCoords[selectedGymId].x} ${pinCoords[selectedGymId].y}`}
                    fill="none" 
                    stroke="var(--primary)" 
                    strokeWidth="2.5" 
                    strokeDasharray="4,4" 
                    className="gps-path"
                  />
                )}

                {/* Coordinates pins */}
                {Object.entries(pinCoords).map(([id, pin]) => {
                  const numId = parseInt(id);
                  const isActive = numId === selectedGymId;
                  const gymData = gyms.find(g => g.id === numId);
                  
                  // Hide if not in selected city filter
                  if (selectedCity !== 'All' && gymData.city !== selectedCity) return null;

                  return (
                    <g 
                      key={id} 
                      onClick={() => {
                        setSelectedGymId(numId);
                        setShowDirections(false);
                      }}
                      className="map-pin-group"
                      style={{ cursor: 'pointer' }}
                    >
                      <circle 
                        cx={pin.x} 
                        cy={pin.y} 
                        r={isActive ? 8 : 5} 
                        fill={isActive ? 'var(--primary)' : 'rgba(255,255,255,0.3)'} 
                        className={isActive ? 'animate-pulse' : ''}
                      />
                      <circle cx={pin.x} cy={pin.y} r={isActive ? 16 : 0} fill="none" stroke="var(--primary)" strokeWidth="1" className="radar-circle" />
                      <text x={pin.x} y={pin.y - 10} fill="#FFF" fontSize="6.5" textAnchor="middle" fontWeight="bold">
                        {pin.label}
                      </text>
                    </g>
                  );
                })}

                {/* Home/User Pin Location (Bottom Left) */}
                <circle cx="10" cy="110" r="4" fill="#00E5FF" />
                <text x="10" y="122" fill="#00E5FF" fontSize="6" textAnchor="middle">My Location</text>
              </svg>
            </div>

            <div className="map-actions-row">
              <button 
                onClick={() => setShowDirections(!showDirections)} 
                className={`btn btn-secondary btn-sm ${showDirections ? 'active-directions' : ''}`}
              >
                {showDirections ? 'Hide Directions' : 'Get Directions'}
              </button>
              <span className="text-muted text-small">Selected: <strong className="text-primary">{activeGym.name}</strong></span>
            </div>

            {showDirections && (
              <div className="gps-readout-box glass-panel animate-fade-in">
                <p>🛰️ <strong>GPS ROUTE CALCULATED</strong></p>
                <p className="text-muted text-small">Estimated Travel: <strong>14 miles • 22 mins</strong> via InterState Highway</p>
              </div>
            )}
          </div>

          {/* Active Gym Details Panel */}
          <div className="glass-panel active-gym-details-card animate-fade-in">
            <h3 className="heading-bebas text-gradient">{activeGym.name}</h3>
            
            <div className="details-tags-row">
              <span className="badge badge-primary"><Star size={12} fill="currentColor" /> {activeGym.rating} Rating</span>
              <span className="badge badge-secondary">{activeGym.price} / month</span>
              <span className="badge badge-secondary">Coach: {activeGym.trainer.split(' ')[0]}</span>
            </div>

            <div className="details-info-grid text-muted">
              <div>
                <MapPin size={14} className="text-primary" /> 
                <span>{activeGym.address}</span>
              </div>
              <div>
                <Clock size={14} className="text-primary" /> 
                <span>{activeGym.hours}</span>
              </div>
              <div>
                <Phone size={14} className="text-primary" /> 
                <span>{activeGym.phone}</span>
              </div>
              <div>
                <Mail size={14} className="text-primary" /> 
                <span>{activeGym.email}</span>
              </div>
            </div>

            <div className="gym-equipments-stack">
              <h4>AVAILABLE TRAINING EQUIPMENT:</h4>
              <div className="equip-badges">
                {activeGym.equipment.map((eq, idx) => (
                  <span key={idx} className="badge badge-secondary"><Dumbbell size={10} /> {eq}</span>
                ))}
              </div>
            </div>

            <div className="gym-booking-section mt-4">
              {bookingSuccessId === activeGym.id && (
                <div className="booking-alert-toast success animate-fade-in">
                  <CheckCircle size={16} /> <span>Trial booking registered! Check email.</span>
                </div>
              )}
              
              <button 
                onClick={() => handleBooking(activeGym.id)} 
                className={`btn btn-block ${activeGym.isBooked ? 'btn-secondary' : 'btn-primary'}`}
              >
                {activeGym.isBooked ? 'Cancel Booking' : 'Book Free Trial Session'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Locations List Grid */}
        <div className="gyms-list-column">
          <div className="gyms-scroll-list">
            {filteredGyms.map((gym) => {
              const isActive = gym.id === selectedGymId;
              return (
                <div 
                  key={gym.id} 
                  onClick={() => {
                    setSelectedGymId(gym.id);
                    setShowDirections(false);
                  }}
                  className={`gym-list-item-card glass-panel ${isActive ? 'active' : ''}`}
                >
                  <div className="card-thumb-area">
                    <img src={gym.image} alt={gym.name} className="gym-thumb" />
                    <span className="city-tag badge badge-primary">{gym.city}</span>
                  </div>

                  <div className="card-content-area">
                    <div className="title-row">
                      <h4>{gym.name}</h4>
                      <div className="rating-box"><Star size={12} fill="var(--primary)" /> {gym.rating}</div>
                    </div>
                    
                    <p className="card-address text-muted"><MapPin size={12} /> {gym.address}</p>
                    <p className="card-trainer text-muted"><Award size={12} /> Coach: <strong>{gym.trainer}</strong></p>

                    <div className="card-footer-row mt-2">
                      <span className="pricing-tag">{gym.price}</span>
                      <span className="hours-tag text-muted"><Clock size={12} /> {gym.hours}</span>
                    </div>

                    {gym.isBooked && (
                      <span className="booked-indicator badge badge-success mt-2">✓ Trial Session Booked</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};

export default GymLocations;

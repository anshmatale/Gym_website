import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Utensils, 
  Search, 
  Plus, 
  PlusCircle, 
  MinusCircle, 
  TrendingDown, 
  Award,
  Zap,
  Droplet,
  Trash
} from 'lucide-react';

const CalorieCalculator = () => {
  const { 
    profile, 
    foodLog, 
    addFoodItem, 
    removeFoodItem,
    caloriesConsumed,
    macrosConsumed,
    waterIntake,
    setWaterIntake,
    weightLogs
  } = useContext(AppContext);

  // Form parameters
  const [calcInputs, setCalcInputs] = useState({
    age: profile.age,
    weight: profile.weight,
    height: profile.height,
    gender: profile.gender,
    activityLevel: 'Moderately Active',
    goal: profile.goal === 'Muscle Gain' ? 'Bulk' : profile.goal === 'Fat Loss' ? 'Cut' : 'Maintain'
  });

  // Food Database for search
  const foodDatabase = [
    { name: 'Grilled Chicken Breast', calories: 165, protein: 31, carbs: 0, fats: 3.6, serving: '100g' },
    { name: 'Brown Rice Cooked', calories: 111, protein: 2.6, carbs: 23, fats: 0.9, serving: '100g' },
    { name: 'Apex Whey Protein Shake', calories: 140, protein: 26, carbs: 3, fats: 1.5, serving: '1 scoop' },
    { name: 'Whole Eggs (Boiled)', calories: 155, protein: 13, carbs: 1.1, fats: 11, serving: '2 eggs' },
    { name: 'Sweet Potato Baked', calories: 90, protein: 2, carbs: 21, fats: 0.2, serving: '100g' },
    { name: 'Raw Almonds', calories: 164, protein: 6, carbs: 6, fats: 14, serving: '30g' },
    { name: 'Premium Ribeye Steak', calories: 290, protein: 24, carbs: 0, fats: 22, serving: '100g' },
    { name: 'Peanut Butter Creamy', calories: 190, protein: 7, carbs: 6, fats: 16, serving: '2 tbsp' },
    { name: 'Greek Yogurt 0% Fat', calories: 59, protein: 10, carbs: 3.6, fats: 0.4, serving: '100g' },
    { name: 'Fresh Salmon Fillet', calories: 208, protein: 20, carbs: 0, fats: 13, serving: '100g' },
    { name: 'Rolled Oats Cooked', calories: 150, protein: 6, carbs: 27, fats: 2.5, serving: '150g' },
    { name: 'Steamed Broccoli', calories: 34, protein: 2.8, carbs: 7, fats: 0.4, serving: '100g' }
  ];

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(foodDatabase);

  // Calorie calculations
  const [bmr, setBmr] = useState(0);
  const [tdee, setTdee] = useState(0);
  const [calorieGoal, setCalorieGoal] = useState(0);
  const [macroSplit, setMacroSplit] = useState({ protein: 0, carbs: 0, fats: 0 });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCalcInputs(prev => ({
      ...prev,
      [name]: name === 'weight' || name === 'height' || name === 'age' ? parseFloat(value) || '' : value
    }));
  };

  useEffect(() => {
    // 1. Calculate BMR (Mifflin-St Jeor Equation)
    let calculatedBmr = 0;
    if (calcInputs.gender === 'Male') {
      calculatedBmr = 10 * calcInputs.weight + 6.25 * calcInputs.height - 5 * calcInputs.age + 5;
    } else {
      calculatedBmr = 10 * calcInputs.weight + 6.25 * calcInputs.height - 5 * calcInputs.age - 161;
    }
    setBmr(Math.round(calculatedBmr));

    // 2. TDEE based on activity levels
    const activityMultipliers = {
      'Sedentary': 1.2,
      'Lightly Active': 1.375,
      'Moderately Active': 1.55,
      'Very Active': 1.725,
      'Extra Active': 1.9
    };
    const multiplier = activityMultipliers[calcInputs.activityLevel] || 1.55;
    const calculatedTdee = Math.round(calculatedBmr * multiplier);
    setTdee(calculatedTdee);

    // 3. Goal offset
    let targetCals = calculatedTdee;
    if (calcInputs.goal === 'Bulk') {
      targetCals += 400; // Calorie surplus
    } else if (calcInputs.goal === 'Cut') {
      targetCals -= 500; // Calorie deficit
    }
    setCalorieGoal(targetCals);

    // 4. Macro Splits calculation
    // Protein: 2.2g per kg of bodyweight
    const proteinGrams = Math.round(calcInputs.weight * 2.2);
    const proteinCalories = proteinGrams * 4;

    // Fats: 25% of total calories
    const fatCalories = targetCals * 0.25;
    const fatGrams = Math.round(fatCalories / 9);

    // Carbs: Remaining calories
    const carbCalories = targetCals - (proteinCalories + fatCalories);
    const carbGrams = Math.round(carbCalories / 4);

    setMacroSplit({
      protein: proteinGrams,
      carbs: carbGrams,
      fats: fatGrams
    });
  }, [calcInputs]);

  // Handle food search filter
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults(foodDatabase);
    } else {
      const filtered = foodDatabase.filter(food => 
        food.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
    }
  }, [searchQuery]);

  // Add custom food logs manually
  const [customFood, setCustomFood] = useState({ name: '', calories: '', protein: '', carbs: '', fats: '' });
  const [showCustomForm, setShowCustomForm] = useState(false);

  const handleCustomFoodSubmit = (e) => {
    e.preventDefault();
    if (!customFood.name || !customFood.calories) {
      alert('Food name and calories are required');
      return;
    }
    addFoodItem({
      name: customFood.name,
      calories: parseInt(customFood.calories),
      protein: parseInt(customFood.protein) || 0,
      carbs: parseInt(customFood.carbs) || 0,
      fats: parseInt(customFood.fats) || 0
    });
    setCustomFood({ name: '', calories: '', protein: '', carbs: '', fats: '' });
    setShowCustomForm(false);
  };

  // BMI Value
  const bmi = calcInputs.height > 0 ? (calcInputs.weight / Math.pow(calcInputs.height / 100, 2)).toFixed(1) : 0;
  
  const getBmiCategory = (val) => {
    if (val < 18.5) return { label: 'Underweight', color: 'var(--red)' };
    if (val < 25) return { label: 'Normal weight', color: 'var(--green)' };
    if (val < 30) return { label: 'Overweight', color: 'var(--primary)' };
    return { label: 'Obese', color: 'var(--red)' };
  };
  const bmiCategory = getBmiCategory(bmi);

  // SVG calculations for pie charts
  const totalMacros = (macrosConsumed.protein + macrosConsumed.carbs + macrosConsumed.fats) || 1;
  const pPercent = Math.round((macrosConsumed.protein / totalMacros) * 100);
  const cPercent = Math.round((macrosConsumed.carbs / totalMacros) * 100);
  const fPercent = Math.round((macrosConsumed.fats / totalMacros) * 100);

  // Remaining calories math
  const remainingCals = calorieGoal - caloriesConsumed;
  const calPercent = Math.min(100, Math.round((caloriesConsumed / calorieGoal) * 100));

  return (
    <div className="calorie-page container section-padding">
      
      {/* Header */}
      <div className="page-header text-center animate-fade-in">
        <span className="badge badge-primary">Macro Tracker</span>
        <h1 className="heading-bebas page-title">CALORIE & NUTRITION ENGINE</h1>
        <p className="section-subtitle">Manage your daily caloric target, calculate key metabolic rates (BMR, TDEE), and log meal boxes to hit macronutrient splits.</p>
      </div>

      {/* Top dashboard summary widgets */}
      <div className="macro-dashboard-grid">
        {/* Remaining Calories Circular Ring */}
        <div className="dashboard-widget-card glass-panel text-center">
          <h3 className="heading-bebas text-gradient">DAILY CALORIES</h3>
          
          <div className="widget-main-svg">
            <svg viewBox="0 0 100 100" className="radial-svg">
              <circle cx="50" cy="50" r="42" className="radial-bg" />
              <circle 
                cx="50" 
                cy="50" 
                r="42" 
                className="radial-fill" 
                style={{
                  strokeDashoffset: 264 - (264 * calPercent) / 100
                }}
              />
            </svg>
            <div className="radial-text">
              <span className="radial-large-num">{remainingCals > 0 ? remainingCals : 0}</span>
              <span className="radial-sub">kcal left</span>
            </div>
          </div>

          <div className="calorie-summary-row">
            <div>
              <span className="label">Target</span>
              <span className="val text-light">{calorieGoal} kcal</span>
            </div>
            <div className="divider-v"></div>
            <div>
              <span className="label">Eaten</span>
              <span className="val text-primary">{caloriesConsumed} kcal</span>
            </div>
          </div>
        </div>

        {/* Macros split progress bars */}
        <div className="dashboard-widget-card glass-panel">
          <h3 className="heading-bebas text-center text-gradient">MACRONUTRIENTS TARGETS</h3>
          <div className="macro-bar-list">
            
            {/* Protein */}
            <div className="macro-progress-item">
              <div className="item-labels">
                <span><strong>Protein</strong> (2.2g/kg)</span>
                <span>{macrosConsumed.protein}g / {macroSplit.protein}g</span>
              </div>
              <div className="progress-bar-bg">
                <div 
                  className="progress-bar-fill protein" 
                  style={{ width: `${Math.min(100, Math.round((macrosConsumed.protein / macroSplit.protein) * 100))}%` }}
                ></div>
              </div>
            </div>

            {/* Carbs */}
            <div className="macro-progress-item">
              <div className="item-labels">
                <span><strong>Carbs</strong> (Fuel Source)</span>
                <span>{macrosConsumed.carbs}g / {macroSplit.carbs}g</span>
              </div>
              <div className="progress-bar-bg">
                <div 
                  className="progress-bar-fill carbs" 
                  style={{ width: `${Math.min(100, Math.round((macrosConsumed.carbs / macroSplit.carbs) * 100))}%` }}
                ></div>
              </div>
            </div>

            {/* Fats */}
            <div className="macro-progress-item">
              <div className="item-labels">
                <span><strong>Fats</strong> (Hormonal Health)</span>
                <span>{macrosConsumed.fats}g / {macroSplit.fats}g</span>
              </div>
              <div className="progress-bar-bg">
                <div 
                  className="progress-bar-fill fats" 
                  style={{ width: `${Math.min(100, Math.round((macrosConsumed.fats / macroSplit.fats) * 100))}%` }}
                ></div>
              </div>
            </div>

          </div>
        </div>

        {/* Water & Stats widget */}
        <div className="dashboard-widget-card glass-panel text-center">
          <h3 className="heading-bebas text-gradient">WATER HYDRATION</h3>
          <div className="water-widget-content">
            <Droplet className="water-droplet-icon animate-bounce text-primary" size={48} />
            <div className="water-text">
              <span className="water-amount">{waterIntake} Liters</span>
              <p>Target: 3.5 Liters per day</p>
            </div>
            <div className="water-incrementers">
              <button onClick={() => setWaterIntake(prev => parseFloat((prev + 0.25).toFixed(2)))} className="btn btn-secondary btn-sm">
                +250ml
              </button>
              <button onClick={() => setWaterIntake(prev => parseFloat((prev + 0.5).toFixed(2)))} className="btn btn-primary btn-sm">
                +500ml
              </button>
              <button 
                onClick={() => setWaterIntake(prev => prev > 0.25 ? parseFloat((prev - 0.25).toFixed(2)) : 0)} 
                className="btn btn-secondary btn-sm"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Left inputs and stats, Right Food logs */}
      <div className="calorie-grid-layout">
        
        {/* Left Side: Calculations Inputs & BMR Details */}
        <div className="calc-sidebar">
          <div className="glass-panel form-card">
            <h3 className="heading-bebas text-primary form-title">METABOLIC PROFILE</h3>
            <div className="param-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Age</label>
                  <input 
                    type="number" 
                    name="age" 
                    value={calcInputs.age} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select name="gender" value={calcInputs.gender} onChange={handleInputChange} className="input-field">
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Weight (kg)</label>
                  <input 
                    type="number" 
                    name="weight" 
                    value={calcInputs.weight} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Height (cm)</label>
                  <input 
                    type="number" 
                    name="height" 
                    value={calcInputs.height} 
                    onChange={handleInputChange}
                    className="input-field" 
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Activity Multiplier</label>
                <select name="activityLevel" value={calcInputs.activityLevel} onChange={handleInputChange} className="input-field">
                  <option value="Sedentary">Sedentary (No Training)</option>
                  <option value="Lightly Active">Lightly Active (1-3 days/wk)</option>
                  <option value="Moderately Active">Moderately Active (3-5 days/wk)</option>
                  <option value="Very Active">Very Active (6-7 days heavy training)</option>
                  <option value="Extra Active">Extra Active (Double split/Athlete)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Goal Target</label>
                <select name="goal" value={calcInputs.goal} onChange={handleInputChange} className="input-field">
                  <option value="Bulk">Lean Bulking (+400 kcal surplus)</option>
                  <option value="Maintain">Maintain Mass (TDEE balance)</option>
                  <option value="Cut">Deficit Shredding (-500 kcal deficit)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Calculator Output Readout */}
          <div className="glass-panel calc-output-card">
            <h3 className="heading-bebas text-gradient text-center">RESULTS SUMMARY</h3>
            <div className="result-metric-list">
              <div className="metric-row">
                <span>BMI Score</span>
                <span className="val text-light">{bmi} kg/m²</span>
              </div>
              <div className="metric-row">
                <span>BMI Classification</span>
                <span className="badge" style={{ backgroundColor: bmiCategory.color, color: '#000', fontWeight: 'bold' }}>
                  {bmiCategory.label}
                </span>
              </div>
              <div className="metric-row">
                <span>Basal Metabolic Rate (BMR)</span>
                <span className="val text-light">{bmr} kcal</span>
              </div>
              <div className="metric-row font-bold text-primary">
                <span>Maintenance (TDEE)</span>
                <span className="val">{tdee} kcal</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Food Logger & Search */}
        <div className="food-logger-content">
          
          {/* Food Search and Mini-Database */}
          <div className="glass-panel food-search-panel">
            <div className="search-header-row">
              <h3 className="heading-bebas"><Search size={16} className="text-primary" /> SEARCH NUTRITION DATABASE</h3>
              <button 
                onClick={() => setShowCustomForm(!showCustomForm)} 
                className="btn btn-secondary btn-sm"
              >
                {showCustomForm ? 'Cancel Custom' : 'Add Custom Food'}
              </button>
            </div>

            {showCustomForm ? (
              <form onSubmit={handleCustomFoodSubmit} className="custom-food-form animate-fade-in">
                <div className="form-group">
                  <label className="form-label">Food Title</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Tuna and sweet potato" 
                    value={customFood.name}
                    onChange={(e) => setCustomFood(prev => ({ ...prev, name: e.target.value }))}
                    className="input-field" 
                    required
                  />
                </div>
                <div className="form-row-4">
                  <div className="form-group">
                    <label className="form-label">Kcal</label>
                    <input 
                      type="number" 
                      placeholder="Calories" 
                      value={customFood.calories}
                      onChange={(e) => setCustomFood(prev => ({ ...prev, calories: e.target.value }))}
                      className="input-field" 
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Protein (g)</label>
                    <input 
                      type="number" 
                      placeholder="g" 
                      value={customFood.protein}
                      onChange={(e) => setCustomFood(prev => ({ ...prev, protein: e.target.value }))}
                      className="input-field" 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Carbs (g)</label>
                    <input 
                      type="number" 
                      placeholder="g" 
                      value={customFood.carbs}
                      onChange={(e) => setCustomFood(prev => ({ ...prev, carbs: e.target.value }))}
                      className="input-field" 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Fats (g)</label>
                    <input 
                      type="number" 
                      placeholder="g" 
                      value={customFood.fats}
                      onChange={(e) => setCustomFood(prev => ({ ...prev, fats: e.target.value }))}
                      className="input-field" 
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary btn-block">Add Custom Log</button>
              </form>
            ) : (
              <>
                <div className="search-bar-wrapper">
                  <Search className="search-icon" size={18} />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search foods (e.g. Chicken breast, Eggs, Rice, Steak, Salmon...)" 
                    className="input-field search-input"
                  />
                </div>

                <div className="search-results-list">
                  {searchResults.map((food, idx) => (
                    <div key={idx} className="search-result-item">
                      <div className="res-details">
                        <span className="res-name">{food.name}</span>
                        <span className="res-serving">({food.serving}) • <strong className="text-primary">{food.calories} kcal</strong></span>
                        <div className="res-macros">
                          <span>P: {food.protein}g</span>
                          <span>C: {food.carbs}g</span>
                          <span>F: {food.fats}g</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => addFoodItem(food)} 
                        className="btn btn-primary btn-icon-only btn-sm"
                        title="Add to Log"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Current Daily Food Log */}
          <div className="glass-panel logged-meals-panel">
            <h3 className="heading-bebas text-gradient">TODAY'S LOGGED MEALS</h3>
            <div className="food-log-list">
              {foodLog.length === 0 ? (
                <div className="no-foods text-center py-4">
                  <Utensils size={32} className="text-muted" />
                  <p>No meals logged yet today. Use the search to add elements.</p>
                </div>
              ) : (
                foodLog.map((food) => (
                  <div key={food.id} className="food-log-item">
                    <div className="log-left">
                      <span className="log-time">{food.time}</span>
                      <div className="log-title-area">
                        <span className="log-name">{food.name}</span>
                        <div className="log-macros">
                          <span className="p">P: {food.protein}g</span>
                          <span className="c">C: {food.carbs}g</span>
                          <span className="f">F: {food.fats}g</span>
                        </div>
                      </div>
                    </div>
                    <div className="log-right">
                      <span className="log-cals">{food.calories} kcal</span>
                      <button onClick={() => removeFoodItem(food.id)} className="btn-delete-log text-muted">
                        <Trash size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* SVGs Charts - Macro splits and trends */}
          <div className="calorie-charts-row">
            {/* SVG Pie Chart for Macro Splits */}
            <div className="glass-panel chart-box text-center">
              <h4 className="heading-bebas">MACRO DISTRIBUTION</h4>
              <div className="pie-chart-wrapper">
                <svg viewBox="0 0 36 36" className="pie-svg">
                  <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#222" strokeWidth="3" />
                  {/* Protein segment */}
                  <circle 
                    cx="18" 
                    cy="18" 
                    r="15.915" 
                    fill="transparent" 
                    stroke="var(--primary)" 
                    strokeWidth="3.2" 
                    strokeDasharray={`${pPercent} ${100 - pPercent}`}
                    strokeDashoffset="25"
                  />
                  {/* Carbs segment */}
                  <circle 
                    cx="18" 
                    cy="18" 
                    r="15.915" 
                    fill="transparent" 
                    stroke="#00E5FF" 
                    strokeWidth="3.2" 
                    strokeDasharray={`${cPercent} ${100 - cPercent}`}
                    strokeDashoffset={100 - pPercent + 25}
                  />
                  {/* Fats segment */}
                  <circle 
                    cx="18" 
                    cy="18" 
                    r="15.915" 
                    fill="transparent" 
                    stroke="#FF3B30" 
                    strokeWidth="3.2" 
                    strokeDasharray={`${fPercent} ${100 - fPercent}`}
                    strokeDashoffset={100 - pPercent - cPercent + 25}
                  />
                </svg>
                <div className="pie-chart-legend">
                  <div className="legend-item"><span className="dot yellow"></span> Protein ({pPercent}%)</div>
                  <div className="legend-item"><span className="dot cyan"></span> Carbs ({cPercent}%)</div>
                  <div className="legend-item"><span className="dot red"></span> Fats ({fPercent}%)</div>
                </div>
              </div>
            </div>

            {/* Custom SVG Line Chart for Weight Trend */}
            <div className="glass-panel chart-box">
              <h4 className="heading-bebas text-center">WEIGHT TREND (7 DAYS)</h4>
              <div className="svg-chart-container">
                <svg viewBox="0 0 300 120" className="line-chart-svg">
                  <g className="grid-lines">
                    <line x1="20" y1="20" x2="280" y2="20" stroke="rgba(0,0,0,0.06)" />
                    <line x1="20" y1="50" x2="280" y2="50" stroke="rgba(0,0,0,0.06)" />
                    <line x1="20" y1="80" x2="280" y2="80" stroke="rgba(0,0,0,0.06)" />
                  </g>
                  {/* Chart Line path */}
                  <path 
                    d="M 30 70 L 70 60 L 110 50 L 150 45 L 190 35 L 230 30 L 270 35" 
                    fill="none" 
                    stroke="var(--primary)" 
                    strokeWidth="2.5" 
                    strokeLinecap="round"
                  />
                  {/* Data Points */}
                  <circle cx="30" cy="70" r="3.5" fill="#000" stroke="var(--primary)" strokeWidth="2" />
                  <circle cx="70" cy="60" r="3.5" fill="#000" stroke="var(--primary)" strokeWidth="2" />
                  <circle cx="110" cy="50" r="3.5" fill="#000" stroke="var(--primary)" strokeWidth="2" />
                  <circle cx="150" cy="45" r="3.5" fill="#000" stroke="var(--primary)" strokeWidth="2" />
                  <circle cx="190" cy="35" r="3.5" fill="#000" stroke="var(--primary)" strokeWidth="2" />
                  <circle cx="230" cy="30" r="3.5" fill="#000" stroke="var(--primary)" strokeWidth="2" />
                  <circle cx="270" cy="35" r="3.5" fill="#000" stroke="var(--primary)" strokeWidth="2" />
                  
                  {/* X Axis Labels */}
                  <text x="30" y="105" fill="#888" fontSize="8" textAnchor="middle">M</text>
                  <text x="70" y="105" fill="#888" fontSize="8" textAnchor="middle">T</text>
                  <text x="110" y="105" fill="#888" fontSize="8" textAnchor="middle">W</text>
                  <text x="150" y="105" fill="#888" fontSize="8" textAnchor="middle">T</text>
                  <text x="190" y="105" fill="#888" fontSize="8" textAnchor="middle">F</text>
                  <text x="230" y="105" fill="#888" fontSize="8" textAnchor="middle">S</text>
                  <text x="270" y="105" fill="#888" fontSize="8" textAnchor="middle">S</text>
                </svg>
                <div className="weight-chart-note text-center">
                  <span className="text-muted">Current: <strong>82.5 kg</strong></span> • <span className="text-primary">Target: <strong>80.0 kg</strong></span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default CalorieCalculator;

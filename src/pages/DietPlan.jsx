import React, { useState } from 'react';
import { 
  Utensils, 
  Clock, 
  ShoppingBag, 
  BookOpen, 
  CheckCircle, 
  User, 
  ChevronRight, 
  DollarSign, 
  PlusCircle, 
  Check 
} from 'lucide-react';

const DietPlan = () => {
  // Active Nutrition Plan Category
  const [activePlan, setActivePlan] = useState('gain');

  // Interactive modal for personalized consult
  const [consultModal, setConsultModal] = useState(false);
  const [consultSubmitted, setConsultSubmitted] = useState(false);
  const [consultForm, setConsultForm] = useState({ name: '', email: '', phone: '', program: 'Apex Elite Plan', notes: '' });

  // Recipe overlay
  const [activeRecipe, setActiveRecipe] = useState(null);

  // Grocery List Modal state
  const [groceryModal, setGroceryModal] = useState(null);

  const pricingTiers = [
    {
      name: "Starter Shred",
      price: "$29",
      period: "one-time",
      features: [
        "12-Week Meal Framework",
        "Calorie Target Customization",
        "PDF Grocery List Guides",
        "Email Support Responses"
      ],
      recommended: false
    },
    {
      name: "Apex Elite Plan",
      price: "$59",
      period: "monthly",
      features: [
        "Fully Custom Macro Blueprint",
        "Weekly Plan Adjustments",
        "WhatsApp Direct Coach Chat",
        "Supplement Guide Stack",
        "1-on-1 Kickoff Consultation"
      ],
      recommended: true
    },
    {
      name: "Pro Hypertrophy",
      price: "$149",
      period: "3-months prep",
      features: [
        "IFBB Pro Coach Assignment",
        "Bi-weekly Video Call Checkins",
        "Custom Recipe Book Access",
        "Blood Panel Review Adjustments",
        "Competition / Bulk Stacking"
      ],
      recommended: false
    }
  ];

  const dietPlans = {
    gain: {
      title: "Muscle Gain Diet Plan",
      desc: "Designed to provide a moderate calorie surplus with optimal protein to repair muscle tissue and facilitate hypertrophy.",
      totalCals: "3100 kcal",
      macros: "220g Protein | 380g Carbs | 80g Fats",
      meals: [
        {
          type: "Breakfast",
          name: "Apex Hypertrophy Oatmeal",
          cals: 750,
          prep: "10 mins",
          macros: "P: 45g | C: 95g | F: 18g",
          ingredients: ["100g Rolled Oats", "2 scoops Whey Protein", "1 tbsp Peanut Butter", "1 medium Banana", "250ml Almond Milk"],
          recipe: "1. Cook oats in water or milk. 2. Stir in whey protein once warm (do not boil whey). 3. Top with sliced banana, peanut butter, and a dash of cinnamon."
        },
        {
          type: "Lunch",
          name: "Premium Steak & Sweet Potato",
          cals: 850,
          prep: "25 mins",
          macros: "P: 58g | C: 85g | F: 22g",
          ingredients: ["200g Ribeye/Flank Steak", "300g Sweet Potatoes", "100g Steamed Broccoli", "1 tbsp Olive Oil"],
          recipe: "1. Season steak with salt/pepper. Grill for 4 mins each side. 2. Pierce sweet potatoes and microwave/roast until soft. 3. Serve with steamed broccoli drizzled in olive oil."
        },
        {
          type: "Dinner",
          name: "Atlantic Salmon & Quinoa Plate",
          cals: 800,
          prep: "20 mins",
          macros: "P: 52g | C: 70g | F: 24g",
          ingredients: ["180g Salmon Fillet", "150g Quinoa Cooked", "150g Asparagus", "Lemon juice"],
          recipe: "1. Bake salmon at 200°C for 15 mins. 2. Cook quinoa in chicken broth. 3. Pan-sear asparagus with garlic. 4. Plate and drizzle lemon over salmon."
        },
        {
          type: "Snacks",
          name: "Greek Yogurt & Almond Crunch",
          cals: 450,
          prep: "5 mins",
          macros: "P: 35g | C: 40g | F: 12g",
          ingredients: ["250g 0% Greek Yogurt", "30g Almonds", "15g Organic Honey", "50g Blueberries"],
          recipe: "1. Scoop Greek yogurt into a bowl. 2. Mix in honey. 3. Top with almonds and blueberries."
        },
        {
          type: "Supplements",
          name: "Apex Mass Build Stack",
          cals: 250,
          prep: "2 mins",
          macros: "P: 30g | C: 90g | F: 4g",
          ingredients: ["5g Creatine Monohydrate", "1 scoop Vitargo/Carb powder", "1 scoop Whey Isolate"],
          recipe: "Mix in shaker cup with 400ml water and consume immediately post-workout."
        }
      ]
    },
    loss: {
      title: "Fat Loss Shred Plan",
      desc: "High protein, fiber-rich deficit layout targeted at maintaining muscular mass while stripping body adipose layers.",
      totalCals: "1900 kcal",
      macros: "185g Protein | 140g Carbs | 55g Fats",
      meals: [
        {
          type: "Breakfast",
          name: "Egg White & Avocado Wrap",
          cals: 420,
          prep: "12 mins",
          macros: "P: 35g | C: 25g | F: 14g",
          ingredients: ["6 Egg Whites", "1 Whole Egg", "1 Whole Wheat Tortilla", "50g Avocado", "Salsa"],
          recipe: "1. Scramble egg whites and the single egg. 2. Fill whole wheat wrap. 3. Add mashed avocado and top with salsa."
        },
        {
          type: "Lunch",
          name: "Classic Shred Chicken Salad",
          cals: 480,
          prep: "15 mins",
          macros: "P: 50g | C: 20g | F: 15g",
          ingredients: ["180g Chicken Breast", "200g Mixed Salad Greens", "50g Cucumber & Tomato", "30g Feta Cheese", "Lemon Vinaigrette"],
          recipe: "1. Grill chicken breast and slice. 2. Toss greens, tomatoes, cucumbers, and feta. 3. Dress lightly with lemon juice and olive oil vinaigrette."
        },
        {
          type: "Dinner",
          name: "Lean White Fish & Greens",
          cals: 450,
          prep: "18 mins",
          macros: "P: 48g | C: 30g | F: 10g",
          ingredients: ["200g Cod/Tilapia Fillet", "200g Zucchini Noodles", "100g Jasmine Rice Cooked", "1 tsp butter"],
          recipe: "1. Pan-sear white fish in butter. 2. Saute zucchini noodles with garlic. 3. Serve alongside jasmine rice."
        },
        {
          type: "Snacks",
          name: "Protein Shake & Berry Mix",
          cals: 300,
          prep: "3 mins",
          macros: "P: 30g | C: 35g | F: 4g",
          ingredients: ["1.5 scoops Whey Protein", "150g Strawberries/Blackberries", "Water/Ice"],
          recipe: "Blend berries, whey, and water with ice into a refreshing smoothie."
        },
        {
          type: "Supplements",
          name: "Shredding Essentials",
          cals: 0,
          prep: "1 min",
          macros: "P: 0g | C: 0g | F: 0g",
          ingredients: ["Multi-Vitamin", "1000mg Omega-3 Fish Oil", "200mg Caffeine (Pre-workout)"],
          recipe: "Consume stack with breakfast and morning fluids."
        }
      ]
    },
    protein: {
      title: "High Protein Build Plan",
      desc: "Supercharged amino profiles for rapid muscle recovery and body recompositioning cycles.",
      totalCals: "2500 kcal",
      macros: "250g Protein | 190g Carbs | 60g Fats",
      meals: [
        {
          type: "Breakfast",
          name: "Egg White Omelet & Turkey Bacon",
          cals: 500,
          prep: "15 mins",
          macros: "P: 55g | C: 15g | F: 16g",
          ingredients: ["8 Egg Whites", "2 Slices Turkey Bacon", "30g Low Fat Cheddar", "2 slices Ezekiel Bread"],
          recipe: "Cook omelet, fold in low fat cheddar and diced turkey bacon. Serve with toasted Ezekiel bread."
        },
        {
          type: "Lunch",
          name: "Turkey Breast & Quinoa Bowl",
          cals: 650,
          prep: "15 mins",
          macros: "P: 60g | C: 60g | F: 12g",
          ingredients: ["220g Ground Turkey Breast", "150g Quinoa Cooked", "Bell Peppers & Onions", "Soy Sauce"],
          recipe: "Brown the ground turkey with diced peppers and onions. Toss with quinoa and stir-fry with low-sodium soy sauce."
        },
        {
          type: "Dinner",
          name: "Premium Sirloin & Asparagus",
          cals: 700,
          prep: "20 mins",
          macros: "P: 62g | C: 40g | F: 20g",
          ingredients: ["220g Sirloin Steak Lean", "150g Rice Cooked", "150g Roasted Asparagus"],
          recipe: "Pan-sear steak. Serve with white rice and garlic asparagus."
        },
        {
          type: "Snacks",
          name: "Cottage Cheese Pineapple Cup",
          cals: 350,
          prep: "5 mins",
          macros: "P: 38g | C: 25g | F: 8g",
          ingredients: ["250g Low Fat Cottage Cheese", "100g Fresh Pineapple Chunks", "15g Cashews"],
          recipe: "Scoop cottage cheese, top with pineapple and crushed cashews."
        },
        {
          type: "Supplements",
          name: "Apex BCAA / Glutamine Stack",
          cals: 50,
          prep: "2 mins",
          macros: "P: 10g | C: 2g | F: 0g",
          ingredients: ["10g Essential Aminos (EAA)", "5g Glutamine Powder"],
          recipe: "Mix in shaker cup and sip during heavy training sessions."
        }
      ]
    },
    vegan: {
      title: "Plant-Based Athlete Plan",
      desc: "100% Vegan profile leveraging clean legumes, soy templates, and seed fats to support workout adaptation.",
      totalCals: "2400 kcal",
      macros: "160g Protein | 290g Carbs | 68g Fats",
      meals: [
        {
          type: "Breakfast",
          name: "Tofu Scramble & Hummus Toast",
          cals: 550,
          prep: "15 mins",
          macros: "P: 38g | C: 45g | F: 18g",
          ingredients: ["200g Firm Tofu Crumbled", "2 slices Sourdough Bread", "2 tbsp Hummus", "Spinach & Turmeric"],
          recipe: "Scramble tofu in pan with turmeric and spinach. Serve with sourdough spread with hummus."
        },
        {
          type: "Lunch",
          name: "Tempeh & Quinoa Power Bowl",
          cals: 650,
          prep: "20 mins",
          macros: "P: 42g | C: 70g | F: 20g",
          ingredients: ["150g Tempeh Cubed", "150g Quinoa Cooked", "100g Black Beans", "1/4 Avocado", "Tahini Drizzle"],
          recipe: "Bake tempeh cubes. Assemble bowl with quinoa, beans, avocado, and drizzle tahini sauce."
        },
        {
          type: "Dinner",
          name: "Lentil Pasta Hypertrophy Bowl",
          cals: 700,
          prep: "15 mins",
          macros: "P: 48g | C: 85g | F: 14g",
          ingredients: ["100g Lentil/Chickpea Pasta Raw", "150g Marinara Sauce", "50g Pea Protein Crumbles", "Nutritional Yeast"],
          recipe: "Boil lentil pasta. Saute pea protein in marinara sauce. Toss pasta in sauce and garnish with nutritional yeast."
        },
        {
          type: "Snacks",
          name: "Vegan Peak Smoothie",
          cals: 400,
          prep: "5 mins",
          macros: "P: 32g | C: 40g | F: 12g",
          ingredients: ["1.5 scoops Pea/Rice Protein Blend", "1 tbsp Almond Butter", "150g Mixed Berries", "300ml Water/Ice"],
          recipe: "Blend protein powder, almond butter, berries, and water into a smooth shake."
        },
        {
          type: "Supplements",
          name: "Vegan Micronutrient stack",
          cals: 0,
          prep: "1 min",
          macros: "P: 0g | C: 0g | F: 0g",
          ingredients: ["Vitamin B12 Spray", "1000mg Algae Omega-3", "5000IU Vitamin D3 (Vegan)"],
          recipe: "Take B12 spray under tongue, swallow capsules with water."
        }
      ]
    },
    athlete: {
      title: "Elite Athlete Performance Plan",
      desc: "Designed for individuals undergoing high training volume, requiring ample glycogen loading and high energy levels.",
      totalCals: "3500 kcal",
      macros: "200g Protein | 480g Carbs | 85g Fats",
      meals: [
        {
          type: "Breakfast",
          name: "Pancake Hypertrophy Feast",
          cals: 900,
          prep: "20 mins",
          macros: "P: 48g | C: 120g | F: 22g",
          ingredients: ["100g Protein Pancake Mix", "2 Whole Eggs", "1 scoop Whey", "50g Maple Syrup", "100g Blueberries"],
          recipe: "Whisk pancake mix, eggs, whey, and water. Fry. Top with fresh blueberries and organic maple syrup."
        },
        {
          type: "Lunch",
          name: "Atlantic Cod & Jasmine Rice Heap",
          cals: 950,
          prep: "20 mins",
          macros: "P: 52g | C: 130g | F: 16g",
          ingredients: ["220g Baked Cod", "350g Cooked Jasmine Rice", "150g Roasted Asparagus", "1 tbsp Olive Oil"],
          recipe: "Bake cod. Steam jasmine rice. Plate cod and rice together, side with asparagus drizzled in olive oil."
        },
        {
          type: "Dinner",
          name: "Chicken Breast & Teriyaki Noodles",
          cals: 900,
          prep: "20 mins",
          macros: "P: 55g | C: 110g | F: 18g",
          ingredients: ["200g Chicken Breast", "120g Soba Noodles Raw", "Teriyaki Sauce", "Mixed stir-fry veggies"],
          recipe: "Grill and slice chicken. Boil noodles. Stir fry veggies and noodles with chicken in teriyaki sauce."
        },
        {
          type: "Snacks",
          name: "Banana & Almond Crunch Toast",
          cals: 500,
          prep: "5 mins",
          macros: "P: 25g | C: 70g | F: 16g",
          ingredients: ["2 slices Ezekiel Bread", "2 tbsp Almond Butter", "1 large Banana", "1 scoop Whey Shake on side"],
          recipe: "Toast Ezekiel bread, spread almond butter, cover with banana slices. Serve with shaker of whey isolate."
        },
        {
          type: "Supplements",
          name: "Intra-Workout Carb Stack",
          cals: 250,
          prep: "2 mins",
          macros: "P: 20g | C: 50g | F: 0g",
          ingredients: ["1 scoop Cyclic Dextrin", "15g Essential Amino Acids (EAA)", "5g Citrulline Malate"],
          recipe: "Dissolve in 700ml water and sip slowly during intense workout sessions."
        }
      ]
    }
  };

  const activeData = dietPlans[activePlan] || dietPlans.gain;

  const handleConsultSubmit = (e) => {
    e.preventDefault();
    setConsultSubmitted(true);
    setTimeout(() => {
      setConsultSubmitted(false);
      setConsultModal(false);
      setConsultForm({ name: '', email: '', phone: '', program: 'Apex Elite Plan', notes: '' });
    }, 2000);
  };

  return (
    <div className="diet-page container section-padding">
      
      {/* Header */}
      <div className="page-header text-center animate-fade-in">
        <span className="badge badge-primary">Apex Fueling</span>
        <h1 className="heading-bebas page-title">DIET & NUTRITION SCHEDULER</h1>
        <p className="section-subtitle">Fuel your muscle fibers with custom macros. Select your meal trajectory below to review recipe details and groceries.</p>
      </div>

      {/* Diet Plan Category Navigation tabs */}
      <div className="diet-tabs-nav">
        <button onClick={() => setActivePlan('gain')} className={`diet-tab-btn ${activePlan === 'gain' ? 'active' : ''}`}>
          Muscle Gain
        </button>
        <button onClick={() => setActivePlan('loss')} className={`diet-tab-btn ${activePlan === 'loss' ? 'active' : ''}`}>
          Fat Loss
        </button>
        <button onClick={() => setActivePlan('protein')} className={`diet-tab-btn ${activePlan === 'protein' ? 'active' : ''}`}>
          High Protein
        </button>
        <button onClick={() => setActivePlan('vegan')} className={`diet-tab-btn ${activePlan === 'vegan' ? 'active' : ''}`}>
          Vegan Athlete
        </button>
        <button onClick={() => setActivePlan('athlete')} className={`diet-tab-btn ${activePlan === 'athlete' ? 'active' : ''}`}>
          Pro Performance
        </button>
      </div>

      {/* Main Selected Plan Display */}
      <div className="selected-diet-container glass-panel">
        <div className="diet-header-block">
          <div>
            <h2 className="heading-bebas text-gradient">{activeData.title}</h2>
            <p className="diet-desc-text">{activeData.desc}</p>
          </div>
          <div className="diet-summary-badge">
            <span className="cals">{activeData.totalCals}</span>
            <span className="macros">{activeData.macros}</span>
          </div>
        </div>

        {/* Meals Grid */}
        <div className="meals-breakdown-grid">
          {activeData.meals.map((meal, idx) => (
            <div key={idx} className="meal-breakdown-card glass-panel">
              <div className="meal-card-header">
                <span className="meal-type-label badge badge-primary">{meal.type}</span>
                <span className="meal-prep-time"><Clock size={12} /> {meal.prep}</span>
              </div>
              <h3 className="meal-title-name">{meal.name}</h3>
              <div className="meal-macro-row">{meal.macros}</div>
              <div className="meal-cals-bubble">{meal.cals} kcal</div>
              
              <div className="meal-card-actions">
                <button onClick={() => setActiveRecipe(meal)} className="btn btn-secondary btn-sm">
                  <BookOpen size={13} /> Recipe
                </button>
                <button onClick={() => setGroceryModal(meal)} className="btn btn-primary btn-sm">
                  <ShoppingBag size={13} /> Groceries
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Premium Consultation Tier Section */}
      <section className="premium-tier-section section-padding">
        <div className="text-center mb-5">
          <span className="badge badge-primary">Premium Custom Plans</span>
          <h2 className="heading-bebas section-title text-gradient">GET YOUR PERSONALIZED DIET PLAN</h2>
          <p className="section-subtitle">Need an absolute custom stack? Book a consultation with an IFBB Coach to design your cellular fueling blueprint.</p>
        </div>

        <div className="grid-responsive pricing-grid">
          {pricingTiers.map((tier, idx) => (
            <div key={idx} className={`pricing-card glass-panel ${tier.recommended ? 'recommended animate-pulse-glow' : ''}`}>
              {tier.recommended && <div className="recommended-ribbon">POPULAR CHOICE</div>}
              <h3 className="tier-name heading-bebas">{tier.name}</h3>
              <div className="price-row">
                <span className="price-currency">$</span>
                <span className="price-val">{tier.price.replace('$', '')}</span>
                <span className="price-period">/{tier.period}</span>
              </div>
              
              <ul className="tier-features-list">
                {tier.features.map((feat, fIdx) => (
                  <li key={fIdx}>
                    <Check size={14} className="text-primary" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => {
                  setConsultForm(prev => ({ ...prev, program: tier.name }));
                  setConsultModal(true);
                }} 
                className={`btn btn-block ${tier.recommended ? 'btn-primary' : 'btn-secondary'}`}
              >
                Book {tier.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Recipe Modal */}
      {activeRecipe && (
        <div className="modal-overlay" onClick={() => setActiveRecipe(null)}>
          <div className="modal-content glass-panel" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="heading-bebas text-gradient">{activeRecipe.name} - Recipe</h3>
              <button onClick={() => setActiveRecipe(null)} className="close-btn">&times;</button>
            </div>
            <div className="modal-body">
              <div className="recipe-stats-row">
                <span><strong>Prep Time:</strong> {activeRecipe.prep}</span>
                <span><strong>Calories:</strong> {activeRecipe.cals} kcal</span>
                <span><strong>Macros:</strong> {activeRecipe.macros}</span>
              </div>
              <div className="recipe-instructions-box">
                <h4>Cooking Steps:</h4>
                <p style={{ whiteSpace: 'pre-line', lineHeight: '1.8' }}>{activeRecipe.recipe}</p>
              </div>
              <button onClick={() => setActiveRecipe(null)} className="btn btn-primary btn-block mt-4">Got It</button>
            </div>
          </div>
        </div>
      )}

      {/* Grocery Modal */}
      {groceryModal && (
        <div className="modal-overlay" onClick={() => setGroceryModal(null)}>
          <div className="modal-content glass-panel" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="heading-bebas text-gradient">{groceryModal.type} Grocery list</h3>
              <button onClick={() => setGroceryModal(null)} className="close-btn">&times;</button>
            </div>
            <div className="modal-body">
              <p className="mb-3 text-muted">Check off items as you buy them at the grocery store:</p>
              <div className="grocery-checklist">
                {groceryModal.ingredients.map((ing, ingIdx) => (
                  <label key={ingIdx} className="checkbox-label grocery-item-label">
                    <input type="checkbox" className="checkbox-input" />
                    <span>{ing}</span>
                  </label>
                ))}
              </div>
              <button onClick={() => setGroceryModal(null)} className="btn btn-primary btn-block mt-4">Done</button>
            </div>
          </div>
        </div>
      )}

      {/* Consultation Booking Modal */}
      {consultModal && (
        <div className="modal-overlay" onClick={() => setConsultModal(null)}>
          <div className="modal-content glass-panel" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="heading-bebas text-gradient">CONSULTATION BOOKING</h3>
              <button onClick={() => setConsultModal(null)} className="close-btn">&times;</button>
            </div>
            <div className="modal-body">
              {consultSubmitted ? (
                <div className="text-center py-4 success-screen-box">
                  <CheckCircle size={60} className="text-primary spin-success mb-3" />
                  <h3>Consultation Scheduled!</h3>
                  <p>Our lead coach will contact you within 24 hours to schedule your kickoff onboarding call.</p>
                </div>
              ) : (
                <form onSubmit={handleConsultSubmit} className="consult-booking-form">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input 
                      type="text" 
                      className="input-field" 
                      placeholder="e.g. Alex Mercer" 
                      value={consultForm.name}
                      onChange={(e) => setConsultForm(prev => ({ ...prev, name: e.target.value }))}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input 
                      type="email" 
                      className="input-field" 
                      placeholder="alex@example.com" 
                      value={consultForm.email}
                      onChange={(e) => setConsultForm(prev => ({ ...prev, email: e.target.value }))}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Contact Number</label>
                    <input 
                      type="tel" 
                      className="input-field" 
                      placeholder="+1 (555) 000-0000" 
                      value={consultForm.phone}
                      onChange={(e) => setConsultForm(prev => ({ ...prev, phone: e.target.value }))}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Selected Tier</label>
                    <select 
                      className="input-field"
                      value={consultForm.program}
                      onChange={(e) => setConsultForm(prev => ({ ...prev, program: e.target.value }))}
                    >
                      <option value="Starter Shred">Starter Shred ($29)</option>
                      <option value="Apex Elite Plan">Apex Elite Plan ($59/mo)</option>
                      <option value="Pro Hypertrophy">Pro Hypertrophy ($149)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Additional Bio / Goal Notes</label>
                    <textarea 
                      className="input-field" 
                      rows="3" 
                      placeholder="e.g. Looking to compete next year / Recovering from shoulder tendonitis."
                      value={consultForm.notes}
                      onChange={(e) => setConsultForm(prev => ({ ...prev, notes: e.target.value }))}
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary btn-block">Confirm Consultation Booking</button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default DietPlan;

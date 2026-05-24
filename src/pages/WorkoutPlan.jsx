import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Dumbbell, 
  Flame, 
  Clock, 
  Award, 
  ChevronRight, 
  CheckSquare, 
  Square, 
  Play, 
  Volume2, 
  RotateCcw, 
  Droplet, 
  Save, 
  Download,
  AlertTriangle,
  Lightbulb,
  TrendingUp
} from 'lucide-react';

const WorkoutPlan = () => {
  const { 
    profile, 
    updateProfile, 
    workoutPlan, 
    workoutStreak, 
    completedList, 
    toggleExerciseComplete,
    waterIntake,
    setWaterIntake
  } = useContext(AppContext);

  // Form State
  const [formData, setFormData] = useState({ ...profile });
  const [isGenerated, setIsGenerated] = useState(true);

  // Set Timer State
  const [timerSeconds, setTimerSeconds] = useState(90);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerMax, setTimerMax] = useState(90);

  // Water popup state
  const [showWaterReminder, setShowWaterReminder] = useState(false);

  // Exercise Detail Modal Simulation
  const [selectedExercise, setSelectedExercise] = useState(null);

  // Success alert states
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [workoutCompleteAlert, setWorkoutCompleteAlert] = useState(false);

  // Trigger random water reminder after page load
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWaterReminder(true);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  // Timer tick effect
  useEffect(() => {
    let interval = null;
    if (timerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(sec => sec - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setTimerRunning(false);
      // Trigger a subtle beep simulation
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        osc.connect(audioCtx.destination);
        osc.frequency.setValueAtTime(600, audioCtx.currentTime);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
      } catch (e) {
        console.log('Audio Context beep blocked by browser policy');
      }
      setTimerSeconds(timerMax);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timerSeconds, timerMax]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'weight' || name === 'height' || name === 'age' || name === 'workoutDays'
        ? parseFloat(value) || '' 
        : value
    }));
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsGenerated(true);
  };

  const startTimer = (seconds) => {
    setTimerMax(seconds);
    setTimerSeconds(seconds);
    setTimerRunning(true);
  };

  const addWater = (amount) => {
    setWaterIntake(prev => parseFloat((prev + amount).toFixed(1)));
    setShowWaterReminder(false);
  };

  const handleSaveWorkout = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleDownloadPDF = () => {
    // Generate text contents and trigger browser download
    let content = `APEX ATHLETICS - PERSONALIZED WORKOUT ROUTINE\n`;
    content += `==============================================\n`;
    content += `Profile: Age: ${profile.age} | Weight: ${profile.weight}kg | Height: ${profile.height}cm\n`;
    content += `Goal: ${profile.goal} | Experience: ${profile.experience}\n`;
    content += `Target Muscle Group: ${profile.targetMuscle}\n\n`;
    content += `Exercises:\n`;
    
    workoutPlan.forEach((ex, idx) => {
      content += `${idx + 1}. ${ex.name}\n`;
      content += `   Sets: ${ex.sets} | Reps: ${ex.reps} | Recommended Weight: ${ex.weight}\n`;
      content += `   Rest: ${ex.rest} | Target: ${ex.target} | Est. Calories: ${ex.calories} kcal\n`;
      content += `   Tips: ${ex.tips}\n\n`;
    });

    const blob = new Blob([content], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Apex_${profile.targetMuscle}_Routine.txt`;
    link.click();
  };

  // Monitor workout completion to show screen celebration
  const totalExercises = workoutPlan.length;
  const completedExercises = Object.values(completedList).filter(Boolean).length;
  const progressPercent = totalExercises > 0 ? Math.round((completedExercises / totalExercises) * 100) : 0;

  useEffect(() => {
    if (progressPercent === 100 && totalExercises > 0) {
      setWorkoutCompleteAlert(true);
    }
  }, [progressPercent, totalExercises]);

  return (
    <div className="workout-page container section-padding">
      
      {/* Page Header */}
      <div className="page-header text-center animate-fade-in">
        <span className="badge badge-primary">Smart AI Assistant</span>
        <h1 className="heading-bebas page-title">WORKOUT GENERATOR</h1>
        <p className="section-subtitle">Input your specs and get high-octane custom routines optimized for muscle hypertrophy and strength conditioning.</p>
      </div>

      {/* Main Grid */}
      <div className="workout-grid-layout">
        
        {/* Left Side: Parameters Form & Timer */}
        <div className="workout-sidebar">
          
          {/* Streak Card */}
          <div className="streak-card glass-panel text-center">
            <Flame className="streak-icon text-primary animate-pulse-glow" size={40} />
            <h2 className="heading-bebas">{workoutStreak} DAY STREAK</h2>
            <p>Consistency is key. Keep checking off your reps!</p>
            <div className="weekly-split-view">
              <span className="split-title">Target splits this week:</span>
              <div className="splits-dots">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
                  <div key={idx} className={`split-dot-wrapper`}>
                    <span className="split-dot-label">{day}</span>
                    <span className={`split-dot ${idx < 5 ? 'active' : 'rest'}`}></span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="glass-panel form-card">
            <h3 className="heading-bebas form-title text-primary">Your Attributes</h3>
            <form onSubmit={handleGenerate} className="param-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Age</label>
                  <input 
                    type="number" 
                    name="age" 
                    value={formData.age} 
                    onChange={handleFormChange}
                    className="input-field" 
                    min="12" max="100" required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleFormChange} className="input-field">
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Weight (kg)</label>
                  <input 
                    type="number" 
                    name="weight" 
                    value={formData.weight} 
                    onChange={handleFormChange}
                    className="input-field" 
                    min="30" max="250" required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Height (cm)</label>
                  <input 
                    type="number" 
                    name="height" 
                    value={formData.height} 
                    onChange={handleFormChange}
                    className="input-field" 
                    min="100" max="250" required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Fitness Goal</label>
                <select name="goal" value={formData.goal} onChange={handleFormChange} className="input-field">
                  <option value="Muscle Gain">Muscle Gain</option>
                  <option value="Fat Loss">Fat Loss</option>
                  <option value="Strength">Strength Power</option>
                  <option value="Lean Body">Lean & Toned</option>
                </select>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Experience</label>
                  <select name="experience" value={formData.experience} onChange={handleFormChange} className="input-field">
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Target Muscle</label>
                  <select name="targetMuscle" value={formData.targetMuscle} onChange={handleFormChange} className="input-field">
                    <option value="Chest">Chest</option>
                    <option value="Back">Back</option>
                    <option value="Legs">Legs</option>
                    <option value="Shoulders">Shoulders</option>
                    <option value="Biceps">Biceps</option>
                    <option value="Triceps">Triceps</option>
                    <option value="Core">Core</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-block">
                Generate AI Split
              </button>
            </form>
          </div>

          {/* Set Rest Timer */}
          <div className="timer-card glass-panel text-center">
            <h3 className="heading-bebas text-gradient"><Clock size={16} /> REST TIMER</h3>
            <div className="timer-circle-wrapper">
              <svg className="timer-svg" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" className="timer-bg-circle" />
                <circle 
                  cx="50" 
                  cy="50" 
                  r="45" 
                  className="timer-progress-circle" 
                  style={{
                    strokeDashoffset: 283 - (283 * timerSeconds) / timerMax
                  }}
                />
              </svg>
              <div className="timer-digits">
                <span className="timer-numbers">{timerSeconds}</span>
                <span className="timer-label">secs</span>
              </div>
            </div>
            <div className="timer-controls">
              <button 
                onClick={() => setTimerRunning(!timerRunning)} 
                className={`btn ${timerRunning ? 'btn-secondary' : 'btn-primary'}`}
              >
                {timerRunning ? 'Pause' : 'Start'}
              </button>
              <button onClick={() => { setTimerRunning(false); setTimerSeconds(timerMax); }} className="btn btn-secondary">
                <RotateCcw size={16} />
              </button>
            </div>
            <div className="timer-quick-presets">
              <button onClick={() => startTimer(45)} className="preset-btn">45s</button>
              <button onClick={() => startTimer(60)} className="preset-btn">60s</button>
              <button onClick={() => startTimer(90)} className="preset-btn">90s</button>
              <button onClick={() => startTimer(120)} className="preset-btn">2m</button>
            </div>
          </div>
        </div>

        {/* Right Side: Exercise Routines */}
        <div className="workout-content">
          {isGenerated ? (
            <div className="active-routine">
              
              {/* Tracker Bar */}
              <div className="routine-tracker-header glass-panel">
                <div className="tracker-top">
                  <div>
                    <h3 className="heading-bebas">{profile.targetMuscle} Routine</h3>
                    <p className="target-summary">{profile.goal} • {profile.experience}</p>
                  </div>
                  <div className="header-actions">
                    <button onClick={handleSaveWorkout} className="action-icon-btn text-primary">
                      <Save size={18} /> {saveSuccess ? 'Saved!' : 'Save Split'}
                    </button>
                    <button onClick={handleDownloadPDF} className="action-icon-btn">
                      <Download size={18} /> Download
                    </button>
                  </div>
                </div>

                <div className="tracker-progress">
                  <div className="progress-labels">
                    <span>Exercise Progress</span>
                    <span>{completedExercises} / {totalExercises} Done ({progressPercent}%)</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
                  </div>
                </div>
              </div>

              {/* Exercises List */}
              <div className="exercises-list">
                {workoutPlan.map((ex, idx) => (
                  <div key={idx} className={`exercise-card glass-panel ${completedList[idx] ? 'completed' : ''}`}>
                    <div className="ex-main-row">
                      {/* Checkbox */}
                      <button onClick={() => toggleExerciseComplete(idx)} className="ex-checkbox">
                        {completedList[idx] ? (
                          <CheckSquare className="text-primary check-icon" size={24} />
                        ) : (
                          <Square className="text-muted check-icon" size={24} />
                        )}
                      </button>

                      {/* Photo Demo Button */}
                      <div className="ex-thumbnail-wrapper" onClick={() => setSelectedExercise(ex)}>
                        <img 
                          src={
                            idx % 3 === 0 
                              ? "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=150"
                              : idx % 3 === 1
                              ? "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=150"
                              : "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=150"
                          } 
                          alt={ex.name} 
                          className="ex-thumb"
                        />
                        <div className="thumb-overlay">
                          <Play size={16} className="text-primary" />
                        </div>
                      </div>

                      {/* Ex details */}
                      <div className="ex-details">
                        <div className="ex-tags">
                          <span className="badge badge-primary">{ex.target}</span>
                          <span className="badge badge-secondary">{ex.difficulty}</span>
                        </div>
                        <h4>{ex.name}</h4>
                        <div className="ex-metrics">
                          <span><strong>Sets:</strong> {ex.sets}</span>
                          <span><strong>Reps:</strong> {ex.reps}</span>
                          <span><strong>Weight:</strong> {ex.weight}</span>
                          <span><strong>Rest:</strong> {ex.rest}</span>
                          <span><strong>Est. Burn:</strong> {ex.calories}kcal</span>
                        </div>
                      </div>

                      {/* Quick action buttons */}
                      <div className="ex-actions">
                        <button onClick={() => setSelectedExercise(ex)} className="btn btn-secondary btn-sm">
                          Postures
                        </button>
                        <button 
                          onClick={() => {
                            const secs = ex.rest.includes('s') ? parseInt(ex.rest) : 90;
                            startTimer(secs);
                          }} 
                          className="btn btn-primary btn-sm btn-icon"
                          title="Start Timer"
                        >
                          <Clock size={14} /> Rest
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="no-routine glass-panel text-center">
              <Dumbbell size={48} className="text-muted" />
              <h3>No Routine Active</h3>
              <p>Configure your parameters and click "Generate AI Split" to create your customized routine.</p>
            </div>
          )}
        </div>
      </div>

      {/* Exercise Posture Modal Simulation */}
      {selectedExercise && (
        <div className="modal-overlay" onClick={() => setSelectedExercise(null)}>
          <div className="modal-content glass-panel" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="heading-bebas text-gradient">{selectedExercise.name}</h3>
              <button onClick={() => setSelectedExercise(null)} className="close-btn">&times;</button>
            </div>
            
            <div className="modal-body">
              {/* Animated Demo Player */}
              <div className="video-player-mock">
                <img 
                  src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600" 
                  alt="Exercise demonstration" 
                  className="mock-video-frame" 
                />
                <div className="video-controls">
                  <Play size={24} className="text-primary animate-pulse-glow" />
                  <span className="player-time">0:14 / 0:45</span>
                  <div className="player-scrubber"><div className="scrubber-fill" style={{ width: '31%' }}></div></div>
                  <Volume2 size={18} />
                </div>
              </div>

              {/* Tips content */}
              <div className="posture-tips-section">
                <div className="tip-box success">
                  <div className="box-title"><Lightbulb size={16} /> CORRECT POSTURE</div>
                  <p>{selectedExercise.tips || 'Keep shoulder blades retracted and press up in a slight arc.'}</p>
                </div>

                <div className="tip-box danger">
                  <div className="box-title"><AlertTriangle size={16} /> COMMON MISTAKE</div>
                  <p>{selectedExercise.mistake || 'Flaring elbows outward, placing excessive strain on rotator cuffs.'}</p>
                </div>

                <div className="tip-box info">
                  <div className="box-title"><TrendingUp size={16} /> EXPERIENCE TIP</div>
                  <p>Incorporate a 1-second squeeze at the peak of the contraction to recruit maximum motor units.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Water Hydration Popup */}
      {showWaterReminder && (
        <div className="water-popup glass-panel animate-pulse-glow">
          <div className="water-popup-content">
            <Droplet className="water-icon animate-bounce text-primary" size={24} />
            <div>
              <h4>STAY HYDRATED</h4>
              <p>Current intake: <strong className="text-primary">{waterIntake}L</strong>. Remember to drink water between sets.</p>
            </div>
          </div>
          <div className="water-popup-actions">
            <button onClick={() => addWater(0.25)} className="btn btn-primary btn-sm">+250ml</button>
            <button onClick={() => addWater(0.5)} className="btn btn-primary btn-sm">+500ml</button>
            <button onClick={() => setShowWaterReminder(false)} className="btn btn-secondary btn-sm">Dismiss</button>
          </div>
        </div>
      )}

      {/* Routine Completed Modal */}
      {workoutCompleteAlert && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel text-center completed-workout-celebration">
            <Award className="gold-medal text-primary" size={80} />
            <h2 className="heading-bebas text-gradient">WORKOUT COMPLETE!</h2>
            <p>Outstanding effort. You checked off every exercise on your list today!</p>
            <div className="celebration-stats">
              <div>
                <span className="stat-value text-primary">+{workoutPlan.reduce((acc, curr) => acc + curr.calories, 0)}</span>
                <span className="stat-label">Est. Calories Burned</span>
              </div>
              <div>
                <span className="stat-value text-primary">{workoutStreak}</span>
                <span className="stat-label">Active Streak Days</span>
              </div>
            </div>
            <button 
              onClick={() => {
                setWorkoutCompleteAlert(false);
                // Clear checkmarks to allow logging again
                toggleExerciseComplete(-1); // dummy call or state reset
              }} 
              className="btn btn-primary"
            >
              Conclude Session
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default WorkoutPlan;

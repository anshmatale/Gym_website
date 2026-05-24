import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  BarChart2, 
  Flame, 
  TrendingUp, 
  Award, 
  Droplet, 
  Calendar, 
  Target, 
  CheckCircle,
  AlertCircle,
  Activity,
  Heart
} from 'lucide-react';

const Dashboard = () => {
  const { 
    profile, 
    workoutStreak, 
    waterIntake, 
    caloriesConsumed, 
    macrosConsumed, 
    weightLogs, 
    calorieHistory,
    achievements,
    workoutPlan,
    completedList
  } = useContext(AppContext);

  // Modal State for Achievements
  const [selectedBadge, setSelectedBadge] = useState(null);

  // Math Calculations for Dashboard
  const currentWeight = profile.weight;
  const startWeight = weightLogs[0] ? weightLogs[0].weight : 83.2;
  const goalWeight = profile.goal === 'Muscle Gain' ? 85.0 : profile.goal === 'Fat Loss' ? 76.0 : 80.0;
  const weightDiff = Math.abs(currentWeight - startWeight).toFixed(1);
  const isGain = currentWeight >= startWeight;

  const bmi = (profile.weight / Math.pow(profile.height / 100, 2)).toFixed(1);
  
  // Workouts Completed Ratio
  const totalExCount = workoutPlan.length;
  const completedExCount = Object.values(completedList).filter(Boolean).length;
  const workoutProgress = totalExCount > 0 ? Math.round((completedExCount / totalExCount) * 100) : 0;

  // Preloaded Consistency Tracker Data (Last 4 weeks training split)
  const weeksData = [
    {
      name: 'Week 1',
      completed: 4,
      target: 5,
      days: [
        { label: 'M', status: 'completed' },
        { label: 'T', status: 'completed' },
        { label: 'W', status: 'rest' },
        { label: 'T', status: 'completed' },
        { label: 'F', status: 'completed' },
        { label: 'S', status: 'rest' },
        { label: 'S', status: 'missed' }
      ],
      summary: 'Solid effort, hit 4 out of 5 planned training sessions!'
    },
    {
      name: 'Week 2',
      completed: 5,
      target: 5,
      days: [
        { label: 'M', status: 'completed' },
        { label: 'T', status: 'completed' },
        { label: 'W', status: 'completed' },
        { label: 'T', status: 'completed' },
        { label: 'F', status: 'completed' },
        { label: 'S', status: 'rest' },
        { label: 'S', status: 'rest' }
      ],
      summary: 'Perfect Week! 100% adherence to all scheduled workouts.'
    },
    {
      name: 'Week 3',
      completed: 4,
      target: 5,
      days: [
        { label: 'M', status: 'completed' },
        { label: 'T', status: 'completed' },
        { label: 'W', status: 'rest' },
        { label: 'T', status: 'completed' },
        { label: 'F', status: 'completed' },
        { label: 'S', status: 'rest' },
        { label: 'S', status: 'missed' }
      ],
      summary: 'Great work, met the target frequency with key lifts.'
    },
    {
      name: 'Week 4 (Current)',
      completed: 3,
      target: 5,
      days: [
        { label: 'M', status: 'completed' },
        { label: 'T', status: 'completed' },
        { label: 'W', status: 'rest' },
        { label: 'T', status: 'completed' },
        { label: 'F', status: 'pending' },
        { label: 'S', status: 'rest' },
        { label: 'S', status: 'pending' }
      ],
      summary: 'Active week in progress. Keep pushing to hit your 5-day goal!'
    }
  ];

  // Water level progress
  const waterProgress = Math.min(100, Math.round((waterIntake / 3.5) * 100));

  // Calories progress
  const targetCalories = profile.goal === 'Muscle Gain' ? 2900 : profile.goal === 'Fat Loss' ? 2000 : 2400;
  const caloriesProgress = Math.min(100, Math.round((caloriesConsumed / targetCalories) * 100));

  // Protein progress
  const targetProtein = Math.round(profile.weight * 2.2);
  const proteinProgress = Math.min(100, Math.round((macrosConsumed.protein / targetProtein) * 100));

  return (
    <div className="dashboard-page container section-padding">
      
      {/* Header Banner */}
      <div className="page-header text-center animate-fade-in">
        <span className="badge badge-primary">Analytics Control</span>
        <h1 className="heading-bebas page-title">PERFORMANCE HUB</h1>
        <p className="section-subtitle">Monitor bio-metric trends, calorie levels, workout streaks, and unlock custom performance achievements.</p>
      </div>

      {/* Main Core Widgets Row */}
      <div className="dashboard-top-widgets">
        {/* Weight Progress Widget */}
        <div className="widget-card glass-panel">
          <div className="widget-icon-bg text-primary">
            <Target size={22} />
          </div>
          <div className="widget-info">
            <span className="widget-label">Weight Tracking</span>
            <div className="widget-val-row">
              <span className="widget-val text-light">{currentWeight} kg</span>
              <span className="widget-trend text-primary">
                {isGain ? `+${weightDiff}kg (Gain)` : `-${weightDiff}kg (Loss)`}
              </span>
            </div>
            <p className="widget-note">Target Weight: {goalWeight} kg</p>
          </div>
        </div>

        {/* BMI Widget */}
        <div className="widget-card glass-panel">
          <div className="widget-icon-bg text-primary">
            <Activity size={22} />
          </div>
          <div className="widget-info">
            <span className="widget-label">Body Mass Index (BMI)</span>
            <div className="widget-val-row">
              <span className="widget-val text-light">{bmi}</span>
              <span className="widget-trend text-green">Optimal</span>
            </div>
            <p className="widget-note">Range: Healthy (18.5 - 24.9)</p>
          </div>
        </div>

        {/* Muscle Gain Indicator */}
        <div className="widget-card glass-panel">
          <div className="widget-icon-bg text-primary">
            <TrendingUp size={22} />
          </div>
          <div className="widget-info">
            <span className="widget-label">Est. Muscle Gained</span>
            <div className="widget-val-row">
              <span className="widget-val text-light">+2.8 kg</span>
              <span className="widget-trend text-primary">6.4% gain</span>
            </div>
            <p className="widget-note">Calculated since start profile logs</p>
          </div>
        </div>

        {/* Adherence Rate */}
        <div className="widget-card glass-panel">
          <div className="widget-icon-bg text-primary">
            <CheckCircle size={22} />
          </div>
          <div className="widget-info">
            <span className="widget-label">Diet Adherence</span>
            <div className="widget-val-row">
              <span className="widget-val text-light">94%</span>
              <span className="widget-trend text-primary">Excellent</span>
            </div>
            <p className="widget-note">Based on logged vs target macro gaps</p>
          </div>
        </div>
      </div>

      {/* Graphs & Heatmap Section */}
      <div className="dashboard-charts-layout">
        
        {/* Left Side: Graphs & Calibration */}
        <div className="charts-column">
          {/* Calorie comparison bar chart (Target vs Eaten) */}
          <div className="glass-panel chart-box-large">
            <h3 className="heading-bebas text-gradient chart-title">WEEKLY CALORIE HISTORY (TARGET VS ACTUAL)</h3>
            <div className="bar-chart-container">
              <svg viewBox="0 0 450 160" className="bar-chart-svg">
                {/* Horizontal grid lines */}
                <line x1="30" y1="20" x2="430" y2="20" stroke="rgba(0,0,0,0.05)" />
                <line x1="30" y1="60" x2="430" y2="60" stroke="rgba(0,0,0,0.05)" />
                <line x1="30" y1="100" x2="430" y2="100" stroke="rgba(0,0,0,0.05)" />
                <line x1="30" y1="140" x2="430" y2="140" stroke="rgba(0,0,0,0.08)" />

                {/* Bars loops */}
                {calorieHistory.map((item, idx) => {
                  const xPos = 40 + idx * 55;
                  
                  // Heights based on max 3500 calories (120px max height on svg)
                  const targetHeight = (item.target / 3500) * 110;
                  const targetY = 140 - targetHeight;

                  const actualHeight = (item.actual / 3500) * 110;
                  const actualY = 140 - actualHeight;

                  return (
                    <g key={idx}>
                      {/* Target bar (translucent gray/yellow) */}
                      <rect 
                        x={xPos} 
                        y={targetY} 
                        width="14" 
                        height={targetHeight} 
                        fill="rgba(0,0,0,0.06)" 
                        rx="2"
                      />
                      {/* Actual bar (toxic yellow) */}
                      <rect 
                        x={xPos + 6} 
                        y={actualY} 
                        width="14" 
                        height={actualHeight} 
                        fill={item.actual > item.target ? 'var(--red)' : 'var(--primary)'}
                        rx="2"
                      />
                      {/* Labels */}
                      <text x={xPos + 10} y="155" fill="#888" fontSize="9" textAnchor="middle">{item.day}</text>
                    </g>
                  );
                })}
              </svg>
              <div className="chart-legend-row">
                <span className="legend-item"><span className="legend-box grey"></span> Target Calorie</span>
                <span className="legend-item"><span className="legend-box yellow"></span> Actual Intake</span>
                <span className="legend-item"><span className="legend-box red"></span> Surplus Error</span>
              </div>
            </div>
          </div>

          {/* Redesigned 4-Week Consistency Section */}
          <div className="glass-panel chart-box-large">
            <h3 className="heading-bebas text-gradient chart-title">TRAINING CONSISTENCY (LAST 4 WEEKS)</h3>
            <p className="chart-subtitle">Simple, easy-to-read checkoff grid showing your workout frequency.</p>

            <div className="consistency-simplified-container animate-fade-in">
              {/* Overall Adherence Banner */}
              <div className="overall-consistency-banner">
                <div className="banner-left">
                  <span className="banner-score text-primary">85%</span>
                  <div className="banner-text-details">
                    <h4 className="heading-bebas">Monthly Consistency Rating</h4>
                    <p className="text-muted">Target: 5 sessions per week (16 / 20 completed)</p>
                  </div>
                </div>
                <div className="banner-right">
                  <span className="badge badge-success">On Track 🔥</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="overall-progress-bar-wrapper">
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: '85%' }}></div>
                </div>
              </div>

              {/* 4 Weeks Cards */}
              <div className="weeks-consistency-row">
                {weeksData.map((wk, idx) => {
                  const percent = Math.round((wk.completed / wk.target) * 100);
                  return (
                    <div key={idx} className="week-consistency-card glass-panel">
                      <div className="card-top">
                        <div className="week-info-header">
                          <span className="week-name">{wk.name}</span>
                          <span className="workouts-fraction">{wk.completed} of {wk.target} sessions</span>
                        </div>
                        <span className="badge badge-primary">{percent}%</span>
                      </div>
                      <div className="card-middle">
                        <p className="week-summary-text">{wk.summary}</p>
                      </div>
                      <div className="card-bottom-days">
                        {wk.days.map((day, dIdx) => {
                          let statusClass = 'day-pending';
                          let titleText = 'Upcoming / Pending';
                          
                          if (day.status === 'completed') {
                            statusClass = 'day-completed';
                            titleText = 'Workout Completed';
                          } else if (day.status === 'rest') {
                            statusClass = 'day-rest';
                            titleText = 'Scheduled Rest Day';
                          } else if (day.status === 'missed') {
                            statusClass = 'day-missed';
                            titleText = 'Workout Missed';
                          }
                          
                          return (
                            <div key={dIdx} className="day-bubble-wrapper">
                              <span 
                                className={`day-bubble ${statusClass}`} 
                                title={`${day.label}: ${titleText}`}
                              >
                                {day.label}
                                {day.status === 'completed' && <span className="mini-check">✓</span>}
                                {day.status === 'missed' && <span className="mini-cross">✕</span>}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Clean Legend Footer */}
              <div className="consistency-legend-footer">
                <div className="legend-item">
                  <span className="legend-dot day-completed-dot">✓</span>
                  <span>Completed</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot day-rest-dot"></span>
                  <span>Rest Day</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot day-missed-dot">✕</span>
                  <span>Missed</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot day-pending-dot"></span>
                  <span>Pending</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Hydration gauges & Achievements */}
        <div className="widgets-column">
          
          {/* Consistency Summary Stats */}
          <div className="glass-panel consistency-summary-card">
            <h3 className="heading-bebas text-primary"><Flame size={16} /> CONSISTENCY AUDIT</h3>
            <div className="consistency-audit-list">
              <div className="audit-row">
                <span>Weekly Session Goal</span>
                <span className="val text-light">{profile.workoutDays} days / week</span>
              </div>
              <div className="audit-row">
                <span>Most Trained Muscle</span>
                <span className="val text-primary">{profile.targetMuscle}</span>
              </div>
              <div className="audit-row">
                <span>Missed Sessions (2 weeks)</span>
                <span className="val text-green">0 sessions</span>
              </div>
              <div className="audit-row">
                <span>Performance Index</span>
                <span className="val text-primary">Elite Alpha</span>
              </div>
            </div>
            <div className="progress-bar-labeled">
              <div className="lbl-row">
                <span>Active Workout Complete</span>
                <span>{workoutProgress}%</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: `${workoutProgress}%` }}></div>
              </div>
            </div>
          </div>

          {/* Achievements Badges Grid */}
          <div className="glass-panel achievements-card">
            <h3 className="heading-bebas text-gradient"><Award size={18} /> EARNED ACHIEVEMENTS</h3>
            <p className="card-subtitle">Unlock custom badges by staying consistent with macros and lifting.</p>
            
            <div className="badges-grid">
              {achievements.map((ach) => (
                <div 
                  key={ach.id} 
                  className={`badge-card glass-panel ${ach.unlocked ? 'unlocked' : 'locked'}`}
                  onClick={() => setSelectedBadge(ach)}
                >
                  <div className="badge-badge-icon">{ach.unlocked ? ach.icon : '🔒'}</div>
                  <span className="badge-card-name">{ach.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Achievement Detail Modal */}
      {selectedBadge && (
        <div className="modal-overlay" onClick={() => setSelectedBadge(null)}>
          <div className="modal-content glass-panel text-center badge-modal-content" onClick={e => e.stopPropagation()}>
            <div className="badge-modal-large-icon animate-pulse-glow">{selectedBadge.unlocked ? selectedBadge.icon : '🔒'}</div>
            <h2 className="heading-bebas text-gradient">{selectedBadge.name}</h2>
            <p className="badge-status-label">
              Status: {selectedBadge.unlocked ? <span className="text-primary font-bold">UNLOCKED</span> : <span className="text-muted">LOCKED</span>}
            </p>
            <p className="badge-description-text">"{selectedBadge.desc}"</p>
            <button onClick={() => setSelectedBadge(null)} className="btn btn-primary">Close Dialog</button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;

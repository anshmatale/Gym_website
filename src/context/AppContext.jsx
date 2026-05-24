import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Navigation
  const [activeTab, setActiveTab] = useState('home');

  // User Profile
  const [user, setUser] = useState({
    name: 'Alex Mercer',
    email: 'alex.mercer@apex.com',
    isLoggedIn: true,
  });

  const [profile, setProfile] = useState({
    age: 25,
    gender: 'Male',
    weight: 82.5,
    height: 182,
    goal: 'Muscle Gain',
    experience: 'Intermediate',
    workoutDays: 5,
    targetMuscle: 'Chest',
  });

  // Workout Plan State
  const [workoutPlan, setWorkoutPlan] = useState([
    { name: 'Incline Barbell Bench Press', target: 'Chest', difficulty: 'Intermediate', sets: 4, reps: '8-10', weight: '60kg - 80kg', rest: '90s', calories: 120, completed: false, tips: 'Keep shoulder blades retracted and press up in a slight arc.', mistake: 'Flaring elbows outward, placing excessive strain on rotator cuffs.', demo: 'Chest Press' },
    { name: 'Dumbbell Flyes (Flat Bench)', target: 'Chest', difficulty: 'Intermediate', sets: 3, reps: '12', weight: '16kg - 22kg', rest: '75s', calories: 80, completed: false, tips: 'Focus on a wide stretch at the bottom and squeeze chests at the peak.', mistake: 'Bending elbows too much, turning the fly into a press.', demo: 'Flyes' },
    { name: 'Incline Dumbbell Press', target: 'Chest', difficulty: 'Intermediate', sets: 4, reps: '10', weight: '24kg - 32kg', rest: '90s', calories: 110, completed: false, tips: 'Set bench to 30 degrees to prioritize upper clavicular head of chest.', mistake: 'Setting incline too steep, pushing the load onto anterior deltoids.', demo: 'Incline Press' },
    { name: 'Cable Crossovers (High-to-Low)', target: 'Chest', difficulty: 'Intermediate', sets: 3, reps: '15', weight: '15kg - 25kg', rest: '60s', calories: 70, completed: false, tips: 'Lean slightly forward, bring hands together in a sweeping motion.', mistake: 'Using momentum and swinging upper body to move the cables.', demo: 'Crossovers' },
    { name: 'Dips (Chest Version)', target: 'Chest', difficulty: 'Intermediate', sets: 3, reps: '10-12', weight: 'Bodyweight', rest: '75s', calories: 90, completed: false, tips: 'Lean torso forward and flare elbows slightly to load lower pectorals.', mistake: 'Staying too upright, shifting focus onto triceps.', demo: 'Dips' },
  ]);

  const [workoutStreak, setWorkoutStreak] = useState(6);
  const [waterIntake, setWaterIntake] = useState(1.8); // Liters
  const [completedList, setCompletedList] = useState({});

  // Calorie & Nutrition State
  const [foodLog, setFoodLog] = useState([
    { id: 1, name: 'Premium Grilled Steak & Rice', calories: 650, protein: 48, carbs: 65, fats: 18, time: '1:30 PM' },
    { id: 2, name: 'Apex Whey Shake + Banana', calories: 340, protein: 32, carbs: 40, fats: 3, time: '8:00 AM' },
    { id: 3, name: 'Egg White Omelet & Avocado Toast', calories: 420, protein: 28, carbs: 35, fats: 16, time: '9:30 AM' },
  ]);

  const [foodSearchQuery, setFoodSearchQuery] = useState('');
  const [caloriesConsumed, setCaloriesConsumed] = useState(1410);
  const [macrosConsumed, setMacrosConsumed] = useState({ protein: 108, carbs: 140, fats: 37 });

  // Dashboard Historical Logs
  const [weightLogs, setWeightLogs] = useState([
    { day: 'Mon', weight: 83.2 },
    { day: 'Tue', weight: 83.0 },
    { day: 'Wed', weight: 82.8 },
    { day: 'Thu', weight: 82.7 },
    { day: 'Fri', weight: 82.5 },
    { day: 'Sat', weight: 82.4 },
    { day: 'Sun', weight: 82.5 },
  ]);

  const [calorieHistory, setCalorieHistory] = useState([
    { day: 'Mon', target: 2900, actual: 2850 },
    { day: 'Tue', target: 2900, actual: 3050 },
    { day: 'Wed', target: 2900, actual: 2780 },
    { day: 'Thu', target: 2900, actual: 2910 },
    { day: 'Fri', target: 2900, actual: 1410 }, // Reflects current calories consumed
    { day: 'Sat', target: 2900, actual: 0 },
    { day: 'Sun', target: 2900, actual: 0 },
  ]);

  const [achievements, setAchievements] = useState([
    { id: 'streak-7', name: '7-Day Streak', desc: 'Kept consistency for 7 days running', unlocked: false, icon: '🔥' },
    { id: 'beast', name: 'Beast Mode', desc: 'Completed a workout with 5+ heavy exercises', unlocked: true, icon: '⚡' },
    { id: 'king', name: 'Consistency King', desc: 'Logged diet and workouts for 4 weeks', unlocked: true, icon: '👑' },
    { id: 'beg', name: 'Transformation Starter', desc: 'Updated starting weight log profile', unlocked: true, icon: '💪' }
  ]);

  // Diet & Nutrition Recipes
  const [savedRecipes, setSavedRecipes] = useState([]);

  // Community Feed
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Marcus Iron',
      avatar: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=200',
      time: '2 hours ago',
      content: 'Just smashed personal best in Deadlift today! 220kg for 3 reps. Focus on bracing the core and pushing the floor away. Discipline beats motivation every single day. Let’s get it! #gymmotivation #deadlift #apexathletics',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600',
      likes: 42,
      isLiked: false,
      comments: [
        { author: 'Sarah Flex', content: 'Incredible pull brother! Form looks pristine.' },
        { author: 'Viktor Strong', content: 'Absolute beast mode. Inspiring stuff!' }
      ]
    },
    {
      id: 2,
      author: 'Sarah Flex',
      avatar: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=200',
      time: '5 hours ago',
      content: 'Prepped meal boxes for the next 4 days. High protein, clean carbs. Shredding phase is in full effect! Grilled chicken breasts, sweet potatoes, and organic steamed broccoli. Meal prep is key to avoiding cheat cravings.',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600',
      likes: 28,
      isLiked: true,
      comments: [
        { author: 'Alex Mercer', content: 'Looks delicious. Mind sharing your marinade recipe?' }
      ]
    }
  ]);

  // Gym Locations & Bookings
  const [gyms, setGyms] = useState([
    {
      id: 1,
      name: 'Apex Elite - Manhattan',
      city: 'New York',
      address: '450 Lexington Ave, New York, NY 10017',
      trainer: 'Viktor Vance (IFBB Pro)',
      phone: '+1 (212) 555-0199',
      email: 'manhattan@apexelite.com',
      rating: 4.9,
      hours: '5:00 AM - 11:00 PM',
      equipment: ['Eleiko Plates', 'Hammer Strength Machines', 'Custom Monolifts', 'Recovery Saunas'],
      price: '$99/mo',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600',
      isBooked: false
    },
    {
      id: 2,
      name: 'Apex Iron - Venice Beach',
      city: 'Los Angeles',
      address: '812 Ocean Front Walk, Venice, CA 92911',
      trainer: 'Marcus "Iron" Carter',
      phone: '+1 (310) 555-0144',
      email: 'venice@apexelite.com',
      rating: 4.8,
      hours: '24/7 Access',
      equipment: ['Outdoor Power Racks', 'Premium Dumbbells up to 150lbs', 'Pose Rooms', 'Cardio Deck'],
      price: '$89/mo',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600',
      isBooked: false
    },
    {
      id: 3,
      name: 'Apex Powerhouse - River North',
      city: 'Chicago',
      address: '320 W Ontario St, Chicago, IL 60654',
      trainer: 'Nadia Petrova (Powerlifter)',
      phone: '+1 (312) 555-0211',
      email: 'chicago@apexelite.com',
      rating: 4.9,
      hours: '5:00 AM - Midnight',
      equipment: ['8 Deadlift Platforms', 'Competition Bench Presses', 'Cryotherapy Chambers', 'Juice Bar'],
      price: '$95/mo',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=600',
      isBooked: false
    }
  ]);

  // Recalculate consumed calories/macros whenever food log changes
  useEffect(() => {
    let totalCals = 0;
    let totalP = 0;
    let totalC = 0;
    let totalF = 0;

    foodLog.forEach(food => {
      totalCals += food.calories;
      totalP += food.protein;
      totalC += food.carbs;
      totalF += food.fats;
    });

    setCaloriesConsumed(totalCals);
    setMacrosConsumed({ protein: totalP, carbs: totalC, fats: totalF });

    // Sync current Friday value in calorie history
    setCalorieHistory(prev => prev.map(dayObj => {
      if (dayObj.day === 'Fri') {
        return { ...dayObj, actual: totalCals };
      }
      return dayObj;
    }));
  }, [foodLog]);

  // Update profile metrics & generate workout suggestions
  const updateProfile = (newProfile) => {
    setProfile(newProfile);
    
    // Workout recommendations based on goal and muscle group
    const workoutDb = {
      'Chest': [
        { name: 'Incline Barbell Press', sets: 4, reps: '8-10', weight: '60kg-90kg', rest: '90s', calories: 120 },
        { name: 'Incline Dumbbell Press', sets: 4, reps: '10', weight: '25kg-35kg', rest: '90s', calories: 110 },
        { name: 'Flat Bench Press', sets: 4, reps: '6-8', weight: '70kg-100kg', rest: '120s', calories: 130 },
        { name: 'Cable Crossovers', sets: 3, reps: '15', weight: '20kg-30kg', rest: '60s', calories: 75 },
        { name: 'Pushups (Weighted)', sets: 3, reps: 'AMRAP', weight: 'Bodyweight', rest: '60s', calories: 80 }
      ],
      'Back': [
        { name: 'Barbell Deadlifts', sets: 4, reps: '5', weight: '100kg-140kg', rest: '120s', calories: 160 },
        { name: 'Weighted Pull-ups', sets: 3, reps: '8-10', weight: '+10kg-20kg', rest: '90s', calories: 110 },
        { name: 'Bent Over Barbell Rows', sets: 4, reps: '10', weight: '60kg-80kg', rest: '90s', calories: 120 },
        { name: 'Lat Pulldowns (Wide)', sets: 3, reps: '12', weight: '50kg-70kg', rest: '75s', calories: 85 },
        { name: 'Seated Cable Rows', sets: 3, reps: '12', weight: '55kg-75kg', rest: '75s', calories: 80 }
      ],
      'Legs': [
        { name: 'Barbell Back Squats', sets: 4, reps: '6-8', weight: '80kg-120kg', rest: '120s', calories: 150 },
        { name: 'Leg Press (Heavy)', sets: 4, reps: '10-12', weight: '160kg-240kg', rest: '90s', calories: 130 },
        { name: 'Romanian Deadlifts', sets: 3, reps: '10', weight: '60kg-85kg', rest: '90s', calories: 110 },
        { name: 'Leg Extensions', sets: 3, reps: '15', weight: '40kg-60kg', rest: '60s', calories: 70 },
        { name: 'Seated Calf Raises', sets: 4, reps: '15', weight: '30kg-50kg', rest: '60s', calories: 60 }
      ],
      'Shoulders': [
        { name: 'Overhead Barbell Press', sets: 4, reps: '6-8', weight: '40kg-60kg', rest: '120s', calories: 110 },
        { name: 'Dumbbell Lateral Raises', sets: 4, reps: '15', weight: '10kg-14kg', rest: '60s', calories: 70 },
        { name: 'Dumbbell Shoulder Press', sets: 3, reps: '10', weight: '22kg-28kg', rest: '90s', calories: 95 },
        { name: 'Rear Delt Flyes (Pec Deck)', sets: 3, reps: '15', weight: '30kg-45kg', rest: '60s', calories: 65 },
        { name: 'Barbell Shrugs', sets: 3, reps: '12', weight: '70kg-100kg', rest: '75s', calories: 75 }
      ],
      'Biceps': [
        { name: 'Standing Barbell Curls', sets: 4, reps: '10', weight: '30kg-40kg', rest: '75s', calories: 75 },
        { name: 'Incline Dumbbell Curls', sets: 3, reps: '12', weight: '12kg-16kg', rest: '60s', calories: 65 },
        { name: 'Hammer Curls (Cables)', sets: 3, reps: '12-15', weight: '20kg-30kg', rest: '60s', calories: 60 },
        { name: 'Concentration Curls', sets: 3, reps: '15', weight: '10kg-14kg', rest: '60s', calories: 55 }
      ],
      'Triceps': [
        { name: 'Close Grip Bench Press', sets: 4, reps: '8-10', weight: '50kg-70kg', rest: '90s', calories: 95 },
        { name: 'Overhead Dumbbell Extension', sets: 3, reps: '12', weight: '20kg-28kg', rest: '75s', calories: 75 },
        { name: 'Cable Triceps Pushdowns', sets: 4, reps: '12-15', weight: '25kg-35kg', rest: '60s', calories: 70 },
        { name: 'Diamond Pushups', sets: 3, reps: 'AMRAP', weight: 'Bodyweight', rest: '60s', calories: 65 }
      ],
      'Core': [
        { name: 'Hanging Leg Raises', sets: 3, reps: '15', weight: 'Bodyweight', rest: '60s', calories: 55 },
        { name: 'Ab Wheel Rollouts', sets: 3, reps: '12', weight: 'Bodyweight', rest: '60s', calories: 60 },
        { name: 'Cable Woodchoppers', sets: 3, reps: '12', weight: '15kg-25kg', rest: '60s', calories: 50 },
        { name: 'Plank with Shoulder Taps', sets: 3, reps: '60s', weight: 'Bodyweight', rest: '45s', calories: 45 }
      ]
    };

    const target = newProfile.targetMuscle || 'Chest';
    const rawExercises = workoutDb[target] || workoutDb['Chest'];

    // Add extra details dynamically based on user profile goals
    const generated = rawExercises.map(ex => {
      let rest = ex.rest;
      let sets = ex.sets;
      let reps = ex.reps;

      // Customize reps / sets based on goal
      if (newProfile.goal === 'Fat Loss') {
        reps = '12-15';
        rest = '45s-60s';
      } else if (newProfile.goal === 'Strength') {
        reps = '3-5';
        rest = '150s-180s';
        sets = 5;
      }

      // Modify recommended weights based on experience
      let weightRange = ex.weight;
      if (newProfile.experience === 'Beginner') {
        weightRange = 'Light / Bodyweight';
      } else if (newProfile.experience === 'Advanced') {
        weightRange = 'Heavy / 85% 1RM';
      }

      return {
        ...ex,
        sets,
        reps,
        rest,
        weight: weightRange,
        difficulty: newProfile.experience,
        target: target,
        completed: false,
        tips: `Perform with controlled negative reps (3s lowering phase).`,
        mistake: `Do not use body momentum to lift. Keep form locked.`,
        demo: `${target} Routine`
      };
    });

    setWorkoutPlan(generated);
    setCompletedList({});
  };

  // Workout Completion State
  const toggleExerciseComplete = (index) => {
    const newList = { ...completedList, [index]: !completedList[index] };
    setCompletedList(newList);

    // If all exercises are marked complete, increment streak and trigger achievement
    const totalCount = workoutPlan.length;
    const completedCount = Object.values(newList).filter(Boolean).length;
    
    if (completedCount === totalCount && totalCount > 0) {
      setWorkoutStreak(prev => prev + 1);
      // Unlock 7-Day Streak if streak reaches 7
      if (workoutStreak + 1 >= 7) {
        setAchievements(prev => prev.map(ach => 
          ach.id === 'streak-7' ? { ...ach, unlocked: true } : ach
        ));
      }
    }
  };

  // Calorie Calculator additions
  const addFoodItem = (food) => {
    const newFood = {
      id: Date.now(),
      name: food.name,
      calories: parseInt(food.calories) || 0,
      protein: parseInt(food.protein) || 0,
      carbs: parseInt(food.carbs) || 0,
      fats: parseInt(food.fats) || 0,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setFoodLog(prev => [newFood, ...prev]);
  };

  const removeFoodItem = (id) => {
    setFoodLog(prev => prev.filter(food => food.id !== id));
  };

  // Community State Functions
  const toggleLikePost = (postId) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked
        };
      }
      return post;
    }));
  };

  const addCommentToPost = (postId, commentText, authorName = 'Alex Mercer') => {
    if (!commentText.trim()) return;
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, { author: authorName, content: commentText }]
        };
      }
      return post;
    }));
  };

  const createNewPost = (content, tagSelected, mockImage) => {
    const postImage = mockImage || 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600';
    const newPost = {
      id: Date.now(),
      author: user.name,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      time: 'Just now',
      content: `${content} #${tagSelected.toLowerCase()} #apexathletics`,
      image: postImage,
      likes: 0,
      isLiked: false,
      comments: []
    };
    setPosts(prev => [newPost, ...prev]);
  };

  // Gym Booking Functions
  const bookTrialSession = (gymId) => {
    setGyms(prev => prev.map(gym => {
      if (gym.id === gymId) {
        return { ...gym, isBooked: !gym.isBooked };
      }
      return gym;
    }));
  };

  return (
    <AppContext.Provider value={{
      activeTab,
      setActiveTab,
      user,
      setUser,
      profile,
      setProfile,
      updateProfile,
      workoutPlan,
      setWorkoutPlan,
      workoutStreak,
      setWorkoutStreak,
      waterIntake,
      setWaterIntake,
      completedList,
      toggleExerciseComplete,
      foodLog,
      addFoodItem,
      removeFoodItem,
      foodSearchQuery,
      setFoodSearchQuery,
      caloriesConsumed,
      macrosConsumed,
      weightLogs,
      setWeightLogs,
      calorieHistory,
      setCalorieHistory,
      achievements,
      setAchievements,
      posts,
      toggleLikePost,
      addCommentToPost,
      createNewPost,
      gyms,
      bookTrialSession
    }}>
      {children}
    </AppContext.Provider>
  );
};

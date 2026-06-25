import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  MapPin, 
  Trophy, 
  Calendar, 
  Activity, 
  CheckCircle2, 
  ChevronRight, 
  Star, 
  Filter,
  Search,
  Dumbbell,
  Apple,
  CreditCard,
  Check
} from 'lucide-react';

type Tab = 'plans' | 'coaches' | 'clubs' | 'academies' | 'trials' | 'training';

export function Subscription() {
  const [activeTab, setActiveTab] = useState<Tab>('plans');

  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: 'plans', label: 'Plans', icon: CreditCard },
    { id: 'coaches', label: 'Coaches', icon: Users },
    { id: 'clubs', label: 'Clubs', icon: Trophy },
    { id: 'academies', label: 'Academies', icon: MapPin },
    { id: 'trials', label: 'Trials', icon: Calendar },
    { id: 'training', label: 'Health', icon: Activity },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#39FF14]/20 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Pro-Path Hub</h1>
          <p className="text-gray-400 text-sm">Your gateway to professional opportunities, elite coaching, and optimized growth.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-[#39FF14]/10 rounded-lg border border-[#39FF14]/30">
          <Star size={18} fill="currentColor" className="text-[#39FF14]" />
          <span className="text-[#39FF14] font-medium text-sm">Pro Account Active</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-full font-medium whitespace-nowrap transition-all duration-300
              ${activeTab === tab.id 
                ? 'bg-[#39FF14] text-black shadow-[0_0_20px_rgba(57,255,20,0.3)]' 
                : 'bg-[#121212] text-gray-400 hover:text-white hover:bg-[#1A1A1A] border border-transparent hover:border-[#39FF14]/30'
              }
            `}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="min-h-[500px]">
        <AnimatePresence mode="wait">
          {activeTab === 'plans' && <PlansSection key="plans" />}
          {activeTab === 'coaches' && <CoachesSection key="coaches" />}
          {activeTab === 'clubs' && <ClubsSection key="clubs" />}
          {activeTab === 'academies' && <AcademiesSection key="academies" />}
          {activeTab === 'trials' && <TrialsSection key="trials" />}
          {activeTab === 'training' && <TrainingSection key="training" />}
        </AnimatePresence>
      </div>
    </div>
  );
}

// 0. Plans Section
function PlansSection() {
  const [activePlan, setActivePlan] = useState<string | null>(null);
  const [processing, setProcessing] = useState<string | null>(null);

  const handleSubscribe = (planId: string) => {
    setProcessing(planId);
    // Simulate payment flow
    setTimeout(() => {
      setProcessing(null);
      setActivePlan(planId);
    }, 2000);
  };

  const plans = [
    {
      id: 'quarterly',
      name: "Quarterly Pro-Path",
      price: "₹799",
      duration: "/ 3 Months",
      features: ["Basic Bio-Profile", "Limited AI Analysis", "Community Access"],
      highlight: false
    },
    {
      id: 'half-yearly',
      name: "Half-Yearly Pro-Path",
      price: "₹1499",
      duration: "/ 6 Months",
      features: ["Full Bio-Profile", "Standard AI Analysis", "Verified Scout Card"],
      highlight: false
    },
    {
      id: 'yearly',
      name: "Yearly Pro-Path Premium",
      price: "₹2499",
      duration: "/ year",
      features: [
        "Premium access to all features",
        "Top priority visibility to scouts",
        "Unlimited coach interactions",
        "Personalized career guidance"
      ],
      highlight: true,
      buttonText: "Go Premium Monthly"
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-3xl font-bold text-white mb-3">Choose Your Pro-Path Plan</h2>
        <p className="text-gray-400">Flexible plans designed for aspiring athletes to grow their sports career</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {plans.map((plan) => (
          <div 
            key={plan.id}
            className={`
              relative p-8 rounded-3xl border flex flex-col h-full transition-all duration-300
              ${plan.highlight 
                ? 'bg-gradient-to-b from-[#1A1A1A] to-[#050505] border-[#39FF14] shadow-[0_0_30px_-10px_rgba(57,255,20,0.3)] scale-105 z-10' 
                : 'bg-[#121212] border-gray-800 hover:border-gray-600'
              }
            `}
          >
            {plan.highlight && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#39FF14] text-black text-xs font-bold px-4 py-1.5 rounded-full shadow-[0_0_10px_#39FF14] whitespace-nowrap">
                Most Popular
              </div>
            )}

            <div className="mb-6">
              <h3 className={`text-xl font-bold ${plan.highlight ? 'text-[#39FF14]' : 'text-white'}`}>{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-white">{plan.price}</span>
                <span className="text-sm text-gray-500">{plan.duration}</span>
              </div>
            </div>

            <ul className="space-y-4 mb-8 flex-1">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                  <Check size={18} className={plan.highlight ? 'text-[#39FF14]' : 'text-gray-500'} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={() => handleSubscribe(plan.id)}
              disabled={activePlan === plan.id || processing === plan.id}
              className={`
                w-full py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2
                ${activePlan === plan.id
                  ? 'bg-[#39FF14]/20 text-[#39FF14] cursor-default border border-[#39FF14]/50'
                  : plan.highlight 
                    ? 'bg-[#39FF14] text-black hover:bg-[#32cc12] shadow-[0_0_15px_rgba(57,255,20,0.4)] hover:shadow-[0_0_25px_rgba(57,255,20,0.6)]' 
                    : 'bg-white/5 text-white hover:bg-white/10'
                }
              `}
            >
              {activePlan === plan.id ? (
                <>
                  <CheckCircle2 size={18} /> Current Plan
                </>
              ) : processing === plan.id ? (
                <>
                  <div className="w-4 h-4 border-2 border-black/50 border-t-black rounded-full animate-spin" /> Processing...
                </>
              ) : (
                plan.buttonText || "Get Started"
              )}
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// 1. Coaches Section
function CoachesSection() {
  const coaches = [
    {
      name: "David Miller",
      title: "Professional Tennis Coach",
      specialization: "Tennis",
      experience: "15+ Years",
      image: "https://images.unsplash.com/photo-1660463528633-aaa173d83fe4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBjb2FjaCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2OTg3OTYzOXww&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.9
    },
    {
      name: "Sarah Jenkins",
      title: "Golf Swing Specialist",
      specialization: "Golf",
      experience: "10 Years",
      image: "https://images.unsplash.com/photo-1675106645354-ef1714a06f13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xmJTIwY29hY2glMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njk4Nzk2Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.8
    },
    {
      name: "Rahul Sharma",
      title: "Certified Cricket Batting Coach",
      specialization: "Cricket",
      experience: "20 Years",
      image: "https://images.unsplash.com/photo-1659081427664-be2a556ea019?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwY29hY2glMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njk4Nzk2Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 5.0
    },
    {
      name: "Marcus Johnson",
      title: "Football Performance Coach",
      specialization: "Football",
      experience: "8 Years",
      image: "https://images.unsplash.com/photo-1762757076979-cc016f6df284?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMGNvYWNoJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY5ODQ3NTM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.7
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      {coaches.map((coach, i) => (
        <div key={i} className="group bg-[#121212] rounded-2xl overflow-hidden border border-[#39FF14]/10 hover:border-[#39FF14]/50 transition-all hover:shadow-[0_0_20px_rgba(57,255,20,0.15)] flex flex-col">
          <div className="h-48 overflow-hidden relative">
            <img src={coach.image} alt={coach.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
              <Star size={12} fill="#FFD700" className="text-[#FFD700]" />
              <span className="text-white text-xs font-bold">{coach.rating}</span>
            </div>
          </div>
          <div className="p-5 flex-1 flex flex-col">
            <div className="mb-4">
              <span className="text-xs text-[#39FF14] font-medium uppercase tracking-wider">{coach.specialization}</span>
              <h3 className="text-xl font-bold text-white mt-1">{coach.name}</h3>
              <p className="text-sm text-gray-400">{coach.title}</p>
            </div>
            
            <div className="flex items-center gap-2 mb-6">
              <span className="px-2 py-1 bg-[#2A2A2A] rounded text-xs text-gray-300 border border-gray-700">{coach.experience} Exp</span>
            </div>

            <button className="mt-auto w-full py-2 bg-[#39FF14]/10 hover:bg-[#39FF14] text-[#39FF14] hover:text-black font-bold rounded-lg transition-all border border-[#39FF14]/30 hover:border-[#39FF14]">
              View Profile
            </button>
          </div>
        </div>
      ))}
    </motion.div>
  );
}

// 2. Clubs Section
function ClubsSection() {
  const clubs = [
    { name: "Thunderbolts FC", sport: "Football", type: "Local Club", location: "Downtown District" },
    { name: "Royal Cricket Club", sport: "Cricket", type: "City Club", location: "North Side" },
    { name: "Hoops Academy", sport: "Basketball", type: "District Club", location: "West End" },
    { name: "Shuttle Masters", sport: "Badminton", type: "Regional Club", location: "Sports Complex" },
    { name: "Ace Tennis Club", sport: "Tennis", type: "Elite Club", location: "Green Valley" },
    { name: "Iron Fist Boxing", sport: "Boxing", type: "Gym", location: "Metro Center" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search clubs by name or sport..." 
            className="w-full bg-[#121212] border border-gray-800 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#39FF14]"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#121212] border border-gray-800 rounded-full text-sm text-white hover:border-[#39FF14] transition-colors">
          <Filter size={16} /> Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {clubs.map((club, i) => (
          <div key={i} className="flex items-center gap-4 p-4 bg-[#121212] rounded-xl border border-gray-800 hover:border-[#39FF14]/50 hover:bg-[#1A1A1A] transition-all cursor-pointer group">
            <div className="w-16 h-16 rounded-full bg-[#2A2A2A] flex items-center justify-center text-2xl font-black text-[#39FF14] border border-gray-700 group-hover:border-[#39FF14]">
              {club.name.charAt(0)}
            </div>
            <div>
              <h4 className="text-white font-bold group-hover:text-[#39FF14] transition-colors">{club.name}</h4>
              <p className="text-xs text-gray-400">{club.sport} • {club.type}</p>
              <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                <MapPin size={10} /> {club.location}
              </div>
            </div>
            <ChevronRight className="ml-auto text-gray-600 group-hover:text-[#39FF14]" />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// 3. Academies Section
function AcademiesSection() {
  const academies = [
    { name: "Youth Development Academy", sports: ["Football", "Athletics"], age: "U12 - U18", level: "Beginner - Advanced", image: "https://images.unsplash.com/photo-1767902012345-bd31f0ba76d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGF0aGxldGVzJTIwdHJhaW5pbmclMjBmaWVsZHxlbnwxfHx8fDE3Njk4Nzk2Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080" },
    { name: "Elite Sports Academy", sports: ["Cricket", "Tennis"], age: "U16 - Pro", level: "Elite", image: "https://images.unsplash.com/photo-1761823514853-ccb8989a19b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBjbHViJTIwYnVpbGRpbmclMjBtb2Rlcm58ZW58MXx8fHwxNzY5ODc5NjM5fDA&ixlib=rb-4.1.0&q=80&w=1080" },
    { name: "High Performance Center", sports: ["Olympic Sports"], age: "Open", level: "National", image: "https://images.unsplash.com/photo-1575343406274-b62ac3a76863?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBzdGFkaXVtJTIwY2x1YnxlbnwxfHx8fDE3Njk4Nzk2Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-6"
    >
      {academies.map((academy, i) => (
        <div key={i} className="bg-[#121212] rounded-2xl overflow-hidden border border-gray-800 hover:border-[#39FF14] transition-all flex flex-col md:flex-row h-auto md:h-48 group">
          <div className="w-full md:w-48 h-48 md:h-full relative shrink-0">
             <img src={academy.image} alt={academy.name} className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all"></div>
          </div>
          <div className="p-6 flex flex-col justify-center flex-1">
            <h3 className="text-xl font-bold text-white mb-2">{academy.name}</h3>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="w-2 h-2 rounded-full bg-[#39FF14]"></span>
                <span className="text-white">Sports:</span> {academy.sports.join(", ")}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="w-2 h-2 rounded-full bg-[#39FF14]"></span>
                <span className="text-white">Age:</span> {academy.age}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="w-2 h-2 rounded-full bg-[#39FF14]"></span>
                <span className="text-white">Level:</span> {academy.level}
              </div>
            </div>
            <button className="text-sm font-bold text-[#39FF14] hover:underline flex items-center gap-1">
              View Academy Details <ChevronRight size={14} />
            </button>
          </div>
        </div>
      ))}
    </motion.div>
  );
}

// 4. Trials & Scholarships Section
function TrialsSection() {
  const trials = [
    { name: "Premier League U19 Trials", sport: "Football", level: "National", status: "Open", date: "Aug 15" },
    { name: "State Level Cricket Tryouts", sport: "Cricket", level: "State", status: "Closing Soon", date: "July 30" },
    { name: "National Scholarship Program", sport: "Football", level: "International", status: "Open", date: "Sept 01" },
    { name: "Junior Athletics Selection", sport: "Athletics", level: "District", status: "Waitlist", date: "July 25" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-4"
    >
      {trials.map((trial, i) => (
        <div key={i} className="flex flex-col md:flex-row items-center justify-between p-6 bg-[#121212] rounded-2xl border border-gray-800 hover:border-[#39FF14] transition-all gap-4">
          <div className="flex items-start gap-4 flex-1">
            <div className="w-12 h-12 rounded-lg bg-[#39FF14]/10 flex items-center justify-center text-[#39FF14] border border-[#39FF14]/30 shrink-0">
              <Calendar size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{trial.name}</h3>
              <div className="flex items-center gap-3 mt-1 text-sm">
                <span className="text-[#39FF14] font-semibold">{trial.sport}</span>
                <span className="text-gray-500">•</span>
                <span className="text-gray-400">{trial.level}</span>
                <span className="text-gray-500">•</span>
                <span className="text-gray-400">Deadline: {trial.date}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
             <span className={`
               px-3 py-1 rounded-full text-xs font-bold border
               ${trial.status === 'Open' ? 'bg-green-500/10 text-green-500 border-green-500/30' : 
                 trial.status === 'Closing Soon' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30' :
                 'bg-red-500/10 text-red-500 border-red-500/30'}
             `}>
               {trial.status}
             </span>
             <button className="flex-1 md:flex-none px-6 py-2 bg-[#39FF14] text-black font-bold rounded-lg hover:bg-[#32cc12] transition-colors shadow-[0_0_15px_rgba(57,255,20,0.3)]">
               Apply Now
             </button>
          </div>
        </div>
      ))}
    </motion.div>
  );
}

// 5. Training & Health Section
function TrainingSection() {
  const [selectedSport, setSelectedSport] = useState<string>("Cricket");

  const plans = {
    Cricket: {
      workout: ["Core Stability (Planks, Rotations)", "Leg Strength (Squats, Lunges)", "Shoulder Mobility", "Sprint Intervals"],
      diet: ["High Protein Breakfast", "Complex Carbs pre-match", "Hydration (Electrolytes)", "Post-training Recovery Shake"]
    },
    Football: {
      workout: ["Agility Ladder Drills", "Plyometrics (Box Jumps)", "Endurance Runs", "Ball Control Circuit"],
      diet: ["Carb Loading (Pasta/Rice)", "Lean Meats", "Constant Hydration", "Banana/Fruits at halftime"]
    },
    Tennis: {
      workout: ["Lateral Movement Drills", "Rotational Power (Med Ball)", "Wrist/Forearm Strength", "Interval Sprints"],
      diet: ["Electrolyte Balance", "Light Pre-match Meal", "Energy Gels", "Protein + Carbs post-match"]
    }
  };

  const currentPlan = plans[selectedSport as keyof typeof plans] || plans["Cricket"];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      {/* Sport Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {Object.keys(plans).map((sport) => (
          <button
            key={sport}
            onClick={() => setSelectedSport(sport)}
            className={`
              px-6 py-2 rounded-full text-sm font-bold border transition-all
              ${selectedSport === sport 
                ? 'bg-white text-black border-white' 
                : 'bg-transparent text-gray-400 border-gray-800 hover:border-white hover:text-white'
              }
            `}
          >
            {sport}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Workout Plan */}
        <div className="bg-[#121212] rounded-2xl p-6 border border-[#39FF14]/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Dumbbell size={100} className="text-[#39FF14]" />
          </div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2 relative z-10">
            <Dumbbell className="text-[#39FF14]" /> {selectedSport} Workout Plan
          </h3>
          <ul className="space-y-4 relative z-10">
            {currentPlan.workout.map((item, i) => (
              <li key={i} className="flex items-center gap-3 bg-[#050505] p-3 rounded-lg border border-gray-800">
                <div className="w-6 h-6 rounded-full bg-[#39FF14]/20 flex items-center justify-center text-[#39FF14] text-xs font-bold border border-[#39FF14]/30">
                  {i + 1}
                </div>
                <span className="text-gray-300 text-sm font-medium">{item}</span>
              </li>
            ))}
          </ul>
          <button className="mt-6 w-full py-3 bg-[#39FF14]/10 text-[#39FF14] font-bold rounded-lg border border-[#39FF14]/30 hover:bg-[#39FF14] hover:text-black transition-all relative z-10">
            View Full Routine
          </button>
        </div>

        {/* Diet Plan */}
        <div className="bg-[#121212] rounded-2xl p-6 border border-orange-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Apple size={100} className="text-orange-500" />
          </div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2 relative z-10">
            <Apple className="text-orange-500" /> {selectedSport} Diet Plan
          </h3>
          <ul className="space-y-4 relative z-10">
             {currentPlan.diet.map((item, i) => (
              <li key={i} className="flex items-center gap-3 bg-[#050505] p-3 rounded-lg border border-gray-800">
                <CheckCircle2 size={18} className="text-orange-500" />
                <span className="text-gray-300 text-sm font-medium">{item}</span>
              </li>
            ))}
          </ul>
          <button className="mt-6 w-full py-3 bg-orange-500/10 text-orange-500 font-bold rounded-lg border border-orange-500/30 hover:bg-orange-500 hover:text-black transition-all relative z-10">
            Download Meal Prep
          </button>
        </div>
      </div>
    </motion.div>
  );
}

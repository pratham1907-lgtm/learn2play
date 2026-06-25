import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Heart, Scale, User } from 'lucide-react';
import { clsx } from 'clsx';

// Simple SVG Body Component
const BodyMap = ({ onZoneClick, zones }: { onZoneClick: (zone: string) => void, zones: Record<string, 'current' | 'past' | null> }) => {
  const getFill = (zone: string) => {
    const status = zones[zone];
    if (status === 'current') return '#FF3131'; // Danger Red
    if (status === 'past') return '#FFFF00'; // Yellow
    return '#333'; // Default dark
  };

  const commonProps = (zone: string) => ({
    onClick: () => onZoneClick(zone),
    fill: getFill(zone),
    className: "cursor-pointer hover:opacity-80 transition-colors duration-200 stroke-[#39FF14] stroke-1",
  });

  return (
    <svg viewBox="0 0 200 400" className="h-[400px] w-auto mx-auto drop-shadow-[0_0_15px_rgba(57,255,20,0.2)]">
      {/* Head */}
      <circle cx="100" cy="40" r="25" {...commonProps('head')} />
      {/* Torso */}
      <rect x="75" y="70" width="50" height="100" rx="10" {...commonProps('torso')} />
      {/* Arms */}
      <rect x="40" y="75" width="30" height="120" rx="5" transform="rotate(10 40 75)" {...commonProps('leftArm')} />
      <rect x="130" y="75" width="30" height="120" rx="5" transform="rotate(-10 130 75)" {...commonProps('rightArm')} />
      {/* Legs */}
      <rect x="75" y="175" width="22" height="140" rx="5" {...commonProps('leftLeg')} />
      <rect x="103" y="175" width="22" height="140" rx="5" {...commonProps('rightLeg')} />
    </svg>
  );
};

export function BioProfile() {
  const [injuryZones, setInjuryZones] = useState<Record<string, 'current' | 'past' | null>>({});
  const [activeZone, setActiveZone] = useState<string | null>(null);

  const handleZoneClick = (zone: string) => {
    setInjuryZones(prev => {
      const current = prev[zone];
      let next: 'current' | 'past' | null = 'current';
      if (current === 'current') next = 'past';
      else if (current === 'past') next = null;
      
      return { ...prev, [zone]: next };
    });
    setActiveZone(zone);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#39FF14]/20 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Bio-Profile</h1>
          <p className="text-gray-400 text-sm">Manage your vital statistics and medical history for personalized AI analysis.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-[#39FF14]/10 rounded-lg border border-[#39FF14]/30">
          <Activity size={18} className="text-[#39FF14] animate-pulse" />
          <span className="text-[#39FF14] font-medium text-sm">System Ready</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Personal Details & Vitals */}
        <div className="space-y-6">
          
          {/* Personal Details Card - NEW SECTION */}
          <div className="bg-[#121212] p-6 rounded-2xl border border-[#39FF14]/10 hover:border-[#39FF14]/30 transition-all shadow-[0_4px_20px_-10px_rgba(0,0,0,0.5)]">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <User className="text-[#39FF14]" size={20} />
              Personal Details
            </h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-gray-500 uppercase font-semibold">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-[#050505] border border-gray-800 rounded-lg px-3 py-2 text-white focus:border-[#39FF14] focus:outline-none transition-colors placeholder-gray-700" 
                  placeholder="Enter your full name" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-500 uppercase font-semibold">Age</label>
                  <input 
                    type="number" 
                    className="w-full bg-[#050505] border border-gray-800 rounded-lg px-3 py-2 text-white focus:border-[#39FF14] focus:outline-none transition-colors placeholder-gray-700" 
                    placeholder="Enter age" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-500 uppercase font-semibold">Gender</label>
                  <select className="w-full bg-[#050505] border border-gray-800 rounded-lg px-3 py-2 text-white focus:border-[#39FF14] focus:outline-none transition-colors">
                    <option value="">Select...</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Vitals Card */}
          <div className="bg-[#121212] p-6 rounded-2xl border border-[#39FF14]/10 hover:border-[#39FF14]/30 transition-all shadow-[0_4px_20px_-10px_rgba(0,0,0,0.5)]">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Scale className="text-[#39FF14]" size={20} />
              Vitals
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs text-gray-500 uppercase font-semibold">Height (cm)</label>
                <input type="number" className="w-full bg-[#050505] border border-gray-800 rounded-lg px-3 py-2 text-white focus:border-[#39FF14] focus:outline-none transition-colors placeholder-gray-700" placeholder="180" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-gray-500 uppercase font-semibold">Weight (kg)</label>
                <input type="number" className="w-full bg-[#050505] border border-gray-800 rounded-lg px-3 py-2 text-white focus:border-[#39FF14] focus:outline-none transition-colors placeholder-gray-700" placeholder="75" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-gray-500 uppercase font-semibold">BMI</label>
                <input type="number" className="w-full bg-[#050505] border border-gray-800 rounded-lg px-3 py-2 text-gray-400 focus:outline-none cursor-not-allowed placeholder-gray-700" placeholder="23.1" readOnly />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-gray-500 uppercase font-semibold">Body Fat %</label>
                <input type="number" className="w-full bg-[#050505] border border-gray-800 rounded-lg px-3 py-2 text-white focus:border-[#39FF14] focus:outline-none transition-colors placeholder-gray-700" placeholder="12" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-gray-500 uppercase font-semibold">Wingspan (cm)</label>
                <input type="number" className="w-full bg-[#050505] border border-gray-800 rounded-lg px-3 py-2 text-white focus:border-[#39FF14] focus:outline-none transition-colors placeholder-gray-700" placeholder="185" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-gray-500 uppercase font-semibold">RHR (bpm)</label>
                <input type="number" className="w-full bg-[#050505] border border-gray-800 rounded-lg px-3 py-2 text-white focus:border-[#39FF14] focus:outline-none transition-colors placeholder-gray-700" placeholder="55" />
              </div>
            </div>
          </div>

          {/* Medical Info Card */}
          <div className="bg-[#121212] p-6 rounded-2xl border border-[#39FF14]/10 hover:border-[#39FF14]/30 transition-all">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Heart className="text-[#FF3131]" size={20} />
              Medical Info
            </h3>
            <div className="space-y-4">
               <div className="space-y-1">
                <label className="text-xs text-gray-500 uppercase font-semibold">Blood Type</label>
                <select className="w-full bg-[#050505] border border-gray-800 rounded-lg px-3 py-2 text-white focus:border-[#39FF14] focus:outline-none">
                  <option>A+</option>
                  <option>O+</option>
                  <option>B+</option>
                  <option>AB+</option>
                  <option>A-</option>
                  <option>O-</option>
                  <option>B-</option>
                  <option>AB-</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-gray-500 uppercase font-semibold">Allergies</label>
                <textarea className="w-full bg-[#050505] border border-gray-800 rounded-lg px-3 py-2 text-white focus:border-[#39FF14] focus:outline-none h-20 resize-none placeholder-gray-700" placeholder="e.g., Peanuts, Penicillin"></textarea>
              </div>
            </div>
          </div>
        </div>

        {/* Body Map Column */}
        <div className="lg:col-span-2 bg-[#121212] p-6 rounded-2xl border border-[#39FF14]/10 hover:border-[#39FF14]/30 transition-all flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 flex flex-col gap-2">
             <div className="flex items-center gap-2 text-xs text-gray-400">
               <div className="w-3 h-3 rounded-full bg-[#FF3131]"></div> Current Injury
             </div>
             <div className="flex items-center gap-2 text-xs text-gray-400">
               <div className="w-3 h-3 rounded-full bg-[#FFFF00]"></div> Past Injury
             </div>
             <div className="flex items-center gap-2 text-xs text-gray-400">
               <div className="w-3 h-3 rounded-full bg-[#333] border border-gray-600"></div> Healthy
             </div>
          </div>

          <div className="flex-1 flex justify-center py-8">
             <BodyMap onZoneClick={handleZoneClick} zones={injuryZones} />
          </div>

          <AnimatePresence>
            {activeZone && injuryZones[activeZone] && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="w-full md:w-64 bg-[#050505]/90 border border-[#39FF14]/30 p-4 rounded-xl absolute md:relative bottom-4 md:bottom-auto md:right-auto z-10 backdrop-blur-md"
              >
                <h4 className="text-[#39FF14] font-bold uppercase mb-2 text-sm">{activeZone} Status</h4>
                <div className="flex items-center gap-2 mb-3">
                  <div className={clsx("w-2 h-2 rounded-full", injuryZones[activeZone] === 'current' ? "bg-[#FF3131]" : "bg-[#FFFF00]")}></div>
                  <span className="text-white text-xs font-medium capitalize">{injuryZones[activeZone]} Injury</span>
                </div>
                <textarea 
                  className="w-full bg-[#121212] border border-gray-700 rounded-md p-2 text-xs text-gray-300 focus:border-[#39FF14] focus:outline-none resize-none" 
                  rows={3} 
                  placeholder="Describe the injury..."
                ></textarea>
                <button 
                  onClick={() => setActiveZone(null)}
                  className="mt-2 w-full text-xs bg-[#39FF14]/10 hover:bg-[#39FF14]/20 text-[#39FF14] py-1 rounded"
                >
                  Save Note
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

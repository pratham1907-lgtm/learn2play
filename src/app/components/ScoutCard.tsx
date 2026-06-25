import React, { useState } from 'react';
import Slider from 'react-slick';
import { QrCode, ShieldCheck, Trophy, MapPin, Calendar, ExternalLink, Settings, Eye, Star, Share2, Download, Copy, Lock, Globe, Shield } from 'lucide-react';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { motion, AnimatePresence } from 'motion/react';

// Mock data for the carousel
const reelItems = [
  'https://images.unsplash.com/photo-1766389088588-21e13679ffa3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwcGxheWVyJTIwbmVvbiUyMGRhcmt8ZW58MXx8fHwxNzY5NzEwNTY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1644353224392-7e532d7b8f4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHBsYXllciUyMG5lb24lMjBkYXJrfGVufDF8fHx8MTc2OTcxMDU2N3ww&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1585314112030-8a51c7917bd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwcGxheWVyJTIwbmVvbiUyMGRhcmt8ZW58MXx8fHwxNzY5NzEwNTY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1661474973381-130596c650c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBwbGF5ZXIlMjBhY3Rpb24lMjBzaG90JTIwZGFya3xlbnwxfHx8fDE3Njk3MTA1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
];

export function ScoutCard() {
  const [visibility, setVisibility] = useState('scouts');
  const [enableDMs, setEnableDMs] = useState(true);
  const [verifiedDMsOnly, setVerifiedDMsOnly] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const stats = [
    { label: 'Speed', value: 88, verified: true },
    { label: 'Strength', value: 76, verified: true },
    { label: 'Agility', value: 92, verified: false },
    { label: 'Stamina', value: 85, verified: true },
    { label: 'IQ', value: 70, verified: false },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 1 }
      }
    ]
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-[#121212] rounded-3xl p-8 border border-[#39FF14]/20 shadow-[0_0_30px_-10px_rgba(57,255,20,0.15)] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
           <QrCode size={200} className="text-[#39FF14]" />
        </div>
        
        <div className="flex flex-col md:flex-row gap-8 relative z-10">
          <div className="flex-shrink-0">
             <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-[#39FF14] p-1 shadow-[0_0_20px_#39FF14]">
               <img 
                 src="https://images.unsplash.com/photo-1585314112030-8a51c7917bd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwcGxheWVyJTIwbmVvbiUyMGRhcmt8ZW58MXx8fHwxNzY5NzEwNTY2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                 className="w-full h-full rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                 alt="Profile"
               />
             </div>
          </div>
          
          <div className="flex-1 space-y-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-4xl font-bold text-white tracking-tight">JOHN DOE</h1>
                <ShieldCheck className="text-[#39FF14]" size={28} />
              </div>
              <p className="text-gray-400 font-mono mt-1">ID: #L2P-8842-XJ</p>
            </div>

            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 bg-[#1A1A1A] px-3 py-1.5 rounded-lg border border-gray-800">
                <Trophy size={16} className="text-[#FFFF00]" />
                <span className="text-white">Elite Prospect</span>
              </div>
              <div className="flex items-center gap-2 bg-[#1A1A1A] px-3 py-1.5 rounded-lg border border-gray-800">
                <MapPin size={16} className="text-gray-400" />
                <span className="text-gray-300">London, UK</span>
              </div>
              <div className="flex items-center gap-2 bg-[#1A1A1A] px-3 py-1.5 rounded-lg border border-gray-800">
                <Calendar size={16} className="text-gray-400" />
                <span className="text-gray-300">Class of 2026</span>
              </div>
            </div>

            <div className="pt-2">
              <button className="text-[#39FF14] text-sm font-bold flex items-center gap-2 hover:underline">
                View Full Bio <ExternalLink size={14} />
              </button>
            </div>
          </div>

          <div className="flex-shrink-0 flex flex-col items-center justify-center bg-[#050505] p-4 rounded-xl border border-gray-800">
            <QrCode size={80} className="text-white mb-2" />
            <span className="text-[10px] text-gray-500 uppercase tracking-widest">Scan to Scout</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Stats */}
        <div className="bg-[#121212] rounded-2xl p-6 border border-[#39FF14]/10">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center justify-between">
            Verified Stats
            <div className="flex gap-4 text-xs font-normal">
              <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#39FF14]"></div> Coach Verified</span>
              <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-gray-600"></div> Self-Reported</span>
            </div>
          </h3>
          
          <div className="space-y-5">
            {stats.map(stat => (
              <div key={stat.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-bold text-gray-300">{stat.label}</span>
                  <span className="text-white font-mono">{stat.value}/100</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${stat.verified ? 'bg-[#39FF14] shadow-[0_0_10px_#39FF14]' : 'bg-gray-600'}`} 
                    style={{ width: `${stat.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Reel Carousel */}
        <div className="bg-[#121212] rounded-2xl p-6 border border-[#39FF14]/10 overflow-hidden">
          <h3 className="text-xl font-bold text-white mb-6">Skill Reel</h3>
          <div className="px-4">
            <Slider {...sliderSettings}>
              {reelItems.map((img, i) => (
                <div key={i} className="px-2">
                  <div className="aspect-[9/16] rounded-xl overflow-hidden relative group cursor-pointer border border-transparent hover:border-[#39FF14] transition-all">
                    <img src={img} className="w-full h-full object-cover" alt={`Reel ${i}`} />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors"></div>
                    <div className="absolute bottom-2 left-2 right-2">
                      <p className="text-xs text-white font-bold drop-shadow-md truncate">Highlight #{i+1}</p>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>

      {/* NEW: Privacy & Settings Section */}
      <div className="bg-[#121212] rounded-2xl p-6 border border-[#39FF14]/10">
        <button 
          onClick={() => setIsSettingsOpen(!isSettingsOpen)}
          className="w-full flex items-center justify-between text-left group"
        >
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Settings size={22} className="text-[#39FF14]" />
            Privacy & Settings
          </h3>
          <span className="text-[#39FF14] text-sm font-bold group-hover:underline">
            {isSettingsOpen ? 'Collapse' : 'Expand'}
          </span>
        </button>

        <AnimatePresence>
          {isSettingsOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-800 mt-6">
                
                {/* Visibility Options */}
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Profile Visibility</h4>
                  <div className="space-y-3">
                    {[
                      { id: 'public', label: 'Public', icon: Globe },
                      { id: 'scouts', label: 'Scouts Only', icon: ShieldCheck },
                      { id: 'private', label: 'Private', icon: Lock }
                    ].map((option) => (
                      <label 
                        key={option.id}
                        className={`
                          flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all
                          ${visibility === option.id 
                            ? 'bg-[#39FF14]/10 border-[#39FF14]' 
                            : 'bg-[#050505] border-gray-800 hover:border-gray-600'}
                        `}
                      >
                        <input 
                          type="radio" 
                          name="visibility" 
                          value={option.id}
                          checked={visibility === option.id}
                          onChange={() => setVisibility(option.id)}
                          className="hidden" 
                        />
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${visibility === option.id ? 'border-[#39FF14]' : 'border-gray-600'}`}>
                          {visibility === option.id && <div className="w-2 h-2 rounded-full bg-[#39FF14]"></div>}
                        </div>
                        <option.icon size={16} className={visibility === option.id ? 'text-[#39FF14]' : 'text-gray-500'} />
                        <span className={visibility === option.id ? 'text-white font-medium' : 'text-gray-400'}>{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Messaging & Actions */}
                <div className="space-y-6 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Messaging Preferences</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300 text-sm">Enable Direct Messages</span>
                        <button 
                          onClick={() => setEnableDMs(!enableDMs)}
                          className={`w-10 h-5 rounded-full relative transition-colors ${enableDMs ? 'bg-[#39FF14]' : 'bg-gray-700'}`}
                        >
                          <div className={`absolute top-0.5 w-4 h-4 bg-black rounded-full transition-all ${enableDMs ? 'left-5.5' : 'left-0.5'}`}></div>
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300 text-sm">Allow DMs only from verified scouts</span>
                        <button 
                          onClick={() => setVerifiedDMsOnly(!verifiedDMsOnly)}
                          className={`w-10 h-5 rounded-full relative transition-colors ${verifiedDMsOnly ? 'bg-[#39FF14]' : 'bg-gray-700'}`}
                        >
                          <div className={`absolute top-0.5 w-4 h-4 bg-black rounded-full transition-all ${verifiedDMsOnly ? 'left-5.5' : 'left-0.5'}`}></div>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <button className="flex-1 py-2 px-4 bg-[#1A1A1A] border border-gray-700 hover:border-[#39FF14] text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                        <Copy size={16} /> Copy Profile Link
                      </button>
                      <button className="flex-1 py-2 px-4 bg-[#1A1A1A] border border-gray-700 hover:border-[#39FF14] text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                        <Download size={16} /> Download Resume
                      </button>
                      <button className="p-2 bg-[#1A1A1A] border border-gray-700 hover:border-[#39FF14] text-white rounded-lg transition-colors">
                        <Share2 size={20} />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-800">
                      <span className="flex items-center gap-1"><Eye size={12} /> Profile Views: 1,248</span>
                      <span className="flex items-center gap-1"><Shield size={12} /> Scout Interests: 14</span>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}

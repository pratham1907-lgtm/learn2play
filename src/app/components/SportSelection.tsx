import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Play, Search } from 'lucide-react';

const sports = [
  {
    id: 'cricket',
    name: 'Cricket',
    image: 'https://images.unsplash.com/photo-1766389088588-21e13679ffa3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwcGxheWVyJTIwbmVvbiUyMGRhcmt8ZW58MXx8fHwxNzY5NzEwNTY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Fast Bowling', 'Batting Technique', 'Fielding Agility', 'Spin Bowling']
  },
  {
    id: 'football',
    name: 'Football',
    image: 'https://images.unsplash.com/photo-1644353224392-7e532d7b8f4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHBsYXllciUyMG5lb24lMjBkYXJrfGVufDF8fHx8MTc2OTcxMDU2N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Power Shooting', 'Precision Passing', 'Dribbling Control', 'Tactical Awareness']
  },
  {
    id: 'basketball',
    name: 'Basketball',
    image: 'https://images.unsplash.com/photo-1585314112030-8a51c7917bd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwcGxheWVyJTIwbmVvbiUyMGRhcmt8ZW58MXx8fHwxNzY5NzEwNTY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['3-Point Shooting', 'Ball Handling', 'Defense Mechanics', 'Vertical Jump']
  },
  {
    id: 'tennis',
    name: 'Tennis',
    image: 'https://images.unsplash.com/photo-1661474973381-130596c650c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBwbGF5ZXIlMjBhY3Rpb24lMjBzaG90JTIwZGFya3xlbnwxfHx8fDE3Njk3MTA1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Power Serve', 'Forehand Topspin', 'Backhand Slice', 'Net Volley']
  },
  {
    id: 'golf',
    name: 'Golf',
    image: 'https://images.unsplash.com/photo-1662196992613-fc005f1f1869?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xmJTIwcGxheWVyJTIwbmVvbiUyMGRhcmslMjBhY3Rpb258ZW58MXx8fHwxNzY5Nzk3NjA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Driving Power', 'Putting Accuracy', 'Iron Play', 'Bunker Shots']
  },
  {
    id: 'baseball',
    name: 'Baseball',
    image: 'https://images.unsplash.com/photo-1763449448560-ffd1d982e96d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNlYmFsbCUyMHBsYXllciUyMG5lb24lMjBkYXJrJTIwYWN0aW9ufGVufDF8fHx8MTc2OTc5NzYwNnww&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Batting Swing', 'Pitching Mechanics', 'Fielding', 'Base Running']
  },
  {
    id: 'volleyball',
    name: 'Volleyball',
    image: 'https://images.unsplash.com/photo-1569196272637-2a7d9b21119e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2xsZXliYWxsJTIwcGxheWVyJTIwbmVvbiUyMGRhcmslMjBhY3Rpb258ZW58MXx8fHwxNzY5Nzk3NjA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Jump Serve', 'Spike Power', 'Setting', 'Blocking']
  },
  {
    id: 'swimming',
    name: 'Swimming',
    image: 'https://images.unsplash.com/photo-1753728501851-b1a35b48d7a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2ltbWVyJTIwdW5kZXJ3YXRlciUyMG5lb24lMjBkYXJrfGVufDF8fHx8MTc2OTc5NzYwNnww&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Freestyle Stroke', 'Butterfly Technique', 'Flip Turns', 'Start Dive']
  },
  {
    id: 'athletics',
    name: 'Athletics',
    image: 'https://images.unsplash.com/photo-1557994758-44f384fed71e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwcnVubmluZyUyMHRyYWNrJTIwZGFyayUyMG5lb258ZW58MXx8fHwxNzY5Nzk3NjE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Sprint Start', 'Stride Mechanics', 'High Jump', 'Hurdling']
  },
  {
    id: 'boxing',
    name: 'Boxing',
    image: 'https://images.unsplash.com/photo-1762336219284-a0a5488342a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hpbmclMjBtYXRjaCUyMGRhcmslMjBuZW9ufGVufDF8fHx8MTc2OTc5NzYxMXww&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Jab Technique', 'Footwork', 'Defense', 'Knockout Power']
  },
  {
    id: 'martial-arts',
    name: 'Martial Arts',
    image: 'https://images.unsplash.com/photo-1746960836110-18b23375651c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJ0aWFsJTIwYXJ0cyUyMGZpZ2h0ZXIlMjBuZW9uJTIwZGFya3xlbnwxfHx8fDE3Njk3OTc2MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['High Kick', 'Grappling', 'Striking Speed', 'Forms']
  },
  {
    id: 'hockey',
    name: 'Hockey',
    image: 'https://images.unsplash.com/photo-1618902345120-77758161d808?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWVsZCUyMGhvY2tleSUyMHBsYXllciUyMG5lb24lMjBkYXJrfGVufDF8fHx8MTc2OTc5NzYwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Dribbling', 'Drag Flick', 'Tackling', 'Goal Keeping']
  },
  {
    id: 'rugby',
    name: 'Rugby',
    image: 'https://images.unsplash.com/photo-1644490966533-3940711766df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMHBsYXllciUyMG5lb24lMjBkYXJrJTIwYWN0aW9ufGVufDF8fHx8MTc2OTc5NzYwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Tackling', 'Passing Spin', 'Scrum Power', 'Place Kicking']
  },
  {
    id: 'badminton',
    name: 'Badminton',
    image: 'https://images.unsplash.com/photo-1762278804729-13d330fad71a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWRtaW50b24lMjBwbGF5ZXIlMjBuZW9uJTIwZGFyayUyMGFjdGlvbnxlbnwxfHx8fDE3Njk3OTc2MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Jump Smash', 'Net Play', 'Backhand Clear', 'Serve']
  },
  {
    id: 'table-tennis',
    name: 'Table Tennis',
    image: 'https://images.unsplash.com/photo-1768885511861-2066fa2b1f88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWJsZSUyMHRlbm5pcyUyMHBsYXllciUyMG5lb24lMjBkYXJrJTIwYWN0aW9ufGVufDF8fHx8MTc2OTc5NzYwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Forehand Loop', 'Backhand Drive', 'Spin Serve', 'Reflex Block']
  }
];

export function SportSelection() {
  const [selectedSport, setSelectedSport] = useState<typeof sports[0] | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSports = sports.filter(sport => 
    sport.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#39FF14]/20 pb-4">
        <div className="flex items-center gap-4">
          {selectedSport && (
            <button 
              onClick={() => { setSelectedSport(null); setSelectedSkill(null); }}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="text-white" size={24} />
            </button>
          )}
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">
              {selectedSport ? selectedSport.name : 'Select Sport'}
            </h1>
            <p className="text-gray-400 text-sm">
              {selectedSport ? 'Choose a skill to master' : 'Choose your discipline to begin analysis'}
            </p>
          </div>
        </div>

        {!selectedSport && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search sports..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-[#121212] border border-gray-800 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#39FF14] w-full md:w-64"
            />
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!selectedSport ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-8"
          >
            {filteredSports.map((sport) => (
              <motion.div 
                key={sport.id}
                whileHover={{ scale: 1.02, zIndex: 10 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedSport(sport)}
                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer border border-transparent hover:border-[#39FF14] transition-all duration-300 shadow-lg hover:shadow-[#39FF14]/20 bg-[#121212]"
              >
                <img 
                  src={sport.image} 
                  alt={sport.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h3 className="text-2xl font-bold text-white uppercase italic tracking-wider group-hover:text-[#39FF14] transition-colors">{sport.name}</h3>
                  <div className="w-0 group-hover:w-full h-1 bg-[#39FF14] transition-all duration-500 mt-2"></div>
                </div>
              </motion.div>
            ))}
            {filteredSports.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-500">
                <Search size={48} className="mb-4 opacity-50" />
                <p>No sports found matching "{searchTerm}"</p>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12"
          >
            {/* Skill Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {selectedSport.skills.map((skill) => (
                <button
                  key={skill}
                  onClick={() => setSelectedSkill(skill)}
                  className={`p-6 rounded-xl border transition-all text-left group ${
                    selectedSkill === skill 
                    ? 'bg-[#39FF14]/10 border-[#39FF14] shadow-[0_0_15px_rgba(57,255,20,0.3)]' 
                    : 'bg-[#121212] border-[#39FF14]/10 hover:border-[#39FF14]/50 hover:bg-[#1A1A1A]'
                  }`}
                >
                  <h4 className={`text-lg font-bold mb-2 ${selectedSkill === skill ? 'text-[#39FF14]' : 'text-white group-hover:text-white'}`}>
                    {skill}
                  </h4>
                  <p className="text-xs text-gray-500 group-hover:text-gray-400">Master the mechanics of {skill.toLowerCase()}.</p>
                </button>
              ))}
            </div>

            {/* Learning Center */}
            {selectedSkill && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="text-[#39FF14]">//</span> Learning Center: {selectedSkill}
                  </h3>
                  <button className="text-xs text-[#39FF14] hover:underline">View Full Library</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {['Front View', 'Side View', 'Top View', 'Back View'].map((view, i) => (
                     <div key={view} className="relative aspect-video bg-[#121212] rounded-xl overflow-hidden group border border-[#39FF14]/10">
                        <div className="absolute top-3 left-3 bg-black/60 px-2 py-1 rounded text-xs font-mono text-[#39FF14] border border-[#39FF14]/20 z-10">
                          {view}
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center z-10">
                          <button className="w-12 h-12 rounded-full bg-[#39FF14]/20 flex items-center justify-center text-[#39FF14] backdrop-blur-sm group-hover:scale-110 transition-transform">
                             <Play fill="currentColor" size={20} className="ml-1" />
                          </button>
                        </div>
                        <img 
                          src={selectedSport.image} 
                          alt="Placeholder" 
                          className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity"
                        />
                     </div>
                   ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

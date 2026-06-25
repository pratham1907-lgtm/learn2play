import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreVertical, Play } from 'lucide-react';
import { motion } from 'motion/react';

const shorts = [
  {
    id: 1,
    uploader: 'Sarah Jenks',
    role: 'Pro Coach',
    sport: 'Tennis',
    title: 'Mastering the Kick Serve',
    likes: '1.2k',
    comments: 45,
    videoThumbnail: 'https://images.unsplash.com/photo-1661474973381-130596c650c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBwbGF5ZXIlMjBhY3Rpb24lMjBzaG90JTIwZGFya3xlbnwxfHx8fDE3Njk3MTA1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    uploader: 'Mike Ross',
    role: 'Scout',
    sport: 'Football',
    title: 'Top Bin Knuckleball Technique',
    likes: '856',
    comments: 12,
    videoThumbnail: 'https://images.unsplash.com/photo-1644353224392-7e532d7b8f4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHBsYXllciUyMG5lb24lMjBkYXJrfGVufDF8fHx8MTc2OTcxMDU2N3ww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    uploader: 'Virat K.',
    role: 'Athlete',
    sport: 'Cricket',
    title: 'Perfect Cover Drive Drills',
    likes: '3.4k',
    comments: 120,
    videoThumbnail: 'https://images.unsplash.com/photo-1766389088588-21e13679ffa3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwcGxheWVyJTIwbmVvbiUyMGRhcmt8ZW58MXx8fHwxNzY5NzEwNTY3fDA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

const filters = ['All', 'Cricket', 'Football', 'Basketball', 'Tennis', 'Golf'];

export function SqSkillShorts() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredShorts = activeFilter === 'All' 
    ? shorts 
    : shorts.filter(s => s.sport === activeFilter);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Filter Bar */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none sticky top-0 bg-[#050505]/95 backdrop-blur z-10 py-2">
        {filters.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`
              px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all border
              ${activeFilter === filter 
                ? 'bg-[#39FF14] text-black border-[#39FF14]' 
                : 'bg-[#121212] text-gray-400 border-gray-800 hover:border-gray-600'
              }
            `}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Feed */}
      <div className="space-y-8">
        {filteredShorts.map((short) => (
          <motion.div 
            key={short.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#121212] rounded-2xl overflow-hidden border border-[#39FF14]/10 hover:border-[#39FF14]/30 transition-all shadow-lg"
          >
            {/* Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center font-bold text-white text-sm border border-gray-700">
                  {short.uploader.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm hover:text-[#39FF14] cursor-pointer transition-colors">
                    {short.uploader}
                  </h4>
                  <p className="text-xs text-gray-500">{short.role} • {short.sport}</p>
                </div>
              </div>
              <button className="text-gray-500 hover:text-white">
                <MoreVertical size={20} />
              </button>
            </div>

            {/* Video Container (16:9) */}
            <div className="relative aspect-video bg-black group cursor-pointer">
              <img 
                src={short.videoThumbnail} 
                alt={short.title} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-[#39FF14]/20 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                  <Play fill="#39FF14" className="text-[#39FF14] ml-1" size={32} />
                </div>
              </div>
              
              {/* Interaction Overlay */}
              <div className="absolute right-4 bottom-20 flex flex-col gap-4">
                 <button className="flex flex-col items-center gap-1 group/btn">
                    <div className="p-3 bg-black/50 backdrop-blur-md rounded-full group-hover/btn:bg-[#39FF14]/20 transition-colors">
                      <Heart className="text-white group-hover/btn:text-[#FF3131]" size={24} />
                    </div>
                    <span className="text-xs font-bold text-white shadow-black drop-shadow-md">{short.likes}</span>
                 </button>
                 <button className="flex flex-col items-center gap-1 group/btn">
                    <div className="p-3 bg-black/50 backdrop-blur-md rounded-full group-hover/btn:bg-[#39FF14]/20 transition-colors">
                      <MessageCircle className="text-white group-hover/btn:text-[#39FF14]" size={24} />
                    </div>
                    <span className="text-xs font-bold text-white shadow-black drop-shadow-md">{short.comments}</span>
                 </button>
                 <button className="flex flex-col items-center gap-1 group/btn">
                    <div className="p-3 bg-black/50 backdrop-blur-md rounded-full group-hover/btn:bg-[#39FF14]/20 transition-colors">
                      <Share2 className="text-white group-hover/btn:text-[#39FF14]" size={24} />
                    </div>
                    <span className="text-xs font-bold text-white shadow-black drop-shadow-md">Share</span>
                 </button>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4">
              <h3 className="text-lg font-bold text-white mb-1">{short.title}</h3>
              <p className="text-sm text-gray-400">Watch the full breakdown to improve your technique.</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

import React from 'react';
import { Globe, Bell, Menu } from 'lucide-react';

interface HeaderProps {
  toggleSidebar: () => void;
}

export function HgHeader({ toggleSidebar }: HeaderProps) {
  return (
    <header className="h-16 bg-[#050505]/80 backdrop-blur-md border-b border-[#39FF14]/10 sticky top-0 z-10 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <button 
          className="md:hidden text-white hover:text-[#39FF14]"
          onClick={toggleSidebar}
        >
          <Menu size={24} />
        </button>
        <h2 className="text-sm font-medium text-[#39FF14] tracking-widest uppercase hidden md:block">
          High Performance Biomechanics
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 text-xs font-medium bg-[#121212] px-3 py-1.5 rounded-full border border-gray-800 hover:border-[#39FF14]/50 transition-colors text-gray-300">
          <Globe size={14} />
          <span>EN</span>
        </button>
        
        <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FF3131] rounded-full shadow-[0_0_8px_#FF3131]"></span>
        </button>
      </div>
    </header>
  );
}

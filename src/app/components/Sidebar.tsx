import React from 'react';
import { 
  User, 
  Dumbbell, 
  Cpu, 
  PlaySquare, 
  Award, 
  CreditCard, 
  Menu, 
  ChevronLeft,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen } from '@/app/App';
import { clsx } from 'clsx';

interface SidebarProps {
  currentScreen: Screen;
  setCurrentScreen: (screen: Screen) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function Sidebar({ currentScreen, setCurrentScreen, isOpen, setIsOpen }: SidebarProps) {
  
  const menuItems = [
    { id: 'bio', label: 'Bio-Profile', icon: User },
    { id: 'sports', label: 'Sport Selection', icon: Dumbbell },
    { id: 'rules', label: 'Rules & Regulations', icon: BookOpen },
    { id: 'ai', label: 'AI Analysis Lab', icon: Cpu },
    { id: 'shorts', label: 'Skill Shorts', icon: PlaySquare },
    { id: 'scout', label: 'Scout Card', icon: Award },
    { id: 'pricing', label: 'Pro-Path', icon: CreditCard },
  ];

  return (
    <motion.aside 
      initial={{ width: isOpen ? 260 : 80 }}
      animate={{ width: isOpen ? 260 : 80 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="h-full bg-[#121212] border-r border-[#39FF14]/20 flex flex-col relative z-20"
    >
      <div className="h-16 flex items-center justify-between px-6 border-b border-[#39FF14]/10">
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="font-bold text-xl tracking-tighter text-white"
            >
              LEARN<span className="text-[#39FF14]">2</span>PLAY
            </motion.div>
          )}
        </AnimatePresence>
        
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-1.5 rounded-md hover:bg-[#39FF14]/10 text-[#39FF14] transition-colors"
        >
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto scrollbar-none">
        {menuItems.map((item) => {
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentScreen(item.id as Screen)}
              className={clsx(
                "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                isActive 
                  ? "bg-[#39FF14]/10 text-[#39FF14] shadow-[0_0_15px_-5px_#39FF14]" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-[#39FF14] rounded-r-full"
                />
              )}
              
              <item.icon 
                size={22} 
                className={clsx(
                  "flex-shrink-0 transition-colors",
                  isActive ? "text-[#39FF14]" : "group-hover:text-white"
                )} 
              />
              
              <AnimatePresence>
                {isOpen && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#39FF14]/10">
        <div className={clsx(
          "flex items-center gap-3 p-2 rounded-lg bg-gradient-to-r from-[#121212] to-[#050505] border border-[#39FF14]/20",
          !isOpen && "justify-center"
        )}>
          <div className="w-8 h-8 rounded-full bg-[#39FF14] flex items-center justify-center text-black font-bold text-xs shrink-0">
            JD
          </div>
          {isOpen && (
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-white truncate">John Doe</p>
              <p className="text-xs text-gray-500 truncate">Pro Athlete</p>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
}

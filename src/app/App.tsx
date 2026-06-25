import React, { useState } from 'react';
import { Sidebar } from '@/app/components/Sidebar';
import {HgHeader} from '@/app/components/Header';
import { BioProfile } from '@/app/components/BioProfile';
import { SportSelection } from '@/app/components/SportSelection';
import { RulesRegulations } from '@/app/components/RulesRegulations';
import { AIAnalysis } from '@/app/components/AIAnalysis';
import {SqSkillShorts} from '@/app/components/SkillShorts';
import { ScoutCard } from '@/app/components/ScoutCard';
import { Subscription } from '@/app/components/Subscription';

// Using a simple state-based router for this single-page app experience
export type Screen = 'bio' | 'sports' | 'rules' | 'ai' | 'shorts' | 'scout' | 'pricing';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('bio');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'bio':
        return <BioProfile />;
      case 'sports':
        return <SportSelection />;
      case 'rules':
        return <RulesRegulations />;
      case 'ai':
        return <AIAnalysis />;
      case 'shorts':
        return <SqSkillShorts />;
      case 'scout':
        return <ScoutCard />;
      case 'pricing':
        return <Subscription />;
      default:
        return <BioProfile />;
    }
  };

  return (
    <div className="flex h-screen bg-[#050505] text-white font-sans overflow-hidden selection:bg-[#39FF14] selection:text-black" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Sidebar 
        currentScreen={currentScreen} 
        setCurrentScreen={setCurrentScreen} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      
      <div className="flex-1 flex flex-col h-full overflow-hidden relative transition-all duration-300">
        <HgHeader toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 scrollbar-thin scrollbar-thumb-[#39FF14]/20 scrollbar-track-transparent">
          <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
            {renderScreen()}
          </div>
        </main>
      </div>
    </div>
  );
}

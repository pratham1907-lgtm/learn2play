import React from "react";
import { 
  User, 
  LayoutGrid, 
  Activity, 
  Users, 
  Film, 
  LogOut, 
  Moon, 
  Sun,
  BrainCircuit
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/app/components/ui/button";

export type NavId = 'dashboard' | 'profile' | 'analysis' | 'ai-hub' | 'scouts' | 'shorts';

interface MainLayoutProps {
  children: React.ReactNode;
  activeTab: NavId;
  onTabChange: (id: NavId) => void;
}

export const NAV_ITEMS: { id: NavId; label: string; icon: React.ElementType }[] = [
  { id: 'dashboard', label: 'Sports', icon: LayoutGrid },
  { id: 'profile', label: 'Bio-Profile', icon: User },
  { id: 'analysis', label: 'Analysis Lab', icon: Activity },
  { id: 'ai-hub', label: 'AI Hub', icon: BrainCircuit },
  { id: 'scouts', label: 'Scouts', icon: Users },
  { id: 'shorts', label: 'Shorts', icon: Film },
];

export function MainLayout({ children, activeTab, onTabChange }: MainLayoutProps) {
  return (
    <div className="flex h-screen w-full bg-[#0A0A0A] text-white overflow-hidden font-sans selection:bg-[#39FF14] selection:text-black">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r border-white/10 bg-black/40 backdrop-blur-xl flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold tracking-tighter">
            <span className="text-white">Learn</span>
            <span className="text-[#39FF14]">2</span>
            <span className="text-white">Play</span>
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group",
                activeTab === item.id
                  ? "bg-[#39FF14]/10 text-[#39FF14] border border-[#39FF14]/20 shadow-[0_0_15px_-5px_#39FF14]"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={cn("w-5 h-5", activeTab === item.id ? "text-[#39FF14]" : "text-gray-500 group-hover:text-white")} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-white/10">
          <div className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-400 hover:text-white cursor-pointer transition-colors">
            <LogOut className="w-5 h-5" />
            Logout
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-white/10 bg-black/20 backdrop-blur-sm flex items-center justify-between px-8 z-10">
          <div className="text-sm text-gray-400">
            Welcome back, <span className="text-white font-medium">Athlete</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
              <Sun className="w-5 h-5" />
            </Button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#39FF14] to-blue-500 border border-white/20" />
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-8 relative">
          {/* Background Ambient Glow */}
          <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]">
             <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#39FF14]/5 rounded-full blur-[120px]" />
             <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]" />
          </div>
          
          {children}
        </div>
      </main>
    </div>
  );
}

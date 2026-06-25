import React from "react";
import { motion } from "motion/react";
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { ArrowRight, Trophy, Activity, Target } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

const SPORTS = [
  {
    id: "cricket",
    name: "Cricket",
    icon: Trophy,
    image: "https://images.unsplash.com/photo-1618902345120-77758161d808?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    skills: ["Fast Bowling", "Batting Stance", "Fielding Agility"]
  },
  {
    id: "football",
    name: "Football",
    icon: Activity,
    image: "https://images.unsplash.com/photo-1645199189393-ac9e474d1e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    skills: ["Dribbling", "Free Kicks", "Goalkeeping"]
  },
  {
    id: "basketball",
    name: "Basketball",
    icon: Target,
    image: "https://images.unsplash.com/photo-1616793958347-3e41632671d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    skills: ["Shooting Form", "Dunk Mechanics", "Defensive Stance"]
  }
];

export function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold text-white tracking-tight">Select Your Sport</h2>
        <p className="text-gray-400">Choose a discipline to start your biomechanical analysis.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SPORTS.map((sport, index) => (
          <motion.div
            key={sport.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="group relative h-[400px] cursor-pointer"
          >
            <Card className="h-full overflow-hidden border-white/10 bg-black/40 relative z-0 group-hover:border-[#39FF14]/50 transition-colors duration-300">
              {/* Background Image */}
              <div className="absolute inset-0 z-[-1]">
                <ImageWithFallback 
                   src={sport.image} 
                   alt={sport.name} 
                   className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent" />
              </div>

              <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-[#39FF14]/10 border border-[#39FF14]/20 text-[#39FF14]">
                    <sport.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-[#39FF14] transition-colors">
                    {sport.name}
                  </h3>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-medium text-gray-300">Available Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {sport.skills.map((skill) => (
                      <Badge 
                        key={skill} 
                        variant="default"
                        className="bg-white/5 hover:bg-[#39FF14]/20 hover:text-[#39FF14] border border-white/10 transition-colors cursor-pointer"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center text-[#39FF14] font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                  Start Analysis <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

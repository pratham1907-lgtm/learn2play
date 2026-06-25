import React, { useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'motion/react';
import { UploadCloud, FileVideo, X, Cpu, CheckCircle2, AlertTriangle, Play, ChevronRight, BarChart3, Target, Zap, Activity } from 'lucide-react';

export function AIAnalysis() {
  const [file, setFile] = useState<File | null>(null);
  const [query, setQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [resultReady, setResultReady] = useState(false);

  const onDrop = (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: {
      'video/*': ['.mp4', '.mov'],
      'image/*': ['.jpg', '.jpeg', '.png']
    },
    maxFiles: 1
  });

  const startAnalysis = () => {
    if (!file) return;
    setIsAnalyzing(true);
    setAnalysisStep(0);
    setResultReady(false);
  };

  useEffect(() => {
    if (isAnalyzing && analysisStep < 4) {
      const timer = setTimeout(() => {
        setAnalysisStep(prev => prev + 1);
      }, 1500);
      return () => clearTimeout(timer);
    } else if (analysisStep === 4) {
      setIsAnalyzing(false);
      setResultReady(true);
    }
  }, [isAnalyzing, analysisStep]);

  const analysisSteps = [
    "Uploading media to secure processing grid...",
    "Extracting skeletal markers...",
    "Calculating joint angular velocities...",
    "Comparing against elite biomechanical models...",
    "Generating corrective drills..."
  ];

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col lg:flex-row gap-6">
      {/* Left Panel: Input */}
      <div className="flex-1 flex flex-col gap-6 overflow-y-auto pr-2 scrollbar-hide">
        <div className="flex-shrink-0">
          <h1 className="text-3xl font-bold text-white mb-2">AI Analysis Lab</h1>
          <p className="text-gray-400 text-sm">Upload your footage for instant biomechanical diagnosis.</p>
        </div>

        {/* Upload Zone */}
        <div 
          {...getRootProps()} 
          className={`
            border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer min-h-[250px] relative overflow-hidden group
            ${isDragActive ? 'border-[#39FF14] bg-[#39FF14]/5' : 'border-gray-800 bg-[#121212] hover:border-[#39FF14]/50 hover:bg-[#1A1A1A]'}
            ${file ? 'border-[#39FF14] bg-[#39FF14]/5' : ''}
          `}
        >
          <input {...getInputProps()} />
          
          {/* Grid Background Effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,20,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.03)_1px,transparent_1px)] bg-[size:20px_20px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

          {file ? (
            <div className="relative z-10 w-full h-full flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300">
              <div className="w-16 h-16 bg-[#39FF14]/20 rounded-full flex items-center justify-center mb-4 border border-[#39FF14]">
                 <FileVideo size={32} className="text-[#39FF14]" />
              </div>
              <p className="text-white font-bold text-lg mb-1">{file.name}</p>
              <p className="text-xs text-gray-500 font-mono mb-4">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              <button 
                onClick={(e) => { e.stopPropagation(); setFile(null); setResultReady(false); }}
                className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 text-xs font-bold rounded-lg transition-colors border border-red-500/30"
              >
                Remove File
              </button>
            </div>
          ) : (
             <div className="relative z-10">
               <div className="w-16 h-16 rounded-full bg-[#39FF14]/10 flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300 border border-[#39FF14]/20 group-hover:border-[#39FF14]">
                 <UploadCloud size={32} className="text-[#39FF14]" />
               </div>
               <p className="text-lg font-bold text-white mb-2">Drag & Drop Footage</p>
               <p className="text-xs text-gray-500 max-w-[200px] mx-auto">Supports high-speed MP4, MOV (Max 500MB). 60FPS recommended.</p>
             </div>
          )}
        </div>

        {/* Query Input */}
        <div className="flex-1 min-h-[150px] bg-[#121212] border border-gray-800 rounded-2xl p-6 flex flex-col shadow-lg">
          <label className="text-xs font-bold text-[#39FF14] uppercase mb-3 flex items-center gap-2">
            <Target size={14} /> Analysis Focus
          </label>
          <textarea 
            className="flex-1 bg-[#050505] border border-gray-800 rounded-xl p-4 focus:ring-1 focus:ring-[#39FF14] focus:border-[#39FF14] text-white resize-none text-sm placeholder-gray-600 transition-all outline-none"
            placeholder="Describe specific issues (e.g., 'Lack of power in forehand', 'Knee pain when landing')..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={isAnalyzing}
          />
          <div className="flex justify-end mt-4">
            <button 
              onClick={startAnalysis}
              disabled={!file || isAnalyzing}
              className={`
                px-8 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all
                ${!file || isAnalyzing 
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                  : 'bg-[#39FF14] text-black hover:bg-[#32cc12] shadow-[0_0_20px_rgba(57,255,20,0.4)] hover:shadow-[0_0_30px_rgba(57,255,20,0.6)] hover:scale-105'
                }
              `}
            >
              {isAnalyzing ? (
                <>
                  <Cpu size={18} className="animate-spin" /> Processing Grid...
                </>
              ) : (
                <>
                  <Cpu size={18} /> Run Diagnostics
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel: Output */}
      <div className="w-full lg:w-[480px] xl:w-[550px] bg-[#121212] border border-[#39FF14]/10 rounded-2xl flex flex-col relative overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-gray-800 bg-[#1A1A1A]">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Activity size={20} className="text-[#39FF14]" />
            Diagnostic Feed
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-[#39FF14]/20">
          
          {/* Loading State */}
          {(isAnalyzing || (resultReady && analysisStep < 5 && !resultReady)) && (
             <div className="space-y-6">
               {analysisSteps.map((step, index) => (
                 <AnimatePresence key={index}>
                   {analysisStep >= index && (
                     <motion.div 
                       initial={{ opacity: 0, x: -20 }}
                       animate={{ opacity: 1, x: 0 }}
                       className="flex items-center gap-4 text-sm p-3 rounded-lg bg-[#050505] border border-gray-800"
                     >
                       <div className="shrink-0">
                         {analysisStep > index ? (
                            <CheckCircle2 size={18} className="text-[#39FF14]" />
                         ) : (
                            <div className="w-4 h-4 rounded-full border-2 border-[#39FF14] border-t-transparent animate-spin" />
                         )}
                       </div>
                       <span className={`font-mono ${analysisStep > index ? "text-gray-400" : "text-white font-bold"}`}>{step}</span>
                     </motion.div>
                   )}
                 </AnimatePresence>
               ))}
             </div>
          )}

          {/* Results State */}
          {resultReady && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              {/* 1. Overall Performance Summary */}
              <section>
                <h4 className="text-[#39FF14] text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                  <BarChart3 size={14} /> Performance Summary
                </h4>
                <div className="bg-[#050505] p-4 rounded-xl border border-gray-800">
                  <p className="text-gray-300 text-sm leading-relaxed mb-3">
                    Your overall mechanics show <strong className="text-white">Intermediate</strong> proficiency. You generate good initial momentum, but energy leakages in the kinetic chain are reducing peak power output.
                  </p>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-green-500/10 text-green-500 text-xs rounded border border-green-500/20">Strong Foundation</span>
                    <span className="px-2 py-1 bg-yellow-500/10 text-yellow-500 text-xs rounded border border-yellow-500/20">Timing Issues</span>
                  </div>
                </div>
              </section>

              {/* 2. Identified Problems */}
              <section>
                <h4 className="text-[#FF3131] text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                  <AlertTriangle size={14} /> Critical Faults Detected
                </h4>
                <div className="space-y-3">
                  <div className="bg-[#FF3131]/5 border border-[#FF3131]/20 p-4 rounded-xl">
                    <h5 className="text-white font-bold text-sm mb-1">1. Early Hip Rotation</h5>
                    <p className="text-gray-400 text-xs">Your hips open up too early (0.15s before foot plant), causing loss of torque.</p>
                  </div>
                  <div className="bg-[#FF3131]/5 border border-[#FF3131]/20 p-4 rounded-xl">
                    <h5 className="text-white font-bold text-sm mb-1">2. Unstable Lead Leg</h5>
                    <p className="text-gray-400 text-xs">Knee valgus collapse observed upon landing, increasing injury risk and absorbing power.</p>
                  </div>
                </div>
              </section>

              {/* 3. Cause Analysis */}
              <section>
                <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3">Root Cause Analysis</h4>
                <ul className="space-y-2 text-sm text-gray-400 list-disc pl-4">
                  <li>Weak glute medius stability on the left side.</li>
                  <li>Over-reliance on upper body strength rather than ground reaction forces.</li>
                  <li>Poor core engagement during the transition phase.</li>
                </ul>
              </section>

              {/* 4. Solution & Improvement Plan */}
              <section>
                <h4 className="text-[#39FF14] text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Zap size={14} /> Correction Strategy
                </h4>
                <div className="bg-[#39FF14]/5 border border-[#39FF14]/20 p-4 rounded-xl space-y-3">
                  <div className="flex gap-3">
                     <div className="w-6 h-6 rounded-full bg-[#39FF14] text-black font-bold text-xs flex items-center justify-center shrink-0">1</div>
                     <div>
                       <h5 className="text-white text-sm font-bold">Delay Hip Turn</h5>
                       <p className="text-xs text-gray-400">Focus on keeping the belt buckle facing sideways until foot plant.</p>
                     </div>
                  </div>
                  <div className="flex gap-3">
                     <div className="w-6 h-6 rounded-full bg-[#39FF14] text-black font-bold text-xs flex items-center justify-center shrink-0">2</div>
                     <div>
                       <h5 className="text-white text-sm font-bold">Brace Lead Leg</h5>
                       <p className="text-xs text-gray-400">Imagine pushing the ground away with your front heel.</p>
                     </div>
                  </div>
                </div>
              </section>

              {/* 5. Suggested Drills */}
              <section>
                <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3">Prescribed Drills</h4>
                <div className="grid grid-cols-2 gap-3">
                   <div className="group cursor-pointer">
                      <div className="h-24 bg-gray-800 rounded-lg relative overflow-hidden border border-gray-700 group-hover:border-[#39FF14] transition-all">
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-transparent transition-all">
                          <Play fill="white" size={24} />
                        </div>
                        {/* Mock Thumb */}
                        <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/80 text-white text-[10px] rounded">0:45</div>
                      </div>
                      <p className="text-xs font-bold text-white mt-2 group-hover:text-[#39FF14]">Medicine Ball Rotational Throws</p>
                      <p className="text-[10px] text-gray-500">Improves sequencing</p>
                   </div>
                   <div className="group cursor-pointer">
                      <div className="h-24 bg-gray-800 rounded-lg relative overflow-hidden border border-gray-700 group-hover:border-[#39FF14] transition-all">
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-transparent transition-all">
                          <Play fill="white" size={24} />
                        </div>
                        <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/80 text-white text-[10px] rounded">1:20</div>
                      </div>
                      <p className="text-xs font-bold text-white mt-2 group-hover:text-[#39FF14]">Single Leg RDLs</p>
                      <p className="text-[10px] text-gray-500">Stability focus</p>
                   </div>
                </div>
              </section>
              
              {/* 6. Key Coaching Tips */}
              <section className="bg-gray-800/50 p-4 rounded-xl border-l-2 border-[#39FF14]">
                 <h5 className="text-white text-sm font-bold mb-2">Coach's Note</h5>
                 <p className="text-gray-300 text-xs italic">"Don't rush the downswing. Smooth is fast. Focus on stability before power."</p>
              </section>

            </motion.div>
          )}

          {/* Empty State */}
          {!isAnalyzing && !resultReady && (
            <div className="h-full flex flex-col items-center justify-center text-gray-700 space-y-4 opacity-40">
              <Cpu size={64} strokeWidth={1} />
              <p className="text-sm font-medium">System Idle. Awaiting Data.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

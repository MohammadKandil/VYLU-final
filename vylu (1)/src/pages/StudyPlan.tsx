import React from "react";
import { motion } from "motion/react";
import {
  Map,
  UploadCloud,
  Calendar,
  BookOpen,
  Target,
  Send,
  CheckCircle2
} from "lucide-react";

export default function StudyPlan() {
  return (
    <>
      {/* Content Grid */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-32 relative">
        <div className="grid grid-cols-12 gap-6 max-w-7xl mx-auto">
          
          {/* Left Column (The Ingestion Panel) */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            {/* Dropzone */}
            <div className="rounded-3xl bg-white/[0.03] border-2 border-dashed border-white/10 p-10 flex flex-col items-center text-center hover:bg-white/[0.05] hover:border-[#8697F7]/50 transition-all cursor-pointer group">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <UploadCloud className="w-8 h-8 text-[#8697F7] drop-shadow-[0_0_8px_rgba(134,151,247,0.5)]" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Drop PDF, Syllabus or Notes</h3>
              <p className="text-sm text-white/40 mb-6">Supported formats: PDF, DOCX, TXT, MD</p>
              <button className="bg-white/10 hover:bg-white/20 text-white text-sm font-medium py-2.5 px-6 rounded-full transition-colors">
                Select Files
              </button>
            </div>

            {/* Date Picker */}
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5">
              <label className="text-xs font-bold text-white/40 uppercase tracking-wider mb-3 block">Target Exam Date</label>
              <div className="flex items-center justify-between bg-black/50 border border-white/10 rounded-xl p-3.5">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#8697F7]" />
                  <span className="text-sm font-medium text-white">November 15, 2026</span>
                </div>
                <span className="text-xs text-white/40 bg-white/10 hover:bg-white/20 hover:text-white cursor-pointer transition-colors px-3 py-1.5 rounded-md font-medium">Edit</span>
              </div>
            </div>

            {/* CTA */}
            <button className="w-full py-4 rounded-xl bg-[#8697F7] text-black font-semibold text-sm hover:bg-[#8697F7]/90 hover:shadow-[0_0_20px_rgba(134,151,247,0.4)] transition-all active:scale-[0.98]">
              Generate Optimized Roadmap
            </button>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex flex-col gap-1">
                <span className="text-xs font-medium text-white/40">Confidence Score</span>
                <div className="flex items-end gap-2 mt-1">
                  <span className="text-3xl font-bold text-white leading-none">84%</span>
                  <span className="text-xs font-medium text-green-400 mb-1">+2%</span>
                </div>
              </div>
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex flex-col gap-1">
                <span className="text-xs font-medium text-white/40">Time Buffer</span>
                <div className="flex items-end gap-2 mt-1">
                  <span className="text-3xl font-bold text-white leading-none">4d</span>
                  <span className="text-xs font-medium text-white/60 mb-1">Safety</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (The AI Roadmap) */}
          <div className="col-span-12 lg:col-span-8 relative lg:pl-8 mt-8 lg:mt-0">
            <div className="relative">
              {/* Vertical Timeline Line */}
              <div className="absolute left-[19px] md:left-[23px] top-8 bottom-10 w-[2px] bg-gradient-to-b from-[#8697F7] via-white/10 to-transparent" />

              <div className="flex flex-col gap-10 relative z-10">
                
                {/* Module 1 (Ingestion) */}
                <div className="flex gap-6 relative">
                  <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-full bg-[#050505] border-2 border-[#8697F7] flex items-center justify-center z-10 shadow-[0_0_15px_rgba(134,151,247,0.4)]">
                    <CheckCircle2 className="w-5 h-5 text-[#8697F7]" />
                  </div>
                  <div className="flex flex-col pt-1">
                    <span className="text-xs font-bold text-[#8697F7] tracking-wider uppercase mb-1.5">Phase 1 • Completed</span>
                    <h3 className="text-xl font-bold text-white mb-2">Ingestion & Analysis</h3>
                    <p className="text-sm text-white/60 mb-5 leading-relaxed max-w-xl">
                      Architect has processed 42 pages of syllabus and lecture notes. Key concepts have been extracted and mapped to your timeline.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-white/5 border border-white/10 text-white/70 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" /> Foundational Theory
                      </span>
                      <span className="bg-white/5 border border-white/10 text-white/70 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5">
                        <Map className="w-3.5 h-3.5" /> Terminology Map
                      </span>
                    </div>
                  </div>
                </div>

                {/* Module 2 (Simulation Phase - Highlighted) */}
                <div className="flex gap-6 relative">
                  <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-full bg-[#050505] border-2 border-[#8697F7] flex items-center justify-center z-10 shadow-[0_0_20px_rgba(134,151,247,0.6)]">
                    <Target className="w-5 h-5 text-[#8697F7]" />
                  </div>
                  <div className="flex-1 pt-1">
                    <span className="text-xs font-bold text-[#8697F7] tracking-wider uppercase mb-1.5 drop-shadow-[0_0_8px_rgba(134,151,247,0.8)] block">Phase 2 • Current Focus</span>
                    
                    <div className="mt-3 bg-white/[0.05] border border-[#8697F7]/30 rounded-2xl p-6 md:p-8 relative overflow-hidden group">
                      {/* Bioluminescent Glow effect */}
                      <div className="absolute top-0 right-0 w-64 h-64 bg-[#8697F7]/15 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
                      
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-2 relative z-10">Simulation Phase</h3>
                      <p className="text-sm md:text-base text-white/60 mb-8 relative z-10 max-w-lg leading-relaxed">
                        Engage in active recall through generated mock scenarios. Architect will adapt difficulty based on your performance.
                      </p>
                      
                      <div className="relative z-10 bg-black/40 rounded-xl p-4 border border-white/5">
                        <div className="flex justify-between text-sm mb-3">
                          <span className="text-white/60 font-medium">Readiness: <span className="text-white">Moderate</span></span>
                          <span className="text-[#8697F7] font-bold drop-shadow-[0_0_5px_rgba(134,151,247,0.5)]">Target Score: 85%+</span>
                        </div>
                        <div className="h-2.5 bg-black/50 rounded-full overflow-hidden border border-white/5">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "65%" }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="h-full bg-[#8697F7] shadow-[0_0_10px_#8697F7]" 
                          />
                        </div>
                      </div>

                      <button className="mt-6 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold py-2.5 px-6 rounded-xl transition-colors border border-white/5 relative z-10 flex items-center gap-2">
                        Start Next Simulation
                      </button>
                    </div>
                  </div>
                </div>

                {/* Module 3 */}
                <div className="flex gap-6 relative opacity-50">
                  <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-full bg-[#050505] border-2 border-white/20 flex items-center justify-center z-10">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  </div>
                  <div className="flex flex-col pt-1">
                    <span className="text-xs font-bold text-white/40 tracking-wider uppercase mb-1.5">Phase 3 • Upcoming</span>
                    <h3 className="text-xl font-bold text-white/60 mb-2">Panic Mode Review</h3>
                    <p className="text-sm text-white/40 max-w-xl leading-relaxed">
                      High-intensity review of weak points identified during the simulation phase. Scheduled for 3 days before the exam.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Floating Chat Input (Bottom) */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 z-50 group">
        <div className="bg-[#0a0a0a]/60 backdrop-blur-2xl border border-white/10 rounded-full p-2 pl-6 flex items-center shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:bg-[#0a0a0a]/80 hover:border-white/20 hover:shadow-[0_15px_40px_rgba(134,151,247,0.15)] hover:-translate-y-1 focus-within:border-[#8697F7]/50 focus-within:bg-[#0a0a0a]/80 focus-within:shadow-[0_15px_40px_rgba(134,151,247,0.2)] focus-within:-translate-y-1 transition-all duration-500 ease-out relative">
          {/* Liquid glass inner highlight */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-full" />
          
          <span className="text-[#8697F7] font-bold text-sm mr-3 whitespace-nowrap hidden sm:block relative z-10">Ask Architect:</span>
          <input 
            type="text" 
            placeholder="'Should I adjust my test date?'..." 
            className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/40 text-sm font-medium relative z-10" 
          />
          <button className="w-10 h-10 shrink-0 rounded-full bg-[#8697F7] flex items-center justify-center text-black hover:bg-[#8697F7]/90 transition-all ml-2 shadow-[0_0_15px_rgba(134,151,247,0.4)] hover:shadow-[0_0_25px_rgba(134,151,247,0.6)] hover:scale-105 relative z-10">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
}

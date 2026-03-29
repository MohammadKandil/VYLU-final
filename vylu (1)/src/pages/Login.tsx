import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

const Logo = () => (
  <svg width="40" height="40" viewBox="0 0 120 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 15 H 30 C 45 15 50 30 50 50 L 50 85 H 40 L 40 55 C 40 45 35 35 20 35 H 10 V 15 Z" />
    <path d="M55 15 H 70 V 85 H 55 V 15 Z" />
    <path d="M110 85 H 90 C 75 85 70 70 70 50 L 70 15 H 80 L 80 45 C 80 55 85 65 100 65 H 110 V 85 Z" />
  </svg>
);

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "Jelly" && password === "JellyTest") {
      setIsLoading(true);
      setError("");
      // Simulate loading state
      setTimeout(() => {
        navigate("/app");
      }, 2500);
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center font-sans text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#8697F7]/10 rounded-full blur-[120px] pointer-events-none" />
      
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center z-10"
          >
            <div className="relative flex items-center justify-center w-24 h-24 mb-8">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-t-2 border-b-2 border-[#8697F7] opacity-50"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2 rounded-full border-l-2 border-r-2 border-white opacity-30"
              />
              <div className="text-white">
                <Logo />
              </div>
            </div>
            <motion.h2 
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="text-xl font-bold tracking-widest uppercase text-[#8697F7]"
            >
              Initializing Workspace
            </motion.h2>
            <p className="text-white/40 mt-2 text-sm">Loading your study plans and mock arenas...</p>
          </motion.div>
        ) : (
          <motion.div
            key="login"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md p-8 bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl z-10 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
          >
            <div className="flex flex-col items-center mb-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-white shadow-[0_0_20px_rgba(255,255,255,0.05)] mb-4">
                <Logo />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-black tracking-tighter text-white">VYLU</span>
              </div>
              <p className="text-white/40 text-sm mt-3">Sign in to access your dashboard</p>
            </div>

            <form onSubmit={handleLogin} className="flex flex-col gap-5">
              <div>
                <label className="text-xs font-bold text-white/40 uppercase tracking-wider mb-2 block">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#8697F7]/50 focus:ring-1 focus:ring-[#8697F7]/50 transition-all text-white placeholder:text-white/20"
                  placeholder="Enter your username"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold text-white/40 uppercase tracking-wider mb-2 block">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#8697F7]/50 focus:ring-1 focus:ring-[#8697F7]/50 transition-all text-white placeholder:text-white/20"
                  placeholder="••••••••"
                  required
                />
              </div>
              
              {error && (
                <p className="text-red-400 text-sm font-medium text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20">{error}</p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 mt-2 rounded-xl bg-[#8697F7] text-black font-bold text-sm hover:bg-[#8697F7]/90 hover:shadow-[0_0_20px_rgba(134,151,247,0.4)] transition-all active:scale-[0.98]"
              >
                Sign In
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import React, { useState, useRef, useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard,
  Map,
  FileText,
  Swords,
  AlertTriangle,
  BarChart2,
  Search,
  Bot,
  Bell,
  X,
} from "lucide-react";

const Logo = () => (
  <svg width="20" height="20" viewBox="0 0 120 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 15 H 30 C 45 15 50 30 50 50 L 50 85 H 40 L 40 55 C 40 45 35 35 20 35 H 10 V 15 Z" />
    <path d="M55 15 H 70 V 85 H 55 V 15 Z" />
    <path d="M110 85 H 90 C 75 85 70 70 70 50 L 70 15 H 80 L 80 45 C 80 55 85 65 100 65 H 110 V 85 Z" />
  </svg>
);

export default function Dashboard() {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close profile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] flex overflow-hidden font-sans text-white">
      {/* Sidebar (Left) */}
      <aside className="w-64 bg-black/40 border-r border-white/5 flex-col p-6 hidden md:flex z-20 shrink-0">
        <div className="flex items-center gap-3 mb-12">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-white shadow-[0_0_15px_rgba(255,255,255,0.05)] border border-white/10">
            <Logo />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-black text-xl tracking-tighter text-white">VYLU</span>
            <span className="text-[10px] font-bold text-[#8697F7] uppercase tracking-wider bg-[#8697F7]/10 px-1.5 py-0.5 rounded-md border border-[#8697F7]/20">Pro</span>
          </div>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          <NavItem to="/app/dashboard" icon={<LayoutDashboard size={18} />} label="Dashboard" />
          <NavItem to="/app/study-plan" icon={<Map size={18} />} label="Study Plan" />
          <NavItem to="/app/notes" icon={<FileText size={18} />} label="All Notes" />
          <NavItem to="/app/arenas" icon={<Swords size={18} />} label="Mock Arenas" />
          <NavItem to="/app/panic" icon={<AlertTriangle size={18} />} label="Panic Mode" />
          <NavItem to="/app/analytics" icon={<BarChart2 size={18} />} label="Analytics" />
        </nav>

        <div className="mt-auto pt-6 border-t border-white/5 relative" ref={profileMenuRef}>
          {profileOpen && (
            <div className="absolute bottom-full left-0 mb-4 w-full bg-[#0a0a0a] border border-white/10 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] overflow-hidden z-50 py-2">
              <button className="relative w-full text-left px-4 py-2.5 text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors group">
                <span className="group-hover:opacity-0 transition-opacity">Profile Settings</span>
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8697F7] text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">Coming Soon</span>
              </button>
              <button 
                onClick={() => {
                  setProfileOpen(false);
                  navigate('/app/billing');
                }}
                className="w-full text-left px-4 py-2.5 text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors"
              >
                Billing & Plan
              </button>
              <div className="h-px bg-white/10 w-full my-1"></div>
              <button 
                onClick={() => {
                  setProfileOpen(false);
                  setLogoutModalOpen(true);
                }}
                className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-white/5 transition-colors"
              >
                Log Out
              </button>
            </div>
          )}
          <button 
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-3 w-full hover:bg-white/5 p-2 -mx-2 rounded-xl transition-colors text-left"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Jelly" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-medium truncate">Jelly</span>
              <span className="text-xs text-white/40">Pro Plan</span>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content (Right) */}
      <main className="flex-1 flex flex-col relative h-screen overflow-hidden">
        {/* Top Bar */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-6 md:px-8 shrink-0 bg-[#050505]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-4 w-full max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Search notes, topics, or plans..."
                className="w-full bg-white/5 border border-white/5 rounded-full pl-10 pr-4 py-2 text-sm outline-none focus:border-[#8697F7]/50 focus:ring-1 focus:ring-[#8697F7]/50 transition-all text-white placeholder:text-white/40"
              />
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-4">
            <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors">
              <Bot size={18} />
            </button>
            <button 
              onClick={() => setNotificationsOpen(true)}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors relative"
            >
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-[#8697F7] rounded-full shadow-[0_0_5px_#8697F7]"></span>
            </button>
            {/* Mobile Profile Avatar */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10 md:hidden flex items-center justify-center overflow-hidden shrink-0 ml-2">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Jelly" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Dynamic Content Area */}
        <Outlet />

      </main>

      {/* Notification Sidebar */}
      <AnimatePresence>
        {notificationsOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNotificationsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            {/* Sidebar */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-80 bg-[#0a0a0a]/95 backdrop-blur-xl border-l border-white/10 shadow-2xl z-50 flex flex-col"
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">Notifications</h2>
                <button onClick={() => setNotificationsOpen(false)} className="text-white/60 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-lg">
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                  <Bell className="w-8 h-8 text-white/20" />
                </div>
                <p className="text-white/80 font-medium">No new notifications</p>
                <p className="text-sm text-white/40 mt-1">You're all caught up! Check back later.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {logoutModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLogoutModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, x: "-50%", y: "-50%" }}
              animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
              exit={{ opacity: 0, scale: 0.95, x: "-50%", y: "-50%" }}
              className="fixed top-1/2 left-1/2 w-full max-w-sm bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 shadow-2xl z-[70]"
            >
              <h3 className="text-xl font-bold text-white mb-2">Log Out</h3>
              <p className="text-white/60 text-sm mb-6">Are you sure you want to log out of your account?</p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setLogoutModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-white/5 text-white font-medium hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    setLogoutModalOpen(false);
                    navigate('/login');
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-red-500/20 text-red-400 font-medium hover:bg-red-500/30 border border-red-500/20 transition-colors"
                >
                  Log Out
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// Helper Component for Sidebar Nav Items
function NavItem({ icon, label, to }: { icon: React.ReactNode, label: string, to: string }) {
  return (
    <NavLink 
      to={to}
      className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        isActive 
          ? "bg-[#8697F7]/10 text-[#8697F7] font-semibold" 
          : "text-white/60 hover:bg-white/5 hover:text-white font-medium"
      }`}
    >
      {icon}
      <span className="text-sm">{label}</span>
    </NavLink>
  );
}

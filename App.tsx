
import React, { useState } from 'react';
import Game from './components/Game';
import { MobileJoystick } from './components/Joystick';
import { Moon, Sun, Trophy, Navigation, Volume2, VolumeX, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [isNight, setIsNight] = useState(false);
  const [isSoundOn, setIsSoundOn] = useState(true);
  const [stats, setStats] = useState({ score: 0, location: 'Pannal', hp: 100 });
  const [achievements, setAchievements] = useState<string[]>([]);
  const [showAchievement, setShowAchievement] = useState<string | null>(null);
  
  const handleAchievement = (title: string) => {
    if (!achievements.includes(title)) {
      setAchievements(prev => [...prev, title]);
      setShowAchievement(title);
      setTimeout(() => setShowAchievement(null), 4000);
    }
  };

  return (
    <div className={`relative w-full h-dvh overflow-hidden transition-colors duration-1000 ${isNight ? 'bg-slate-900' : 'bg-emerald-50'}`}>
      
      {/* --- LAYER 1: GAME MAP (Full View Background) --- */}
      <div className="absolute inset-0 z-0">
        <Game 
          isNight={isNight} 
          isSoundOn={isSoundOn}
          onUpdateStats={setStats} 
          onAchievement={handleAchievement}
        />
      </div>

      {/* --- LAYER 2: HUD OVERLAY --- */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between">
        
        {/* TOP SECTION: Title & Score */}
        <div className="w-full pt-6 pb-12 flex flex-col items-center bg-gradient-to-b from-black/40 to-transparent z-20">
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex flex-col items-center gap-2"
          >
            {/* Game Title */}
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-[0.1em] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70 drop-shadow-2xl filter" style={{ textShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>
              Namma Pannal
            </h1>

            {/* Score Badge */}
            <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/10 shadow-2xl">
              <Trophy size={18} className="text-yellow-400" />
              <span className="text-yellow-400 font-mono font-bold text-2xl tracking-widest">
                {stats.score.toString().padStart(5, '0')}
              </span>
            </div>
          </motion.div>
        </div>

        {/* LEFT SIDEBAR: Controls & Status (Floating) */}
        <div className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 flex flex-col gap-3 pointer-events-auto w-52 md:w-64">
          
          {/* Status Card */}
          <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl text-white">
            
            {/* Location Display */}
            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-white/10">
              <div className={`p-3 rounded-xl shadow-inner ${isNight ? 'bg-blue-500/20 text-blue-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                <Navigation size={24} />
              </div>
              <div className="overflow-hidden">
                <p className="text-[10px] font-bold uppercase tracking-wider opacity-60 mb-0.5">Current Zone</p>
                <p className="font-bold text-lg truncate leading-tight">{stats.location}</p>
              </div>
            </div>

            {/* Health Bar */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                    <Activity size={14} className="text-red-400" />
                    <p className="text-[10px] font-bold uppercase tracking-wider opacity-60">Hull Integrity</p>
                </div>
                <p className={`text-xs font-bold ${stats.hp < 30 ? 'text-red-500 animate-pulse' : 'text-white'}`}>{stats.hp}%</p>
              </div>
              <div className="w-full h-3 bg-black/40 rounded-full overflow-hidden border border-white/5 box-border">
                <motion.div 
                  className={`h-full ${stats.hp < 30 ? 'bg-red-500' : 'bg-gradient-to-r from-emerald-400 to-cyan-400'}`}
                  initial={{ width: '100%' }}
                  animate={{ width: `${stats.hp}%` }}
                  transition={{ type: 'spring', stiffness: 50, damping: 15 }}
                />
              </div>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => setIsSoundOn(!isSoundOn)}
              className="h-14 rounded-2xl bg-slate-900/80 backdrop-blur-xl border border-white/10 hover:bg-white/10 active:scale-95 transition-all flex flex-col items-center justify-center text-white shadow-lg group"
              aria-label="Toggle Sound"
            >
              {isSoundOn ? <Volume2 size={22} className="group-hover:text-emerald-400 transition-colors" /> : <VolumeX size={22} className="opacity-50" />}
              <span className="text-[10px] font-bold uppercase mt-1 opacity-50 group-hover:opacity-100 transition-opacity">Sound</span>
            </button>

            <button 
              onClick={() => setIsNight(!isNight)}
              className="h-14 rounded-2xl bg-slate-900/80 backdrop-blur-xl border border-white/10 hover:bg-white/10 active:scale-95 transition-all flex flex-col items-center justify-center text-white shadow-lg group"
              aria-label="Toggle Theme"
            >
              {isNight ? <Sun size={22} className="text-yellow-400" /> : <Moon size={22} className="group-hover:text-blue-400 transition-colors" />}
              <span className="text-[10px] font-bold uppercase mt-1 opacity-50 group-hover:opacity-100 transition-opacity">Mode</span>
            </button>
          </div>

        </div>
      </div>

      {/* --- Mobile Joystick (Bottom Right) --- */}
      <div className="absolute bottom-12 right-8 z-50 md:hidden">
        <MobileJoystick 
          onMove={(x, y) => window.handleJoystickMove && window.handleJoystickMove(x, y)}
          onStop={() => window.handleJoystickStop && window.handleJoystickStop()}
        />
      </div>

      {/* --- Achievement Toast --- */}
      <AnimatePresence>
        {showAchievement && (
          <motion.div 
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            className="absolute bottom-8 left-1/2 md:left-auto md:right-8 transform -translate-x-1/2 md:translate-x-0 z-50 pointer-events-none"
          >
            <div className="flex items-center gap-4 bg-gradient-to-r from-yellow-500 to-orange-600 text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/20">
              <div className="bg-white/20 p-2 rounded-full">
                <Trophy size={24} className="text-white" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-yellow-100 tracking-wider">Unlocked</p>
                <p className="font-bold text-lg leading-none">{showAchievement}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- PC Controls Hint --- */}
      <div className="absolute bottom-4 left-4 z-0 opacity-30 hidden md:block pointer-events-none">
        <div className="bg-black/40 text-white px-4 py-2 rounded-lg text-xs font-mono backdrop-blur-sm">
          WASD / ARROWS to Move
        </div>
      </div>

    </div>
  );
}

export default App;
    
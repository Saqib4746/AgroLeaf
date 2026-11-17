import React, { useState, useEffect } from 'react';
import { Sun, Moon, Sparkles } from 'lucide-react';

export const FloatingThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    // Check localStorage or system preference
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('agroleaf_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('agroleaf_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('agroleaf_theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex items-center group">
      {/* Floating Tooltip Label (Expands on Hover) */}
      <div
        className={`hidden sm:flex items-center space-x-1.5 px-3 py-1.5 mr-2 rounded-xl text-xs font-bold transition-all duration-300 pointer-events-none shadow-md ${
          isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        } ${
          isDark
            ? 'bg-slate-800/95 text-emerald-300 border border-slate-700'
            : 'bg-white/95 text-forest-800 border border-gray-200'
        }`}
      >
        <Sparkles className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
        <span>{isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}</span>
      </div>

      {/* Floating Action Button */}
      <button
        type="button"
        onClick={toggleTheme}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Toggle Theme"
        className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-xl hover:scale-110 active:scale-95 border-2 ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-forest-950 to-slate-950 border-emerald-500/50 text-amber-300 shadow-[0_0_25px_rgba(16,185,129,0.25)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)]'
            : 'bg-gradient-to-br from-white via-amber-50 to-orange-50 border-amber-300 text-amber-600 shadow-[0_4px_20px_rgba(245,158,11,0.2)] hover:shadow-[0_6px_25px_rgba(245,158,11,0.35)]'
        }`}
      >
        {/* Animated Background Ring */}
        <span
          className={`absolute inset-0 rounded-2xl transition-opacity duration-500 pointer-events-none ${
            isDark ? 'opacity-20 bg-emerald-400 blur-sm' : 'opacity-20 bg-amber-400 blur-sm'
          }`}
        />

        {/* Animated Icons with 360 Spin Transition */}
        <div className="relative w-6 h-6 flex items-center justify-center">
          {/* Moon Icon for Dark Theme */}
          <Moon
            className={`absolute w-6 h-6 transition-all duration-500 transform ${
              isDark
                ? 'rotate-0 scale-100 opacity-100 text-emerald-400'
                : 'rotate-90 scale-0 opacity-0 text-slate-400'
            }`}
          />

          {/* Sun Icon for Light Theme */}
          <Sun
            className={`absolute w-6 h-6 transition-all duration-500 transform ${
              isDark
                ? '-rotate-90 scale-0 opacity-0 text-amber-400'
                : 'rotate-0 scale-100 opacity-100 text-amber-500'
            }`}
          />
        </div>

        {/* Little Ambient Star/Pill Tag */}
        <span
          className={`absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-900 transition-colors duration-300 ${
            isDark ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
          }`}
        />
      </button>
    </div>
  );
};

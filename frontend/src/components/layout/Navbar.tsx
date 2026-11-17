import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Sprout, 
  ScanLine, 
  BookOpen, 
  ClipboardList, 
  History, 
  BarChart3, 
  Cpu, 
  ExternalLink 
} from 'lucide-react';

interface NavbarProps {
  useBackendApi: boolean;
  setUseBackendApi: (val: boolean) => void;
  isModelReady: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  useBackendApi,
  setUseBackendApi,
  isModelReady,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollYRef = useRef(0);
  const location = useLocation();

  const navItems = [
    { label: 'Leaf Scanner', path: '/scan', icon: ScanLine },
    { label: 'Health Library', path: '/library', icon: BookOpen },
    { label: 'Field Assessment', path: '/field-assessment', icon: ClipboardList },
    { label: 'Scan History', path: '/history', icon: History },
    { label: 'Model Metrics', path: '/evaluation', icon: BarChart3 },
  ];

  const isActive = (p: string) => location.pathname === p;

  // Smart Auto-Hide on Scroll Down, Show on Scroll Up (Facebook/Instagram Style)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Ignore overscroll bounce on mobile devices
      if (currentScrollY < 0) return;

      // Always show when near the very top of the page
      if (currentScrollY <= 25) {
        setIsVisible(true);
        lastScrollYRef.current = currentScrollY;
        return;
      }

      const diff = currentScrollY - lastScrollYRef.current;

      // Scrolling DOWN -> Hide smoothly
      if (diff > 8) {
        setIsVisible(false);
      }
      // Scrolling UP -> Reappear smoothly
      else if (diff < -8) {
        setIsVisible(true);
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 dark:bg-[#080f0a]/95 backdrop-blur-md border-b border-forest-100 dark:border-forest-900/60 transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0 shadow-sm' : '-translate-y-full shadow-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Main Row: Logo, Desktop Navigation & Action Buttons */}
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center space-x-2.5 sm:space-x-3 group shrink-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-forest-700 flex items-center justify-center text-white shadow-md shadow-forest-700/20 group-hover:scale-105 transition-transform duration-200">
              <Sprout className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-300" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-base sm:text-xl tracking-tight text-gray-900 dark:text-white">AgroLeaf</span>
                <span className="bg-forest-100 dark:bg-forest-900/70 text-forest-800 dark:text-emerald-300 text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded border border-forest-200 dark:border-forest-700">AI</span>
              </div>
              <p className="text-[9px] sm:text-[10px] text-gray-500 dark:text-gray-400 font-medium tracking-wide uppercase">Crop Health & Pest Detection</p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-xs lg:text-sm font-semibold transition-all duration-150 ${
                    active
                      ? 'bg-forest-50 dark:bg-forest-950/80 text-forest-800 dark:text-emerald-300 shadow-xs border border-forest-200/80 dark:border-forest-800 font-bold'
                      : 'text-gray-600 dark:text-gray-300 hover:text-forest-700 dark:hover:text-emerald-400 hover:bg-gray-50 dark:hover:bg-slate-900/70'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-forest-700 dark:text-emerald-400' : 'text-gray-400 dark:text-gray-500'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: NanStack Logo, Engine Badge & Scan CTA */}
          <div className="flex items-center space-x-2.5 sm:space-x-4">
            {/* Clickable NanStack Logo */}
            <a
              href="https://www.nanstack.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center hover:opacity-90 transition-opacity group"
              title="Developed by NanStack (www.nanstack.tech)"
            >
              <img
                src="/nanstack-logo.png"
                alt="NanStack"
                className="h-7 sm:h-9 w-auto object-contain group-hover:scale-105 transition-transform duration-200"
              />
            </a>

            {/* Engine Status Pill (Desktop only) */}
            <div 
              title={useBackendApi ? 'Inference via Python FastAPI Server' : 'Inference running locally in-browser via WebAssembly'}
              className="hidden lg:flex items-center space-x-2 px-2.5 py-1 rounded-full text-xs font-medium border bg-emerald-50 dark:bg-emerald-950/40 text-forest-800 dark:text-emerald-300 border-forest-200 dark:border-forest-800"
            >
              <Cpu className="w-3.5 h-3.5 text-forest-600 dark:text-emerald-400 animate-pulse" />
              <span>{useBackendApi ? 'API Server' : 'Browser WASM'}</span>
              <span className={`w-2 h-2 rounded-full ${isModelReady ? 'bg-emerald-500' : 'bg-amber-400'}`} />
            </div>

            {/* Scan Leaf CTA Button */}
            <Link
              to="/scan"
              className="bg-forest-700 hover:bg-forest-800 text-white font-extrabold text-xs sm:text-sm px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl shadow-xs hover:shadow transition-all flex items-center space-x-1.5"
            >
              <ScanLine className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Scan Leaf</span>
            </Link>
          </div>
        </div>

        {/* Mobile View: Direct Nav Strip (No hamburger menu - visible directly like Web View & Facebook) */}
        <div className="md:hidden border-t border-gray-100 dark:border-forest-950/80 py-1.5 overflow-x-auto no-scrollbar flex items-center space-x-1.5 px-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                  active
                    ? 'bg-forest-700 text-white shadow-xs font-bold'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white bg-gray-50 dark:bg-slate-900/90 border border-gray-200/60 dark:border-slate-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-emerald-300' : 'text-gray-500 dark:text-gray-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
};

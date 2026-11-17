import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Sprout, 
  ScanLine, 
  BookOpen, 
  ClipboardList, 
  History, 
  BarChart3, 
  Cpu, 
  Menu, 
  X,
  ShieldCheck,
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: 'Leaf Scanner', path: '/scan', icon: ScanLine },
    { label: 'Health Library', path: '/library', icon: BookOpen },
    { label: 'Field Assessment', path: '/field-assessment', icon: ClipboardList },
    { label: 'Scan History', path: '/history', icon: History },
    { label: 'Model Metrics', path: '/evaluation', icon: BarChart3 },
  ];

  const isActive = (p: string) => location.pathname === p;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-forest-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-forest-700 flex items-center justify-center text-white shadow-md shadow-forest-700/20 group-hover:scale-105 transition-transform duration-200">
              <Sprout className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-xl tracking-tight text-gray-900">AgroLeaf</span>
                <span className="bg-forest-100 text-forest-800 text-xs font-bold px-1.5 py-0.5 rounded border border-forest-200">AI</span>
              </div>
              <p className="text-[10px] text-gray-500 font-medium tracking-wide uppercase">Crop Health & Pest Detection</p>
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
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
                    active
                      ? 'bg-forest-50 text-forest-800 shadow-sm border border-forest-200/80'
                      : 'text-gray-600 hover:text-forest-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-forest-700' : 'text-gray-400'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Engine Badge & Settings */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Developed by NanStack Link */}
            <a
              href="https://www.nanstack.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-50 hover:bg-forest-50 text-gray-700 hover:text-forest-800 border border-gray-200 transition"
              title="Developed by NanStack (www.nanstack.tech)"
            >
              <span className="text-gray-400 font-normal text-[11px]">by</span>
              <span className="font-bold text-forest-700">NanStack</span>
              <ExternalLink className="w-3 h-3 text-forest-600" />
            </a>

            {/* Engine Status Pill */}
            <div 
              title={useBackendApi ? 'Inference via Python FastAPI Server' : 'Inference running locally in-browser via WebAssembly'}
              className="flex items-center space-x-2 px-2.5 py-1 rounded-full text-xs font-medium border bg-emerald-50 text-forest-800 border-forest-200"
            >
              <Cpu className="w-3.5 h-3.5 text-forest-600 animate-pulse" />
              <span>{useBackendApi ? 'API Server' : 'Browser WASM'}</span>
              <span className={`w-2 h-2 rounded-full ${isModelReady ? 'bg-emerald-500' : 'bg-amber-400'}`} />
            </div>

            <Link
              to="/scan"
              className="bg-forest-700 hover:bg-forest-800 text-white font-semibold text-sm px-4 py-2 rounded-lg shadow-sm hover:shadow transition-all flex items-center space-x-2"
            >
              <ScanLine className="w-4 h-4" />
              <span>Scan Leaf</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-gray-200 bg-white px-4 pt-2 pb-4 space-y-1 shadow-lg">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-base font-semibold ${
                  active
                    ? 'bg-forest-50 text-forest-800 border border-forest-200'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-forest-700' : 'text-gray-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs text-gray-500 font-medium flex items-center space-x-1">
              <ShieldCheck className="w-4 h-4 text-forest-600" />
              <span>Real 17-Class Model (92.35% Acc)</span>
            </span>
            <div className="text-xs font-semibold text-forest-700 bg-forest-50 px-2 py-0.5 rounded border border-forest-200">
              {useBackendApi ? 'API Mode' : 'WASM Active'}
            </div>
          </div>
          <div className="pt-2">
            <a
              href="https://www.nanstack.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2 rounded-lg text-xs font-bold text-gray-700 hover:text-forest-800 bg-gray-50 hover:bg-forest-50 border border-gray-100 transition"
            >
              <span className="flex items-center space-x-1.5">
                <span className="text-gray-400 font-normal">Developed by</span>
                <span className="text-forest-700 font-extrabold">NanStack</span>
              </span>
              <span className="text-[11px] text-gray-400 font-normal flex items-center gap-1">
                <span>www.nanstack.tech</span>
                <ExternalLink className="w-3 h-3 text-forest-600" />
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

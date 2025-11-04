import { useState } from 'react';
import { Shield, Menu, X } from 'lucide-react';
import { Button } from './ui/button';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pages = [
    { id: 'home', label: 'HOME' },
    { id: 'analyze', label: 'ANALYZE CODE' },
    { id: 'about', label: 'ABOUT' },
    { id: 'history', label: 'HISTORY' },
    { id: 'login', label: 'LOGIN' },
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-[#2196F3] text-white shadow-md fixed top-0 left-0 right-0 z-50" role="navigation" aria-label="Main navigation">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Brand */}
          <button 
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2 hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#2196F3] rounded"
            aria-label="VulnDetect Home"
          >
            <Shield className="h-6 w-6" aria-hidden="true" />
            <span className="font-semibold">VulnDetect</span>
          </button>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {pages.map((page) => (
              <button
                key={page.id}
                onClick={() => handleNavigate(page.id)}
                className={`px-4 py-2 text-sm transition-all rounded hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#2196F3] ${
                  currentPage === page.id ? 'border-b-2 border-white' : ''
                }`}
                aria-current={currentPage === page.id ? 'page' : undefined}
              >
                {page.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-white/10 rounded focus:outline-none focus:ring-2 focus:ring-white"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-white/20">
            {pages.map((page) => (
              <button
                key={page.id}
                onClick={() => handleNavigate(page.id)}
                className={`block w-full text-left px-4 py-2 text-sm rounded hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-white ${
                  currentPage === page.id ? 'bg-white/20' : ''
                }`}
                aria-current={currentPage === page.id ? 'page' : undefined}
              >
                {page.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

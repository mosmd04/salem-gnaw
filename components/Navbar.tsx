import React, { useState, useEffect, useRef } from 'react';
import type { Page } from '../App';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const NavItem: React.FC<{
  page: Page;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  children: React.ReactNode;
}> = ({ page, currentPage, setCurrentPage, children }) => {
  const isActive = currentPage === page;
  return (
    <button
      onClick={() => setCurrentPage(page)}
      className={`px-4 py-2 text-sm md:text-base font-bold transition-all duration-300 rounded-md ${
        isActive
          ? 'bg-green-500 text-slate-900 shadow-lg'
          : 'text-slate-300 hover:bg-slate-700 hover:text-white'
      }`}
    >
      {children}
    </button>
  );
};

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const handleSubMenuClick = (hash: string) => {
    setCurrentPage('processors');
    // Use a short delay to ensure the page has rendered before scrolling
    setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, 100);
    setDropdownOpen(false);
  };


  return (
    <header className="bg-slate-800/50 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-black/20">
      <nav className="container mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center text-green-400 font-bold text-xs text-center">
            <img src="/e.jpeg"/>
           </div>
          <h1 className="hidden sm:block text-xl font-extrabold text-white">
            معمارية الحاسوب
          </h1>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <NavItem page="home" currentPage={currentPage} setCurrentPage={setCurrentPage}>
            المقدمة
          </NavItem>
          <NavItem page="components" currentPage={currentPage} setCurrentPage={setCurrentPage}>
            المكونات
          </NavItem>
          <NavItem page="cycle" currentPage={currentPage} setCurrentPage={setCurrentPage}>
            دورة التنفيذ
          </NavItem>
          
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!isDropdownOpen)}
              className={`px-4 py-2 text-sm md:text-base font-bold transition-all duration-300 rounded-md flex items-center gap-1 ${
                currentPage === 'processors'
                  ? 'bg-green-500 text-slate-900 shadow-lg'
                  : 'text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              التطور
              <svg className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-slate-800 rounded-md shadow-xl py-1 z-50 border border-slate-700 animate-fade-in-fast">
                <a onClick={() => handleSubMenuClick('intel')} className="cursor-pointer block px-4 py-2 text-sm text-slate-300 hover:bg-green-500 hover:text-slate-900 transition-colors duration-200">Intel</a>
                <a onClick={() => handleSubMenuClick('amd')} className="cursor-pointer block px-4 py-2 text-sm text-slate-300 hover:bg-green-500 hover:text-slate-900 transition-colors duration-200">AMD</a>
                <a onClick={() => handleSubMenuClick('apple')} className="cursor-pointer block px-4 py-2 text-sm text-slate-300 hover:bg-green-500 hover:text-slate-900 transition-colors duration-200">Apple Silicon</a>
              </div>
            )}
          </div>

        </div>
      </nav>
    </header>
  );
};

// Add fade-in animation for dropdown
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fadeInFast {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in-fast {
    animation: fadeInFast 0.2s ease-out forwards;
  }
`;
document.head.appendChild(style);


export default Navbar;
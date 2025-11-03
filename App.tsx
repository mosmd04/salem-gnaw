import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import ComponentsPage from './components/ComponentsPage';
import InstructionCyclePage from './components/InstructionCyclePage';
import ProcessorsPage from './components/ProcessorsPage';
import Footer from './components/Footer';

export type Page = 'home' | 'components' | 'cycle' | 'processors';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'components':
        return <ComponentsPage />;
      case 'cycle':
        return <InstructionCyclePage />;
      case 'processors':
        return <ProcessorsPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  if (showIntro) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-900 text-white animate-fade-out">
        <div className="text-center animate-pulse">
          <h1 className="text-4xl md:text-6xl font-extrabold text-green-400">رحلة داخل معمارية الحاسوب</h1>
          <p className="mt-4 text-xl text-slate-300">يتم الآن تحميل عالم الحوسبة...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 min-h-screen text-slate-200">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900/40 opacity-50 z-0"></div>
      <div className="relative z-10">
        <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className="container mx-auto px-4 py-8">
          <div key={currentPage} className="animate-page-enter">
            {renderPage()}
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

// Add fade-out animation to tailwind config or a style tag
// For simplicity, adding it here. In a real project, this would be in tailwind.config.js
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fadeOut {
    to {
      opacity: 0;
      visibility: hidden;
    }
  }
  .animate-fade-out {
    animation: fadeOut 0.5s ease-out 2s forwards;
  }
  @keyframes page-enter {
    from { 
      opacity: 0; 
      transform: translateY(15px); 
    }
    to { 
      opacity: 1; 
      transform: translateY(0); 
    }
  }
  .animate-page-enter {
    animation: page-enter 0.6s ease-out forwards;
  }
`;
document.head.appendChild(style);


export default App;

import React, { useState, useEffect } from 'react';
import { AppTab, Theme } from './types';
import Sidebar from './components/Sidebar';
import Overview from './components/Overview';
import Projects from './components/Projects';
import Experience from './components/Experience';
import CareerAI from './components/CareerAI';
import Contact from './components/Contact';
import { Menu, X, Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = ({ theme }: { theme: Theme }) => (
  <footer className="mt-24 pt-12 pb-12 border-t border-theme transition-all duration-1000">
    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center text-[10px] font-bold text-white shadow-sm">MG</div>
        <p className="text-xs font-black uppercase tracking-widest text-theme-main">Manu Goswami &copy; 2025</p>
      </div>
      <div className="flex items-center gap-6">
        <a href="https://github.com/m0nu2o" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-indigo-600 text-theme-main"><Github size={16} /></a>
        <a href="https://www.linkedin.com/in/monu-goswami-333789357" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-indigo-600 text-theme-main"><Linkedin size={16} /></a>
        <a href="mailto:7973monugoswami@gmail.com" className="transition-colors hover:text-indigo-600 text-theme-main"><Mail size={16} /></a>
      </div>
      <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-theme-main">
        <span>Built with</span>
        <Heart size={10} className="text-rose-600 fill-rose-600" />
        <span className="text-theme-main">on Salesforce Tech</span>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.OVERVIEW);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('portfolio-theme') as Theme;
    return saved || Theme.DARK;
  });

  useEffect(() => {
    setIsLoaded(true);
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // Maintain Tailwind's dark class for legacy compatibility where needed
    if (currentTheme === Theme.DARK || currentTheme === Theme.MIDNIGHT || currentTheme === Theme.EMERALD) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    localStorage.setItem('portfolio-theme', currentTheme);

    const main = document.getElementById('main-content');
    const handleScroll = () => {
      if (!main) return;
      const winScroll = main.scrollTop;
      const height = main.scrollHeight - main.clientHeight;
      const scrolled = (winScroll / height) * 100;
      const bar = document.getElementById('scroll-progress');
      if (bar) bar.style.width = scrolled + "%";
    };

    main?.addEventListener('scroll', handleScroll);
    return () => main?.removeEventListener('scroll', handleScroll);
  }, [currentTheme]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  const handleTabChange = (tab: AppTab) => {
    setActiveTab(tab);
    closeSidebar();
    const mainElement = document.getElementById('main-content');
    if (mainElement) mainElement.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-theme-main text-theme-main relative transition-all duration-1000 ease-in-out">
      {/* Background Decor - Fluid Blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-grid transition-opacity duration-1000"></div>
        <div className="absolute top-[-5%] left-[-5%] w-[45%] h-[45%] bg-indigo-600/5 blur-[180px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[5%] right-[-5%] w-[45%] h-[45%] bg-purple-600/5 blur-[180px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-theme-card backdrop-blur-xl border-b border-theme z-40 flex items-center justify-between px-6 transition-all duration-700">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-black text-sm text-white shadow-lg shadow-indigo-600/20">MG</div>
           <span className="font-black text-sm tracking-tight uppercase text-theme-main">Manu Goswami</span>
        </div>
        <button onClick={toggleSidebar} className="p-2 rounded-xl text-theme-main hover:bg-white/10 transition-all duration-300">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={handleTabChange} 
        isOpen={isSidebarOpen} 
        onClose={closeSidebar}
        currentTheme={currentTheme}
        onThemeChange={setCurrentTheme}
      />
      
      <main id="main-content" className="flex-1 overflow-y-auto p-4 md:p-12 pt-24 md:pt-12 relative z-10 scroll-smooth">
        <div className={`max-w-6xl mx-auto transition-all duration-1000 transform ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {activeTab === AppTab.OVERVIEW && <Overview onTabChange={handleTabChange} />}
          {activeTab === AppTab.PROJECTS && <Projects />}
          {activeTab === AppTab.EXPERIENCE && <Experience />}
          {activeTab === AppTab.AI_ASSISTANT && <CareerAI />}
          {activeTab === AppTab.CONTACT && <Contact />}
          
          <Footer theme={currentTheme} />
        </div>
      </main>

      {/* Backdrop for mobile */}
      {isSidebarOpen && (
        <div className="md:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-700" onClick={closeSidebar}></div>
      )}
      
      {/* Noise Texture */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] contrast-125 brightness-125 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] transition-opacity duration-1000"></div>
    </div>
  );
};

export default App;

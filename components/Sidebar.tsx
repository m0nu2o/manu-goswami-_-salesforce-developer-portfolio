
import React, { useState, useEffect } from 'react';
import { AppTab, Theme } from '../types';
import { LayoutDashboard, Code2, UserCircle, MessageSquare, Mail, Github, Linkedin, X, Palette, Sun, Moon, Zap, Leaf, Sunset, RefreshCw, CheckCircle2 } from 'lucide-react';

interface SidebarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  isOpen: boolean;
  onClose: () => void;
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, onClose, currentTheme, onThemeChange }) => {
  const [gitUser, setGitUser] = useState<any>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const menuItems = [
    { id: AppTab.OVERVIEW, label: 'Overview', icon: LayoutDashboard },
    { id: AppTab.PROJECTS, label: 'Projects', icon: Code2 },
    { id: AppTab.EXPERIENCE, label: 'Resume', icon: UserCircle },
    { id: AppTab.AI_ASSISTANT, label: 'AI Assistant', icon: MessageSquare },
    { id: AppTab.CONTACT, label: 'Contact Me', icon: Mail },
  ];

  const themes = [
    { id: Theme.LIGHT, label: 'Light', icon: Sun, color: 'bg-white border-slate-300' },
    { id: Theme.DARK, label: 'Dark', icon: Moon, color: 'bg-slate-800 border-slate-700' },
    { id: Theme.MIDNIGHT, label: 'OLED', icon: Zap, color: 'bg-black border-slate-800' },
    { id: Theme.EMERALD, label: 'Forest', icon: Leaf, color: 'bg-emerald-900 border-emerald-800' },
    { id: Theme.SUNSET, label: 'Warm', icon: Sunset, color: 'bg-amber-100 border-amber-200' },
  ];

  const fetchGitUser = async () => {
    setIsSyncing(true);
    try {
      const res = await fetch('https://api.github.com/users/m0nu2o');
      if (res.ok) {
        const data = await res.json();
        setGitUser(data);
      }
    } catch (e) {
      console.error("GitHub fetch failed");
    } finally {
      setTimeout(() => setIsSyncing(false), 8000);
    }
  };

  useEffect(() => {
    fetchGitUser();
  }, []);

  return (
    <aside className={`
      fixed md:relative inset-y-0 left-0 w-72 bg-theme-card backdrop-blur-3xl border-r border-theme p-6 h-full z-50 transition-all duration-700 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
    `}>
      <div className="flex items-center justify-between mb-10 px-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30 transition-transform duration-500 hover:scale-110">
            <span className="text-white font-bold text-lg">MG</span>
          </div>
          <div>
            <h1 className="text-sm font-black tracking-tight text-theme-main">Manu Goswami</h1>
            <p className="text-[10px] font-black uppercase tracking-widest text-theme-muted">Salesforce Dev</p>
          </div>
        </div>
        <button onClick={onClose} className="md:hidden text-theme-muted hover:text-indigo-500 transition-colors duration-300">
          <X size={20} />
        </button>
      </div>

      <nav className="space-y-2 mb-8">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-500 group border ${
              activeTab === item.id
                ? `bg-indigo-600 border-indigo-700 shadow-md shadow-indigo-600/20 text-white`
                : `border-transparent text-theme-main hover:bg-indigo-600/10 hover:text-indigo-600`
            }`}
          >
            <item.icon 
              size={18} 
              className={`transition-colors duration-500 ${activeTab === item.id ? 'text-white' : 'text-theme-muted group-hover:text-indigo-600'}`} 
            />
            <span className="font-black text-sm tracking-tight">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-theme space-y-6 overflow-y-auto max-h-[40vh] no-scrollbar">
        {/* GitHub Integrated Profile */}
        <div className="bg-slate-900/40 border border-indigo-500/20 rounded-2xl p-4 group relative overflow-hidden transition-all hover:bg-slate-900/60">
           <div className="flex items-center gap-3 relative z-10">
              <div className="relative">
                <img 
                  src={gitUser?.avatar_url || "https://github.com/m0nu2o.png"} 
                  className="w-10 h-10 rounded-lg border border-white/10"
                  alt="Avatar"
                />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full"></div>
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-[10px] font-black uppercase text-indigo-400 tracking-widest truncate">@{gitUser?.login || 'm0nu2o'}</p>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-black text-white">GitHub Connected</span>
                  {isSyncing && <RefreshCw size={10} className="animate-spin text-indigo-400" />}
                </div>
              </div>
           </div>
           
           <div className="mt-4 flex items-center justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
              <div className="flex flex-col">
                 <span className="text-white">{gitUser?.public_repos || 0}</span>
                 <span>Repos</span>
              </div>
              <div className="flex flex-col items-center">
                 <span className="text-white">{gitUser?.followers || 0}</span>
                 <span>Fans</span>
              </div>
              <button 
                onClick={fetchGitUser}
                className="w-8 h-8 flex items-center justify-center hover:bg-white/5 rounded-lg transition-colors"
                title="Refresh GitHub Sync"
              >
                <RefreshCw size={12} className={isSyncing ? "animate-spin" : ""} />
              </button>
           </div>
        </div>

        {/* Theme Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <Palette size={14} className="text-indigo-600" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-theme-muted">Display Mode</span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => onThemeChange(t.id)}
                title={t.label}
                className={`w-full aspect-square rounded-lg flex items-center justify-center border-2 transition-all ${t.color} ${
                  currentTheme === t.id ? 'border-indigo-600 ring-2 ring-indigo-600/20 scale-110' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <t.icon size={14} className={currentTheme === t.id ? 'text-indigo-600' : 'text-slate-500'} />
              </button>
            ))}
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-between gap-2 px-1 pb-4">
          {[
            { icon: Github, href: "https://github.com/m0nu2o", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/monu-goswami-333789357", label: "LinkedIn" },
            { icon: Mail, href: "mailto:7973monugoswami@gmail.com", label: "Email" }
          ].map((social, i) => (
            <a 
              key={i}
              href={social.href}
              target={social.href.startsWith('mailto') ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center transition-all duration-500 rounded-xl text-theme-muted hover:text-white hover:bg-indigo-600 shadow-sm"
              title={social.label}
            >
              <social.icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;


import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Code2, Cpu, Globe, GraduationCap, Laptop, Sparkles, Download, Github, GitBranch, Terminal, ExternalLink, Activity } from 'lucide-react';
import { Skill, AppTab } from '../types';

interface OverviewProps {
  onTabChange: (tab: AppTab) => void;
}

const Overview: React.FC<OverviewProps> = ({ onTabChange }) => {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [githubStats, setGithubStats] = useState({ repos: 5, followers: 0, loading: true, list: [] });
  const roles = ["Salesforce Architect", "Apex Specialist", "LWC Expert", "UI/UX Innovator"];
  
  const skills: Skill[] = [
    { name: 'APEX Development', level: 95, color: 'from-indigo-600 to-indigo-400' },
    { name: 'Lightning Web Components', level: 92, color: 'from-blue-600 to-cyan-400' },
    { name: 'Experience Cloud', level: 90, color: 'from-sky-600 to-blue-400' },
    { name: 'SOQL & SOSL', level: 88, color: 'from-slate-600 to-slate-400' },
    { name: 'Salesforce Admin', level: 94, color: 'from-emerald-600 to-teal-400' },
  ];

  useEffect(() => {
    // Typing effect
    let currentRole = roles[roleIndex];
    let i = 0;
    let timer = setInterval(() => {
      setDisplayText(currentRole.substring(0, i));
      i++;
      if (i > currentRole.length) {
        clearInterval(timer);
        setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 2000);
      }
    }, 100);

    // Fetch GitHub Data for m0nu2o
    const fetchGit = async () => {
      try {
        const [userRes, repoRes] = await Promise.all([
          fetch('https://api.github.com/users/m0nu2o'),
          fetch('https://api.github.com/users/m0nu2o/repos?sort=updated&per_page=3')
        ]);
        
        if (userRes.ok && repoRes.ok) {
          const userData = await userRes.json();
          const repoData = await repoRes.json();
          setGithubStats({ 
            repos: userData.public_repos, 
            followers: userData.followers, 
            loading: false,
            list: repoData
          });
        }
      } catch (e) {
        setGithubStats(prev => ({ ...prev, loading: false }));
      }
    };
    fetchGit();

    return () => clearInterval(timer);
  }, [roleIndex]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const cards = document.getElementsByClassName('spotlight-card');
    for (const card of cards as any) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    }
  };

  return (
    <div onMouseMove={handleMouseMove} className="space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-theme-card border border-theme p-8 md:p-16 transition-all duration-700 shadow-2xl">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full -mr-48 -mt-48 pointer-events-none"></div>
        <div className="relative z-10 max-w-4xl">
          <div className="flex items-center gap-3 mb-8 animate-in slide-in-from-left duration-700">
            <span className="px-4 py-1.5 bg-indigo-600/15 text-indigo-700 dark:text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-indigo-600/40">
              Elite Integrator
            </span>
            <div className="flex items-center gap-1.5 bg-theme-main px-4 py-1.5 rounded-full border border-theme">
              <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black text-theme-main uppercase tracking-widest">GitHub Sync Active</span>
            </div>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-black text-theme-main tracking-tight mb-8 leading-[1.05]">
            Engineering modern <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              {displayText}<span className="text-indigo-700 cursor-blink">|</span>
            </span>
          </h2>
          
          <p className="text-theme-main opacity-90 text-lg md:text-xl font-black mb-10 max-w-2xl leading-relaxed animate-in fade-in slide-in-from-bottom duration-700 delay-200">
            I'm <span className="text-indigo-600 font-black underline decoration-indigo-500/30">Manu Goswami</span>, specializing in mission-critical Apex architecture and responsive Lightning interfaces that redefine user productivity.
          </p>
          
          <div className="flex flex-wrap items-center gap-4 animate-in fade-in slide-in-from-bottom duration-700 delay-300">
            <button 
              onClick={() => onTabChange(AppTab.PROJECTS)}
              className="magnetic-btn px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-2xl shadow-indigo-600/30 transition-all flex items-center gap-2 group active:scale-95"
            >
              View My Work
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <button 
              onClick={() => onTabChange(AppTab.EXPERIENCE)}
              className="magnetic-btn px-8 py-4 bg-white/5 text-theme-main border border-theme rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2 active:scale-95"
            >
              <Download size={18} />
              Resume Details
            </button>
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 spotlight-card glass-panel p-10 rounded-[2.5rem] transition-all duration-700 hover:scale-[1.01]">
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-xl font-black text-theme-main flex items-center gap-3">
                <Code2 className="text-indigo-600" /> Technical Proficiency
              </h3>
              <span className="text-[10px] text-theme-muted font-black uppercase tracking-widest">Industry Standard</span>
            </div>
            <div className="space-y-8">
              {skills.map((skill, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="flex justify-between text-[10px] font-black text-theme-main uppercase tracking-[0.15em]">
                    <span>{skill.name}</span>
                    <span className="text-indigo-600">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-slate-200/20 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out rounded-full shadow-[0_0_12px_rgba(99,102,241,0.3)]`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="spotlight-card bg-black p-8 rounded-[2.5rem] text-white flex flex-col justify-between group cursor-default shadow-xl hover:scale-[1.02] transition-transform relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20 pointer-events-none">
               <Github size={120} className="rotate-12 translate-x-8 translate-y-8" />
            </div>
            <div>
               <div className="flex items-center gap-2 mb-4">
                  <Activity className="text-emerald-400" size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Live Repo Feed</span>
               </div>
               
               <div className="space-y-3 mb-6">
                  {githubStats.loading ? (
                    [1,2,3].map(i => <div key={i} className="h-4 bg-white/5 rounded-lg w-full animate-pulse"></div>)
                  ) : (
                    githubStats.list.map((repo: any) => (
                      <div key={repo.id} className="group/repo flex items-center justify-between py-1 border-b border-white/5 last:border-0">
                         <div className="overflow-hidden">
                           <p className="text-xs font-black truncate">{repo.name}</p>
                           <p className="text-[8px] font-black uppercase text-slate-500 tracking-wider">★ {repo.stargazers_count} stars</p>
                         </div>
                         <a href={repo.html_url} target="_blank" className="opacity-0 group-hover/repo:opacity-100 transition-opacity text-indigo-400">
                           <ExternalLink size={12} />
                         </a>
                      </div>
                    ))
                  )}
               </div>

               <div className="flex gap-6 pt-4 border-t border-white/10">
                  <div>
                    <p className="text-xl font-black">{githubStats.loading ? '...' : githubStats.repos}</p>
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Repos</p>
                  </div>
                  <div>
                    <p className="text-xl font-black">{githubStats.loading ? '...' : githubStats.followers}</p>
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Followers</p>
                  </div>
               </div>
            </div>
            <a href="https://github.com/m0nu2o" target="_blank" className="mt-6 flex items-center gap-2 text-xs font-black uppercase tracking-widest hover:text-indigo-400 transition-colors relative z-10">
               Source Control <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="spotlight-card glass-panel p-8 rounded-[2.5rem] flex flex-col justify-between transition-all hover:scale-[1.02]">
            <div className="flex items-center justify-between relative z-10">
               <Terminal className="text-indigo-600" size={32} />
               <div className="text-[10px] font-black uppercase px-2 py-1 bg-indigo-600/10 text-indigo-600 rounded-lg">LIVE SYNC</div>
            </div>
            <div className="relative z-10 mt-6">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-1 text-theme-muted">Deployment Status</p>
              <h4 className="text-theme-main font-black leading-tight text-xl">Vercel Edge Ready</h4>
              <div className="flex items-center gap-1.5 mt-2">
                 <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                 <p className="text-theme-muted text-[10px] font-black uppercase tracking-wider">m0nu2o branch: main</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;

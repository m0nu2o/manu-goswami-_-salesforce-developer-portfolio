
import React, { useState, useMemo } from 'react';
import { ExternalLink, Code2, Rocket, ChevronRight, Search, LayoutGrid, Globe, Shield, Share, Check, Info } from 'lucide-react';
import { ProjectData } from '../types';

const techExplanations: Record<string, string> = {
  "LWC": "Lightning Web Components - A modern framework for building high-performance Salesforce UI.",
  "Apex": "Salesforce's proprietary object-oriented language for complex server-side logic.",
  "SOQL": "Salesforce Object Query Language - Used to precisely retrieve data from your Salesforce org.",
  "Experience Cloud": "Platform for building branded portals, sites, and help centers.",
  "Security": "Advanced access controls including Profiles, Permission Sets, and Sharing Rules.",
  "Flow": "Declarative tool for building complex automated business processes.",
  "Sales Cloud": "The core CRM platform for managing leads, accounts, and opportunities.",
  "Custom Metadata": "Configurable app settings that simplify environment migrations.",
  "React": "A popular JavaScript library for building interactive and reactive user interfaces.",
  "Node.js": "A JavaScript runtime built on Chrome's V8 engine for server-side apps.",
  "MongoDB": "A flexible NoSQL database for scalable and document-oriented data storage.",
  "Tailwind CSS": "A utility-first CSS framework for rapid and modern UI development."
};

const Projects: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const projects: ProjectData[] = [
    {
      title: "Portal for Loan Borrowers",
      slug: "loan-portal",
      category: "Salesforce",
      stack: ["LWC", "Apex", "SOQL", "Experience Cloud", "Security"],
      description: "A comprehensive self-service portal built on Salesforce Experience Cloud, designed to streamline the loan management process for borrowers.",
      achievements: [
        "Architected intuitive navigation using optimized Lightning Web Components.",
        "Engineered complex server-side logic with robust Apex controller classes.",
        "Integrated Salesforce Sites for secure, public-facing user interactions.",
        "Enforced strict compliance via advanced User Permission and Security configurations."
      ],
      icon: Rocket,
      link: "https://github.com/m0nu2o"
    },
    {
      title: "Automated Lead Routing Engine",
      slug: "lead-routing",
      category: "Salesforce",
      stack: ["Apex", "Flow", "Sales Cloud", "Custom Metadata"],
      description: "Enterprise-grade lead distribution system using round-robin logic and territory-based mapping to optimize sales response times.",
      achievements: [
        "Reduced lead assignment latency by 85% using asynchronous Apex processing.",
        "Implemented flexible territory management via Custom Metadata Types.",
        "Developed a real-time dashboard for tracking lead throughput and conversion."
      ],
      icon: Shield,
      link: "https://github.com/m0nu2o"
    },
    {
      title: "Inventory Management System",
      slug: "inventory-web",
      category: "Web",
      stack: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
      description: "Full-stack web application for real-time inventory tracking with barcode scanning integration and automated restock alerts.",
      achievements: [
        "Built a responsive dashboard with real-time data visualization.",
        "Implemented secure JWT-based authentication and role-based access control.",
        "Optimized database queries for high-volume SKU management."
      ],
      icon: Globe,
      link: "https://github.com/m0nu2o"
    }
  ];

  const categories = ['All', 'Salesforce', 'Web'];

  const filteredProjects = useMemo(() => {
    return projects.filter(proj => {
      const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           proj.stack.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesFilter = activeFilter === 'All' || proj.category === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const cards = document.getElementsByClassName('project-spotlight');
    for (const card of cards as any) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    }
  };

  const handleShare = (slug: string) => {
    const baseUrl = window.location.origin + window.location.pathname;
    const shareUrl = `${baseUrl}?project=${slug}`;
    
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2000);
    });
  };

  return (
    <div onMouseMove={handleMouseMove} className="space-y-12 animate-in fade-in slide-in-from-right-5 duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-black italic uppercase tracking-tighter dark:text-white text-slate-950">Project Showcase</h2>
          <p className="dark:text-slate-400 text-slate-800 mt-2 text-lg font-black uppercase tracking-[0.05em]">Architecting high-performance enterprise applications.</p>
        </div>
      </div>

      {/* Control Bar: Search & Filter */}
      <div className="flex flex-col lg:flex-row gap-4 p-2 dark:bg-slate-900/50 bg-white shadow-xl border dark:border-white/5 border-slate-300 rounded-[2rem] backdrop-blur-xl transition-colors">
        <div className="flex-1 relative group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-700 group-focus-within:text-indigo-700 transition-colors" size={20} />
          <input 
            type="text"
            placeholder="Search stack or title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-none rounded-2xl py-4 pl-14 pr-4 dark:text-slate-200 text-slate-950 focus:outline-none focus:ring-0 transition-all placeholder:text-slate-500 font-black text-sm"
          />
        </div>
        
        <div className="flex items-center gap-1 dark:bg-slate-950 bg-slate-100 p-1.5 rounded-2xl border dark:border-white/5 border-slate-300">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeFilter === cat 
                  ? 'bg-indigo-600 text-white shadow-lg' 
                  : 'text-slate-800 hover:text-indigo-700 hover:bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-12">
        {filteredProjects.map((proj, idx) => (
          <div 
            key={idx} 
            className="project-spotlight spotlight-card group relative dark:bg-slate-900/40 bg-white rounded-[2.5rem] overflow-hidden border dark:border-white/5 border-slate-300 hover:border-indigo-500/40 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-indigo-500/10"
          >
            <div className="flex flex-col lg:flex-row relative z-10">
              {/* Left Side Icon/Branding */}
              <div className="lg:w-1/3 dark:bg-slate-900 bg-indigo-50 p-12 flex flex-col items-center justify-center relative overflow-hidden transition-colors">
                 <div className="absolute inset-0 bg-gradient-to-br from-indigo-700/5 to-transparent"></div>
                 <proj.icon size={140} className="text-indigo-800/10 absolute -bottom-6 -right-6 transform rotate-12 group-hover:rotate-[25deg] group-hover:scale-125 transition-all duration-700" />
                 
                 <div className="relative z-10 text-center">
                    <div className="w-24 h-24 bg-white dark:bg-slate-800 shadow-2xl rounded-3xl flex items-center justify-center mb-8 mx-auto border border-slate-300 dark:border-white/10 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                      <Code2 size={48} className="text-indigo-700 dark:text-indigo-400" />
                    </div>
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-2 shadow-lg shadow-indigo-600/20">
                       <LayoutGrid size={12} />
                       {proj.category}
                    </div>
                 </div>
              </div>

              {/* Right Side Content */}
              <div className="flex-1 p-8 lg:p-14 space-y-10">
                <div className="space-y-4">
                  <h3 className="text-4xl font-black italic uppercase tracking-tighter dark:text-white text-slate-950 group-hover:text-indigo-700 transition-colors">{proj.title}</h3>
                  <p className="dark:text-slate-400 text-slate-900 text-lg leading-relaxed font-bold">{proj.description}</p>
                </div>

                {/* Tech Stack with Tooltips */}
                <div className="flex flex-wrap gap-2.5">
                  {proj.stack.map(s => (
                    <div key={s} className="relative group/pill">
                      <span className="dark:bg-white/5 bg-slate-100 dark:text-slate-300 text-slate-900 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border dark:border-white/10 border-slate-300 group-hover/pill:border-indigo-600/50 group-hover/pill:bg-indigo-600/10 transition-all cursor-help flex items-center gap-1.5">
                        {s}
                        <Info size={10} className="text-slate-700 group-hover/pill:text-indigo-700 transition-colors" />
                      </span>
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-52 p-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover/pill:opacity-100 group-hover/pill:visible group-hover/pill:translate-y-0 translate-y-2 transition-all duration-300 z-50 pointer-events-none">
                        <p className="text-[10px] font-black text-indigo-700 dark:text-indigo-400 uppercase tracking-widest mb-1">Knowledge Note</p>
                        <p className="text-[11px] leading-relaxed text-slate-900 dark:text-slate-300 font-bold">
                          {techExplanations[s] || "Enterprise-grade technology used for scalable software architecture."}
                        </p>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-white dark:border-t-slate-900"></div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {proj.achievements.map((ach, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 dark:bg-white/[0.02] bg-slate-50 rounded-2xl border dark:border-white/[0.05] border-slate-300 group-hover:bg-indigo-600/[0.05] transition-all">
                      <ChevronRight className="text-indigo-700 mt-1 flex-shrink-0 group-hover:translate-x-1 transition-transform" size={16} />
                      <p className="dark:text-slate-400 text-slate-950 text-sm font-black leading-tight">{ach}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex flex-wrap gap-4">
                   <a 
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="magnetic-btn inline-flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-indigo-600/30 active:scale-95 group/btn"
                   >
                      Explore Source
                      <ExternalLink size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" /> 
                   </a>

                   <button 
                    onClick={() => handleShare(proj.slug)}
                    className={`magnetic-btn inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all active:scale-95 group/share border ${
                      copiedSlug === proj.slug
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-slate-100 dark:bg-white/5 text-slate-950 dark:text-white border-slate-300 dark:border-white/10 hover:bg-slate-200 dark:hover:bg-white/10'
                    }`}
                   >
                      {copiedSlug === proj.slug ? (
                        <>
                          <Check size={18} />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Share size={18} className="group-hover/share:scale-110 transition-transform" />
                          Share
                        </>
                      )}
                   </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;

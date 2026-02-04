
import React from 'react';
import { GraduationCap, Briefcase, Calendar, CheckCircle2, Download, ExternalLink, Github, Terminal, GitMerge, Server } from 'lucide-react';

const Experience: React.FC = () => {
  const resumeTemplate = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Manu Goswami - Resume</title>
        <style>
            body { font-family: 'Times New Roman', serif; line-height: 1.4; color: #1a1a1a; max-width: 850px; margin: 30px auto; padding: 40px; border: 1px solid #eee; box-shadow: 0 0 10px rgba(0,0,0,0.05); }
            h1 { text-align: center; margin-bottom: 2px; text-transform: uppercase; letter-spacing: 3px; font-size: 2.2em; }
            .contact { text-align: center; font-size: 0.95em; margin-bottom: 15px; border-bottom: 2px solid #222; padding-bottom: 8px; }
            h2 { border-bottom: 1px solid #444; padding-bottom: 3px; margin-top: 20px; color: #000; text-transform: uppercase; font-size: 1.1em; letter-spacing: 1px; }
            .section { margin-bottom: 12px; }
            .header-row { display: flex; justify-content: space-between; font-weight: bold; margin-top: 4px; }
            ul { margin-top: 4px; padding-left: 18px; }
            li { margin-bottom: 2px; font-size: 0.95em; text-align: justify; }
            .skills-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; font-size: 0.9em; margin-top: 10px; }
            @media print { 
              body { margin: 0; padding: 20px; border: none; box-shadow: none; } 
              .no-print { display: none; } 
            }
            .no-print-container { text-align: center; margin-bottom: 20px; }
            .btn-action { background: #6366f1; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; font-family: sans-serif; font-weight: bold; margin: 0 5px; }
        </style>
    </head>
    <body>
        <div class="no-print-container no-print">
            <button class="btn-action" onclick="window.print()">Print to PDF</button>
        </div>
        <h1>Manu GOSWAMI</h1>
        <div class="contact">
            Mehsana, Gujarat, 382715 | 9510122535 | 7973monugoswami@gmail.com
        </div>

        <h2>About Me</h2>
        <div class="section">
            <ul>
                <li>I am a passionate <b>4th Year Computer Engineering student</b> at <b>Vidhusomany Institute of Technology</b> with hands-on experience in <b>Salesforce Development</b>. My expertise lies in developing custom solutions using Salesforce technologies such as <b>APEX, LWC, and Visualforce</b>, as well as integrating external systems through <b>REST APIs</b>.</li>
                <li>In addition to my technical proficiency, I have strong <b>problem-solving skills</b> and am adept at collaborating with <b>cross-functional teams</b> to deliver efficient and scalable solutions. My knowledge also includes <b>Salesforce administration</b> tasks, such as user management, security configurations, and system customizations.</li>
                <li>Outside of academics, I enjoy participating in sports and have won a <b>Silver Medal</b> in the State-Level <b>Badminton Khel Mahakumbh Competition</b>.</li>
            </ul>
        </div>

        <h2>Education</h2>
        <div class="section">
            <div class="header-row">
                <span>Vidhusomany Institute of Technology</span>
                <span>Mehsana, Gujarat</span>
            </div>
            <div class="header-row" style="font-weight: normal; font-style: italic;">
                <span>Bachelor of Engineering in Computer Engineering</span>
                <span>2021 &ndash; 2025 (Expected)</span>
            </div>
            <ul>
                <li>Currently pursuing 4th year of Computer Engineering with focus on software development and cloud technologies.</li>
                <li>Strong foundation in programming fundamentals, data structures, algorithms, and software engineering principles.</li>
                <li>Active participant in technical workshops, coding competitions, and development projects.</li>
            </ul>
        </div>

        <h2>Training & Certification</h2>
        <div class="section">
            <div class="header-row">
                <span>Astrea IT Services</span>
                <span>January 2024 &ndash; Present</span>
            </div>
            <div style="font-style: italic; margin-bottom: 5px; font-weight: bold;">Salesforce Development and Administration Training & Certification</div>
            <ul>
                <li>Completed comprehensive training in Salesforce Development and Administration covering core platform concepts and best practices.</li>
                <li>Gained hands-on experience in developing and optimizing Apex classes, triggers, Visualforce pages, and Lightning Web Components (LWC).</li>
                <li>Learned to implement and maintain Experience Cloud, Salesforce Sites, and Sales Cloud solutions.</li>
                <li>Developed proficiency in writing efficient SOQL and SOSL queries to manage and retrieve data.</li>
                <li>Acquired skills in Salesforce administration tasks, including user provisioning, profile and permission set management, and system configuration.</li>
                <li>Worked on real-world scenarios involving integrations, custom development, and platform enhancements.</li>
                <li>Gained experience in creating and managing requirements, collaborating with stakeholders, and delivering solutions aligned with business needs.</li>
            </ul>
        </div>

        <h2>Projects</h2>
        <div class="section">
            <div class="header-row">
                <span>Portal for Loan Borrowers</span>
                <span>LWC, Apex, SOQL, Salesforce Sites</span>
            </div>
            <ul>
                <li>Developed a self-service portal for loan borrowers using <b>Salesforce Experience Cloud</b>, enhancing user experience and accessibility.</li>
                <li>Designed and implemented <b>Lightning Web Components (LWC)</b> for intuitive navigation and efficient user interactions.</li>
                <li>Built custom <b>Apex classes</b> and utilized <b>SOQL</b> to manage complex business logic and data retrieval.</li>
                <li>Integrated <b>Salesforce Sites for public access</b>, ensuring secure and seamless interactions for borrowers.</li>
                <li>Configured <b>Salesforce administration settings</b>, including user management, profiles, and permissions.</li>
            </ul>
        </div>

        <h2>Skills</h2>
        <div class="skills-grid">
            <div>&bull; APEX</div>
            <div>&bull; Salesforce Admin</div>
            <div>&bull; LWC</div>
            <div>&bull; SOQL</div>
            <div>&bull; SOSL</div>
            <div>&bull; API</div>
            <div>&bull; Experience Cloud</div>
            <div>&bull; Sales Cloud</div>
            <div>&bull; Debugging</div>
            <div>&bull; GIT</div>
            <div>&bull; Copado</div>
            <div>&bull; Java</div>
            <div>&bull; HTML</div>
            <div>&bull; CSS</div>
            <div>&bull; JavaScript</div>
        </div>
    </body>
    </html>
  `;

  const handleViewResume = () => {
    const newTab = window.open('', '_blank');
    if (newTab) {
      newTab.document.write(resumeTemplate);
      newTab.document.close();
    }
  };

  const handleDownloadFile = () => {
    const blob = new Blob([resumeTemplate], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Manu_Goswami_Resume.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-12 animate-in slide-in-from-bottom-10 duration-700 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-950 dark:text-white italic uppercase tracking-tight">Professional Path</h2>
          <p className="text-slate-900 dark:text-slate-400 mt-2 font-bold uppercase tracking-[0.05em]">Verified educational background and industry-leading Salesforce expertise.</p>
        </div>
        <div className="flex flex-wrap gap-3">
            <button 
              onClick={handleViewResume}
              className="flex items-center gap-2 bg-indigo-600/10 hover:bg-indigo-600 text-indigo-800 dark:text-indigo-400 hover:text-white px-5 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-indigo-600/30 transition-all group shadow-sm"
            >
              <ExternalLink size={16} className="group-hover:scale-110 transition-transform" />
              View Resume
            </button>
            <button 
              onClick={handleDownloadFile}
              className="flex items-center gap-2 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-900 dark:text-slate-300 px-5 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-slate-300 dark:border-white/10 transition-all group shadow-sm"
            >
              <Download size={16} className="group-hover:translate-y-0.5 transition-transform" />
              Download HTML
            </button>
        </div>
      </header>

      {/* Experience Timeline */}
      <div className="space-y-8 relative">
        <div className="absolute left-[39px] top-12 bottom-12 w-px bg-slate-300 dark:bg-slate-800 hidden md:block" />

        {/* Training */}
        <div className="relative flex flex-col md:flex-row gap-8 group">
           <div className="w-20 h-20 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-3xl flex items-center justify-center flex-shrink-0 z-10 shadow-xl shadow-emerald-700/10 group-hover:scale-105 transition-transform duration-500">
              <Briefcase className="text-emerald-700 dark:text-emerald-500" size={32} />
           </div>
           <div className="flex-1 glass-panel p-8 rounded-[2rem] hover:border-emerald-700/50 transition-all duration-500">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                 <div>
                   <h3 className="text-2xl font-black text-slate-950 dark:text-white">Astrea IT Services</h3>
                   <p className="text-emerald-700 dark:text-emerald-400 font-black uppercase text-[10px] tracking-[0.2em]">Salesforce Dev & Admin Training</p>
                 </div>
                 <div className="text-left md:text-right space-y-1">
                    <span className="flex items-center gap-2 text-slate-800 dark:text-slate-500 text-[10px] font-black uppercase tracking-widest md:justify-end">
                      <Calendar size={14} /> Jan 2024 — Present
                    </span>
                 </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                 {[
                   "Advanced optimization of APEX classes & triggers",
                   "Expertise in LWC component architecture",
                   "Experience Cloud & Salesforce Sites deployment",
                   "SOQL/SOSL query efficiency for large datasets",
                   "User Management & Security Protocol config",
                   "Real-world system integrations & REST APIs"
                 ].map((item, i) => (
                   <div key={i} className="flex gap-3 text-slate-900 dark:text-slate-400 text-sm leading-relaxed font-bold">
                      <CheckCircle2 className="text-emerald-600 flex-shrink-0 mt-0.5" size={16} />
                      {item}
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Education */}
        <div className="relative flex flex-col md:flex-row gap-8 group">
           <div className="w-20 h-20 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-3xl flex items-center justify-center flex-shrink-0 z-10 shadow-xl shadow-indigo-700/10 group-hover:scale-105 transition-transform duration-500">
              <GraduationCap className="text-indigo-700 dark:text-indigo-500" size={32} />
           </div>
           <div className="flex-1 glass-panel p-8 rounded-[2rem] hover:border-indigo-700/50 transition-all duration-500">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                 <div>
                   <h3 className="text-2xl font-black text-slate-950 dark:text-white">Vidhusomany Inst. of Tech.</h3>
                   <p className="text-indigo-700 dark:text-indigo-400 font-black uppercase text-[10px] tracking-[0.2em]">B.E. Computer Engineering</p>
                 </div>
                 <div className="text-left md:text-right space-y-1">
                    <span className="flex items-center gap-2 text-slate-800 dark:text-slate-500 text-[10px] font-black uppercase tracking-widest md:justify-end">
                      <Calendar size={14} /> 2021 — 2025 (Expected)
                    </span>
                 </div>
              </div>
              <div className="space-y-4">
                 {[
                   "Specializing in Software Development & Cloud Technologies",
                   "Core mastery of Data Structures, Algorithms, and Software Principles",
                   "Active participant in technical workshops and competitive programming"
                 ].map((item, i) => (
                   <div key={i} className="flex gap-3 text-slate-900 dark:text-slate-400 text-sm leading-relaxed font-bold">
                      <CheckCircle2 className="text-indigo-600 flex-shrink-0 mt-0.5" size={16} />
                      {item}
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      {/* GitHub Deployment Section */}
      <section className="mt-16 space-y-8">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center text-white shadow-lg">
              <Github size={24} />
           </div>
           <div>
             <h3 className="text-2xl font-black text-theme-main">Version Control & Deployment</h3>
             <p className="text-[10px] font-black uppercase tracking-widest text-theme-muted">How to save this project to GitHub</p>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div className="glass-panel p-8 rounded-[2.5rem] space-y-6">
              <h4 className="font-black text-sm uppercase tracking-widest flex items-center gap-2">
                 <Terminal size={16} className="text-indigo-600" />
                 Deployment Guide
              </h4>
              <p className="text-sm font-bold text-theme-muted leading-relaxed">
                 To save your work to your GitHub profile (<span className="text-indigo-600">m0nu2o</span>), you should initialize a local Git repository and push it to a new remote.
              </p>
              <div className="bg-black/90 rounded-2xl p-6 font-mono text-xs text-emerald-400 space-y-2 overflow-x-auto shadow-inner">
                 <p className="opacity-50"># 1. Initialize Git</p>
                 <p>git init</p>
                 <p className="opacity-50 mt-4"># 2. Add files and commit</p>
                 <p>git add .</p>
                 <p>git commit -m "feat: Initial portfolio release"</p>
                 <p className="opacity-50 mt-4"># 3. Push to GitHub</p>
                 <p>git remote add origin https://github.com/m0nu2o/portfolio.git</p>
                 <p>git branch -M main</p>
                 <p>git push -u origin main</p>
              </div>
           </div>

           <div className="glass-panel p-8 rounded-[2.5rem] flex flex-col justify-between border-emerald-500/20">
              <div className="space-y-4">
                 <div className="w-12 h-12 bg-emerald-600/10 text-emerald-600 rounded-xl flex items-center justify-center">
                    <Server size={24} />
                 </div>
                 <h4 className="text-xl font-black text-theme-main">Hosting Recommendation</h4>
                 <p className="text-sm font-bold text-theme-muted leading-relaxed">
                    Once pushed to GitHub, you can enable <strong>GitHub Pages</strong> in the repository settings to host this site for free under <strong>m0nu2o.github.io/portfolio</strong>.
                 </p>
              </div>
              <div className="mt-8 pt-6 border-t border-theme flex items-center gap-4">
                 <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-600 border-2 border-theme flex items-center justify-center text-[8px] font-black text-white">LWC</div>
                    <div className="w-8 h-8 rounded-full bg-emerald-600 border-2 border-theme flex items-center justify-center text-[8px] font-black text-white">GIT</div>
                    <div className="w-8 h-8 rounded-full bg-slate-800 border-2 border-theme flex items-center justify-center text-[8px] font-black text-white">SF</div>
                 </div>
                 <p className="text-[10px] font-black uppercase tracking-widest text-theme-muted">Enterprise Stack Ready</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Experience;

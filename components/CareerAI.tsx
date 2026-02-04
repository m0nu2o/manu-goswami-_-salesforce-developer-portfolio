import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { getCareerAdvice } from '../services/geminiService';
import { Send, User, MessageSquare, Sparkles, ShieldCheck } from 'lucide-react';

const CareerAI: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      role: 'model', 
      text: `Hello! I am Manu's portfolio assistant. I can answer questions about his Salesforce expertise, education, or technical projects. What would you like to know?`, 
      timestamp: Date.now() 
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, loading]);

  const handleSend = async () => {
    const trimmedInput = input.trim();
    if (!trimmedInput || loading) return;

    const userMsg: ChatMessage = { role: 'user', text: trimmedInput, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const history = [...messages, userMsg].map(m => ({ 
        role: m.role as 'user' | 'model', 
        text: m.text 
      }));
      
      const responseText = await getCareerAdvice(history);
      
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: responseText, 
        timestamp: Date.now() 
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: "I apologize, but I'm having trouble connecting right now. You can reach Manu directly at 7973monugoswami@gmail.com.", 
        timestamp: Date.now() 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] glass-panel rounded-[2.5rem] overflow-hidden border-slate-400 dark:border-white/5 bg-white transition-colors shadow-2xl">
      
      {/* Header */}
      <div className="px-8 py-5 border-b border-slate-300 dark:border-white/5 bg-slate-100 dark:bg-slate-950/40 flex items-center justify-between transition-colors">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <MessageSquare className="text-white" size={24} />
          </div>
          <div>
            <h3 className="font-black text-slate-950 dark:text-white uppercase tracking-tight text-sm">Portfolio Concierge</h3>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-pulse"></div>
              <span className="text-[10px] text-slate-700 dark:text-slate-500 font-black uppercase tracking-widest">Powered by Gemini 3</span>
            </div>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-1.5 bg-indigo-600 dark:bg-white/5 px-3 py-1.5 rounded-xl border border-indigo-700 dark:border-white/10">
          <ShieldCheck size={14} className="text-white dark:text-indigo-400" />
          <span className="text-[10px] font-black text-white dark:text-slate-400 uppercase tracking-widest">Professional Mode</span>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-white dark:bg-slate-950/10 transition-colors"
      >
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-4 max-w-[90%] md:max-w-[75%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
               <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${
                 msg.role === 'user' ? 'bg-indigo-600' : 'bg-slate-800 dark:bg-indigo-600/20'
               }`}>
                  {msg.role === 'user' ? <User size={16} className="text-white" /> : <Sparkles size={16} className="text-white dark:text-indigo-400" />}
               </div>
               <div className={`px-5 py-3 rounded-2xl leading-relaxed text-sm md:text-base shadow-lg ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white font-black rounded-tr-none' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-950 dark:text-slate-200 border border-slate-300 dark:border-white/5 rounded-tl-none font-black'
                }`}>
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-white/5 px-4 py-3 rounded-2xl flex gap-2 shadow-sm">
              <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 md:p-8 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-300 dark:border-white/5 transition-colors">
        <div className="max-w-4xl mx-auto flex items-end gap-3">
          <div className="relative flex-1">
            <textarea 
              rows={1}
              placeholder="Ask about Manu's Salesforce experience..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full bg-white dark:bg-slate-950 border border-slate-400 dark:border-white/10 rounded-2xl p-4 pr-14 focus:outline-none focus:border-indigo-600 resize-none max-h-40 transition-all text-slate-950 dark:text-slate-100 placeholder:text-slate-600 dark:placeholder:text-slate-600 shadow-inner font-black"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className="absolute right-2 bottom-2 w-10 h-10 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-30 text-white rounded-xl flex items-center justify-center transition-all shadow-lg shadow-indigo-600/20"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
        <p className="text-center mt-4 text-[10px] text-slate-600 font-black uppercase tracking-widest">
          Artificial Intelligence can sometimes provide inaccurate data.
        </p>
      </div>
    </div>
  );
};

export default CareerAI;
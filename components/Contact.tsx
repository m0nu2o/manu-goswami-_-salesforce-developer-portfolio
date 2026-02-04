
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, CheckCircle2, MessageSquare, Building2, AlertCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("https://formspree.io/f/mpqdzjyb", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', company: '', subject: '', message: '' });
        setTimeout(() => setSubmitted(false), 8000);
      } else {
        const data = await response.json();
        if (Object.prototype.hasOwnProperty.call(data, 'errors')) {
          setError(data["errors"].map((error: any) => error["message"]).join(", "));
        } else {
          setError("Oops! There was a problem submitting your form. Please try again.");
        }
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-right-5 duration-700 pb-20">
      <header className="max-w-2xl">
        <h2 className="text-4xl font-black text-theme-main italic uppercase tracking-tight">Get In Touch</h2>
        <p className="text-theme-muted mt-2 font-bold uppercase tracking-[0.05em]">Let's discuss how we can build something incredible together on Salesforce.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Contact Info Bento */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-8 rounded-[2.5rem] space-y-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-indigo-600/10 transition-colors"></div>
            
            <h3 className="text-xl font-black text-theme-main flex items-center gap-3">
              <MessageSquare className="text-indigo-600" /> Contact Details
            </h3>

            <div className="space-y-6 relative z-10">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-theme hover:bg-indigo-600/5 transition-all">
                <div className="w-10 h-10 bg-indigo-600/10 rounded-xl flex items-center justify-center text-indigo-600 shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-theme-muted mb-1">Email Me</p>
                  <a href="mailto:7973monugoswami@gmail.com" className="text-sm font-black text-theme-main hover:text-indigo-600 transition-colors">7973monugoswami@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-theme hover:bg-indigo-600/5 transition-all">
                <div className="w-10 h-10 bg-indigo-600/10 rounded-xl flex items-center justify-center text-indigo-600 shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-theme-muted mb-1">Call Me</p>
                  <a href="tel:9510122535" className="text-sm font-black text-theme-main hover:text-indigo-600 transition-colors">+91 95101 22535</a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-theme hover:bg-indigo-600/5 transition-all">
                <div className="w-10 h-10 bg-indigo-600/10 rounded-xl flex items-center justify-center text-indigo-600 shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-theme-muted mb-1">Location</p>
                  <p className="text-sm font-black text-theme-main">Mehsana, Gujarat, India</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-theme">
              <p className="text-[10px] font-black uppercase tracking-widest text-theme-muted mb-4">Follow My Journey</p>
              <div className="flex gap-4">
                <a href="https://github.com/m0nu2o" target="_blank" className="w-12 h-12 bg-white/5 border border-theme rounded-xl flex items-center justify-center text-theme-main hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                  <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/monu-goswami-333789357" target="_blank" className="w-12 h-12 bg-white/5 border border-theme rounded-xl flex items-center justify-center text-theme-main hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white shadow-xl shadow-indigo-600/20">
            <h4 className="text-lg font-black uppercase tracking-tight mb-2">Available for projects</h4>
            <p className="text-indigo-100 text-sm font-bold leading-relaxed">Currently exploring new opportunities and enterprise Salesforce implementations. Average response time: &lt; 24 hours.</p>
          </div>
        </div>

        {/* Form Section */}
        <div className="lg:col-span-3">
          <div className="glass-panel p-8 md:p-10 rounded-[2.5rem] relative overflow-hidden">
            <h3 className="text-2xl font-black text-theme-main mb-8">Send a Message</h3>
            
            {submitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
                <div className="w-20 h-20 bg-emerald-600/10 text-emerald-600 rounded-full flex items-center justify-center mb-6 border border-emerald-600/20">
                  <CheckCircle2 size={40} />
                </div>
                <h4 className="text-xl font-black text-theme-main mb-2">Message Delivered!</h4>
                <p className="text-theme-muted max-w-xs font-bold">Your information has been sent directly to Manu. Expect a response shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-indigo-600 font-black text-xs uppercase tracking-widest hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Error Banner */}
                {error && (
                  <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl flex items-center gap-3 text-rose-600 animate-in slide-in-from-top-2">
                    <AlertCircle size={20} />
                    <p className="text-xs font-black uppercase tracking-wider">{error}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-theme-muted px-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-theme-main border border-theme rounded-2xl px-5 py-4 focus:outline-none focus:border-indigo-600 text-theme-main font-black placeholder:opacity-30 transition-all shadow-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-theme-muted px-1">Email Address</label>
                    <input 
                      required
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-theme-main border border-theme rounded-2xl px-5 py-4 focus:outline-none focus:border-indigo-600 text-theme-main font-black placeholder:opacity-30 transition-all shadow-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-theme-muted px-1">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 00000 00000"
                      className="w-full bg-theme-main border border-theme rounded-2xl px-5 py-4 focus:outline-none focus:border-indigo-600 text-theme-main font-black placeholder:opacity-30 transition-all shadow-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-theme-muted px-1">Company / Org</label>
                    <div className="relative">
                      <Building2 className="absolute right-5 top-1/2 -translate-y-1/2 text-theme-muted opacity-30" size={18} />
                      <input 
                        type="text" 
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Acme Corp"
                        className="w-full bg-theme-main border border-theme rounded-2xl px-5 py-4 focus:outline-none focus:border-indigo-600 text-theme-main font-black placeholder:opacity-30 transition-all shadow-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-theme-muted px-1">Subject</label>
                  <input 
                    required
                    type="text" 
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Job Opportunity"
                    className="w-full bg-theme-main border border-theme rounded-2xl px-5 py-4 focus:outline-none focus:border-indigo-600 text-theme-main font-black placeholder:opacity-30 transition-all shadow-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-theme-muted px-1">Detailed Message</label>
                  <textarea 
                    required
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me more about your requirements..."
                    className="w-full bg-theme-main border border-theme rounded-2xl px-5 py-4 focus:outline-none focus:border-indigo-600 text-theme-main font-black placeholder:opacity-30 transition-all resize-none shadow-sm"
                  ></textarea>
                </div>

                {/* Honeypot field for anti-spam */}
                <input type="text" name="_gotcha" style={{ display: 'none' }} />

                <button 
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full group bg-indigo-600 hover:bg-indigo-700 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      Send Message
                      <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

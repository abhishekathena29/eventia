import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, MapPin, Send, ShieldAlert, Check } from 'lucide-react';

export const Evoverse: React.FC = () => {
  const { currentUser } = useApp();

  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [interestScope, setInterestScope] = useState('davos');
  const [academicStatement, setAcademicStatement] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !academicStatement) return;

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setAcademicStatement('');
    }, 4500);
  };

  return (
    <div className="bg-bg-brand text-text-brand transition-colors duration-500 min-h-screen">
      
      {/* 1. HERO PRESTIGE HEADER */}
      <section className="relative overflow-hidden border-b border-primary-brand/10 py-20 px-6 sm:px-8 text-center bg-surface-brand transition-colors duration-500">
        <div className="absolute inset-0 bg-[radial-gradient(var(--primary)_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
        
        <div className="relative mx-auto max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 font-sans-alt text-[9px] text-accent-brand font-medium tracking-widest uppercase mb-2 bg-accent-brand/5 px-3.5 py-1 border border-accent-brand/20">
            <Sparkles className="w-3.5 h-3.5 text-accent-brand animate-pulse" /> THE FLAGSHIP ECOSYSTEM SANCTUARY
          </span>
          <h1 className="vibe-display text-text-brand leading-none">
            The Evoverse<span className="text-primary-brand font-bold select-none">.</span>
          </h1>
          <p className="font-serif italic text-base sm:text-lg text-muted-brand max-w-xl mx-auto font-light">
            An exclusive, offline-first student sanctuary, retreat network, and private residency model designed for unhampered intellectual focus.
          </p>
          <div className="h-[1px] bg-gradient-to-r from-transparent via-primary-brand/35 to-transparent w-40 mx-auto pt-2"></div>
        </div>
      </section>

      {/* 2. OVERVIEW & VISION */}
      <section className="py-20 px-6 sm:px-8 max-w-7xl mx-auto bg-bg-brand transition-colors duration-500">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6 text-left">
            <span className="font-sans-alt text-[9px] uppercase tracking-widest text-accent-brand block">
              philosophical charter
            </span>
            <h2 className="vibe-h1 text-text-brand leading-tight">
              Restoring Dialogue to Academic Pioneers
            </h2>
            <p className="text-xs font-sans text-muted-brand leading-relaxed font-light">
              Modern environments are defined by transaction speed. Undergraduates and graduate delegates navigate crowded job fairs, scan generic QR codes, and compete for algorithmic screening attention. Evoverse is the luxury antidote.
            </p>
            <p className="text-xs font-sans text-muted-brand leading-relaxed font-light">
              We collect tight, vetted cohorts of cryptographic architects, international jurisprudence scholars, macroeconomists, and climate glaciologists. Together, we occupy physical sanctuaries (alpine retreats, historical reading rooms, coastal marine cabins) to review ideas away from industrial noise.
            </p>
          </div>

          <div className="bg-surface-brand text-text-brand p-8 border border-primary-brand/15 space-y-6 text-left transition-colors duration-500">
            <h3 className="card-title text-accent-brand">The Evoverse Directive</h3>
            
            <div className="space-y-5 text-xs font-sans">
              <div className="flex gap-3">
                <span className="font-sans-alt text-primary-brand font-bold text-[11px]">[I]</span>
                <p className="text-muted-brand font-light leading-relaxed">
                  <strong>Academic Severity</strong>: We prioritize rigorous research briefs, complete math validations, and structured student-led arbitration panels.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="font-sans-alt text-primary-brand font-bold text-[11px]">[II]</span>
                <p className="text-muted-brand font-light leading-relaxed">
                  <strong>Commensal Living</strong>: Daily routines focus on long walks, shared meals, and dedicated silent study hours. Genuine human conversation is irreplaceable.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="font-sans-alt text-primary-brand font-bold text-[11px]">[III]</span>
                <p className="text-muted-brand font-light leading-relaxed">
                  <strong>Exclusivity & Vetting</strong>: Only students with active background studies, rigorous project history, or highly validated summaries are assigned physical access.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPERIENCE MODULES */}
      <section className="bg-surface-brand border-y border-primary-brand/10 py-16 px-6 sm:px-8 transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="font-sans-alt text-[9px] uppercase tracking-widest text-accent-brand block mb-1">
              physical parameters
            </span>
            <h2 className="vibe-h1 text-text-brand">
              Structured Residencia Formats
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            
            <div className="bg-bg-brand/50 border border-primary-brand/15 p-6 relative overflow-hidden transition-colors">
              <span className="font-sans-alt text-[9px] text-accent-brand font-medium block mb-2.5">FORMAT [01]</span>
              <h3 className="card-title text-text-brand mb-3">Alpine Hackhouses</h3>
              <p className="text-muted-brand text-xs font-sans leading-relaxed font-light">
                7-day isolated assemblies in Swiss mountain heights. Scholars write bare-metal compilers, custom cryptography APIs, or mathematical global atmospheric models.
              </p>
            </div>

            <div className="bg-bg-brand/50 border border-primary-brand/15 p-6 relative overflow-hidden transition-colors">
              <span className="font-sans-alt text-[9px] text-accent-brand font-medium block mb-2.5">FORMAT [02]</span>
              <h3 className="card-title text-text-brand mb-3">Kyoto Joinery Studios</h3>
              <p className="text-muted-brand text-xs font-sans leading-relaxed font-light">
                Residencies in secluded Kyoto temples. Fusing traditional wooden joinery geometry with modern ecological microgrid algorithms and passive passivhaus thermal simulations.
              </p>
            </div>

            <div className="bg-bg-brand/50 border border-primary-brand/15 p-6 relative overflow-hidden transition-colors">
              <span className="font-sans-alt text-[9px] text-accent-brand font-medium block mb-2.5">FORMAT [03]</span>
              <h3 className="card-title text-text-brand mb-3">Maritime Diplomacy Salons</h3>
              <p className="text-muted-brand text-xs font-sans leading-relaxed font-light">
                Structured waterfront debates simulating custom maritime zone treaties. Participants write maritime codes and coordinate under sovereign legal mentors in Geneva.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. UPCOMING EDITIONS */}
      <section className="py-20 px-6 sm:px-8 max-w-5xl mx-auto">
        <h2 className="vibe-h1 text-text-brand text-center mb-10">
          Upcoming Scholarly Horizons (Academic Year 2026/27)
        </h2>

        <div className="border border-primary-brand/15 bg-surface-brand divide-y divide-primary-brand/10 transition-colors duration-500 text-left">
          
          <div className="sm:flex p-6 justify-between items-center bg-primary-brand/5">
            <div>
              <span className="font-sans-alt text-[8.5px] font-bold text-accent-brand uppercase block mb-1">EDITION XIV</span>
              <h3 className="font-serif text-base font-medium text-text-brand">Evoverse Alpine Hackhouse (Davos)</h3>
              <div className="flex gap-4 font-sans text-[11px] text-muted-brand mt-1.5 font-light">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-accent-brand" /> Davos, Switzerland</span>
                <span>• Jan 15-22, 2027</span>
              </div>
            </div>
            <span className="mt-2.5 sm:mt-0 font-sans-alt text-[10px] text-accent-brand font-medium uppercase border border-accent-brand/20 bg-accent-brand/10 px-3 py-1 inline-block">
              15 Scholars Selected
            </span>
          </div>

          <div className="sm:flex p-6 justify-between items-center">
            <div>
              <span className="font-sans-alt text-[8.5px] font-bold text-accent-brand uppercase block mb-1">EDITION XV</span>
              <h3 className="font-serif text-base font-medium text-text-brand">Evoverse Kyoto Joinery Retreat</h3>
              <div className="flex gap-4 font-sans text-[11px] text-muted-brand mt-1.5 font-light">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-accent-brand" /> Kyoto, Japan</span>
                <span>• Apr 10-17, 2027</span>
              </div>
            </div>
            <span className="mt-2.5 sm:mt-0 font-sans-alt text-[10px] text-muted-brand uppercase border border-primary-brand/15 bg-primary-brand/5 px-3 py-1 inline-block">
              Opens Sept 2026
            </span>
          </div>

          <div className="sm:flex p-6 justify-between items-center">
            <div>
              <span className="font-sans-alt text-[8.5px] font-bold text-accent-brand uppercase block mb-1">EDITION XVI</span>
              <h3 className="font-serif text-base font-medium text-text-brand">Evoverse Maritime Sanctuaries Roundtable</h3>
              <div className="flex gap-4 font-sans text-[11px] text-muted-brand mt-1.5 font-light">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-accent-brand" /> Geneva, Switzerland</span>
                <span>• Sept 5-9, 2027</span>
              </div>
            </div>
            <span className="mt-2.5 sm:mt-0 font-sans-alt text-[10px] text-muted-brand uppercase border border-primary-brand/15 bg-primary-brand/5 px-3 py-1 inline-block">
              In Planning Stage
            </span>
          </div>

        </div>
      </section>

      {/* 5. REGISTRATION OF INTEREST */}
      <section className="bg-surface-brand border-t border-primary-brand/15 py-20 px-6 sm:px-8 transition-colors duration-500">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-10">
            <span className="font-sans-alt text-[9px] text-accent-brand tracking-widest uppercase block mb-1">
              member cohort selection
            </span>
            <h2 className="vibe-h1 text-text-brand text-center">
              Register Portfolio Vetting Inquiry
            </h2>
            <p className="text-[11px] text-muted-brand mt-1 max-w-sm mx-auto font-sans font-light">
              Evoverse cohorts are manually curated. Registering your academic profile begins the credentials appraisal.
            </p>
          </div>

          {success ? (
            <div className="bg-accent-brand/10 border border-accent-brand/25 text-accent-brand p-8 rounded text-center font-sans space-y-2">
              <Check className="w-10 h-10 text-accent-brand mx-auto animate-pulse" />
              <h4 className="font-serif font-medium text-base">Statement Lodged Safely</h4>
              <p className="text-xs font-light text-muted-brand">Your credentials folder is cataloged under ref #{Date.now().toString().slice(-6)}.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] font-sans-alt tracking-widest uppercase text-muted-brand mb-1">
                    Full Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Sophia Sterling"
                    className="w-full bg-bg-brand border border-primary-brand/20 rounded-none px-3.5 py-2.5 text-xs focus:border-accent-brand focus:outline-none text-text-brand placeholder-muted-brand/35 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-sans-alt tracking-widest uppercase text-muted-brand mb-1">
                    Institutional Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sophia@yale.edu"
                    className="w-full bg-bg-brand border border-primary-brand/20 rounded-none px-3.5 py-2.5 text-xs focus:border-accent-brand focus:outline-none text-text-brand placeholder-muted-brand/35 transition-colors font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-sans-alt tracking-widest uppercase text-muted-brand mb-1">
                  Target Co-Working Assembly *
                </label>
                <select
                  value={interestScope}
                  onChange={(e) => setInterestScope(e.target.value)}
                  className="w-full bg-bg-brand border border-primary-brand/20 rounded-none px-3.5 py-2.5 text-xs focus:border-accent-brand focus:outline-none text-text-brand appearance-none"
                  style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg fill='white' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/><path d='M0 0h24v24H0z' fill='none'/></svg>")`, backgroundPosition: 'right 10px top 50%', backgroundRepeat: 'no-repeat' }}
                >
                  <option value="davos">Davos Alpine Hackhouse (Jan 2027)</option>
                  <option value="kyoto">Kyoto Joinery & Sustainable Microgrids (Apr 2027)</option>
                  <option value="geneva">Geneva Maritime Strategic Assembly (Sept 2027)</option>
                </select>
              </div>

              <div>
                <label className="block text-[9px] font-sans-alt tracking-widest uppercase text-muted-brand mb-1">
                  Statement of Vocation, Code and Craft *
                </label>
                <textarea
                  required
                  rows={4}
                  value={academicStatement}
                  onChange={(e) => setAcademicStatement(e.target.value)}
                  placeholder="Tell us about your compilers, solar physics designs, or strategic briefs. Vetting favors code URLs or published research references..."
                  className="w-full bg-bg-brand border border-primary-brand/20 rounded-none p-3.5 text-xs focus:border-accent-brand focus:outline-none text-text-brand resize-none placeholder-muted-brand/35 transition-colors font-sans font-light"
                />
              </div>

              {currentUser ? (
                <button
                  type="submit"
                  className="w-full bg-primary-brand hover:opacity-95 text-white font-sans text-xs tracking-widest uppercase py-3.5 px-4 font-medium transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5 text-accent-brand" /> Dispatch Portfolio Appraisal File
                </button>
              ) : (
                <div className="bg-bg-brand/70 p-4 border border-dashed border-primary-brand/20 text-center text-xs text-muted-brand flex items-center gap-2 justify-center">
                  <ShieldAlert className="w-4 h-4 text-accent-brand" />
                  <span>You must be signed into Eventia to appraise Evoverse credentials.</span>
                </div>
              )}

            </form>
          )}
        </div>
      </section>

    </div>
  );
};

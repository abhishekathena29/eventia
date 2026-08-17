import React from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Target, Landmark, Award, Users, BookOpen } from 'lucide-react';

export const About: React.FC = () => {
  const { state: { aboutUs } } = useApp();

  return (
    <div className="bg-bg-brand text-text-brand transition-colors duration-500 min-h-screen pb-20">
      
      {/* 1. BRAND DECLARATION HEADING */}
      <section className="bg-surface-brand border-b border-primary-brand/10 py-16 px-6 sm:px-8 text-center transition-colors duration-500">
        <div className="mx-auto max-w-3xl space-y-3">
          <span className="font-sans-alt text-[9px] text-accent-brand tracking-widest uppercase block mb-1 font-light">
            THE EVENTIA MANIFESTO
          </span>
          <h1 className="vibe-h1 text-text-brand tracking-tight text-3xl sm:text-4xl">
            A Charter of Academic Quietude
          </h1>
          <p className="font-serif italic text-muted-brand font-light text-sm sm:text-base max-w-lg mx-auto mt-2">
            "{aboutUs.missionText || 'To curate serene, high-stakes academic assemblies and long-term residencies where elite scholars meet selective sponsors.'}"
          </p>
        </div>
      </section>

      {/* 2. THE THREE FOUNDATIONAL PILLARS */}
      <section className="py-16 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-left">
          
          <div className="bg-surface-brand border border-primary-brand/15 p-8 space-y-4 rounded-lg transition-colors">
            <div className="bg-primary-brand/10 text-accent-brand w-10 h-10 rounded-full flex items-center justify-center">
              <Shield className="w-5 h-5 text-accent-brand" />
            </div>
            <h3 className="card-title text-text-brand font-serif text-lg">Absolute Privacy</h3>
            <p className="text-muted-brand text-xs font-sans leading-relaxed font-light">
              We collect no data and run zero commercial marketing loops. Your statements, credentials, and portfolios exist purely for verified academic match-making.
            </p>
          </div>

          <div className="bg-surface-brand border border-primary-brand/15 p-8 space-y-4 rounded-lg transition-colors">
            <div className="bg-primary-brand/10 text-accent-brand w-10 h-10 rounded-full flex items-center justify-center">
              <Target className="w-5 h-5 text-accent-brand" />
            </div>
            <h3 className="card-title text-text-brand font-serif text-lg">Aesthetic Restraint</h3>
            <p className="text-muted-brand text-xs font-sans leading-relaxed font-light">
              We ban self-promoting visually oriented components. User profiles are purely textual representations of historical research, projects, and academic philosophies.
            </p>
          </div>

          <div className="bg-surface-brand border border-primary-brand/15 p-8 space-y-4 rounded-lg transition-colors">
            <div className="bg-primary-brand/10 text-accent-brand w-10 h-10 rounded-full flex items-center justify-center">
              <Landmark className="w-5 h-5 text-accent-brand" />
            </div>
            <h3 className="card-title text-text-brand font-serif text-lg">Rigorous Selection</h3>
            <p className="text-muted-brand text-xs font-sans leading-relaxed font-light">
              We vet every organization and event. Standard high-interest loans, certification mills, and unpaid generic internships are blocked at the gate.
            </p>
          </div>

        </div>

        {/* 3. DEDICATED FOUNDER SECTION */}
        <div className="bg-surface-brand/50 border border-primary-brand/10 rounded-2xl p-8 md:p-12 mb-20 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Founder Image */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-accent-brand to-primary-brand/30 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                <img 
                  src={aboutUs.founderImage || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600"} 
                  alt={aboutUs.founderName} 
                  referrerPolicy="no-referrer"
                  className="relative rounded-lg object-cover w-64 h-64 border border-primary-brand/20 shadow-xl transition-all duration-300"
                />
              </div>
            </div>

            {/* Founder Credentials & Narrative */}
            <div className="md:col-span-7 space-y-4 text-left">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-accent-brand font-bold block mb-1">
                  OUR FOUNDER
                </span>
                <h2 className="vibe-h1 font-serif text-2xl font-bold tracking-tight text-text-brand">
                  {aboutUs.founderName}
                </h2>
                <p className="text-xs font-mono text-muted-brand italic uppercase tracking-wider mt-0.5">
                  {aboutUs.founderTitle}
                </p>
              </div>

              <p className="text-muted-brand text-xs font-sans leading-relaxed font-light">
                {aboutUs.founderDescription}
              </p>

              <div className="pt-4 border-t border-primary-brand/10 flex items-center gap-3">
                < Award className="w-4 h-4 text-accent-brand" />
                <span className="font-serif text-[11px] text-text-brand uppercase tracking-wider">
                  Established Signature Curation Committee
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* 4. TEAM & BACKGROUND EXPANSIONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto mb-16 text-left">
          
          <div className="space-y-4 bg-surface-brand/30 border border-primary-brand/5 p-6 rounded-xl">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-accent-brand" />
              <h4 className="font-mono text-[10px] tracking-widest uppercase font-bold text-accent-brand">
                THE EDITORIAL BOARD
              </h4>
            </div>
            <p className="text-muted-brand text-xs font-sans leading-relaxed font-light">
              {aboutUs.teamDescription}
            </p>
          </div>

          <div className="space-y-4 bg-surface-brand/30 border border-primary-brand/5 p-6 rounded-xl">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-accent-brand" />
              <h4 className="font-mono text-[10px] tracking-widest uppercase font-bold text-accent-brand">
                ACADEMIC BACKGROUND
              </h4>
            </div>
            <p className="text-muted-brand text-xs font-sans leading-relaxed font-light">
              {aboutUs.backgroundContent}
            </p>
          </div>

        </div>

        {/* 5. PORTFOLIO SEAL */}
        <div className="max-w-3xl mx-auto space-y-6 text-center mt-12">
          <div className="bg-surface-brand text-accent-brand p-6 border border-primary-brand/15 text-center space-y-1.5 transition-colors max-w-md mx-auto">
            <Award className="w-6 h-6 text-accent-brand mx-auto" />
            <h4 className="font-serif font-medium text-sm text-text-brand">THE PLATFORM DIRECTORY</h4>
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted-brand">
              ESTABLISHED COHORT INAUGURATION • Geneva
            </p>
          </div>
        </div>

      </section>

    </div>
  );
};

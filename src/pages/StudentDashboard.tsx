import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StudentProfile } from '../types';
import { Settings, Shield, Briefcase, FileText, CheckCircle, Clock } from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const { 
    currentUser, 
    currentStudent, 
    state: { applications }, 
    updateStudentProfile 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'applications' | 'settings'>('applications');
  const [successMsg, setSuccessMsg] = useState('');

  // Local Form states
  const [college, setCollege] = useState(currentStudent?.college || '');
  const [major, setMajor] = useState(currentStudent?.major || '');
  const [gradYear, setGradYear] = useState(currentStudent?.graduationYear || '2027');
  const [skills, setSkills] = useState(currentStudent?.skills || '');
  const [bio, setBio] = useState(currentStudent?.bio || '');
  const [statement, setStatement] = useState(currentStudent?.statement || '');
  const [linkedinUrl, setLinkedinUrl] = useState(currentStudent?.linkedinUrl || '');
  const [githubUrl, setGithubUrl] = useState(currentStudent?.githubUrl || '');

  // Expands cover letters in lists
  const [expandedAppId, setExpandedAppId] = useState<string | null>(null);

  if (!currentUser || !currentStudent) {
    return (
      <div className="bg-[#FAF9F5] py-20 text-center font-sans">
        <p className="text-neutral-500">Secure student login credentials are required to inspect this cockpit.</p>
      </div>
    );
  }

  // Filter applications relative to current logged in student
  const studentApps = applications.filter(app => app.studentId === currentUser.id);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');

    updateStudentProfile({
      college,
      major,
      graduationYear: gradYear,
      skills,
      bio,
      statement,
      linkedinUrl,
      githubUrl
    });

    setSuccessMsg('Your text profile settings have been successfully secured.');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="bg-[#FAF9F5] text-neutral-950 min-h-screen py-10 px-6 sm:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Core Header */}
        <div className="border-b border-neutral-200 pb-8 mb-8 md:flex justify-between items-center bg-white p-8 rounded-2xl shadow-sm">
          <div>
            <div className="flex items-center gap-1.5 mb-1 text-[10px] uppercase tracking-widest font-mono text-amber-800">
              <Shield className="w-3.5 h-3.5 text-amber-600" /> Secure Student Registry
            </div>
            {/* STRICT TEXT ONLY IDENTITY - NO AVATARS! */}
            <h1 className="font-serif text-3xl font-normal tracking-tight text-neutral-900">
              {currentStudent.name}
            </h1>
            <p className="text-xs font-mono text-neutral-500 mt-1 uppercase">
              Cohort: {currentStudent.college} • {currentStudent.major} (Class of {currentStudent.graduationYear})
            </p>
          </div>

          <div className="flex gap-2 font-mono text-[10px] mt-4 md:mt-0">
            <button
              onClick={() => setActiveTab('applications')}
              className={`py-2 px-4 rounded border uppercase transition-all ${
                activeTab === 'applications'
                  ? 'border-neutral-950 bg-neutral-950 text-white font-bold'
                  : 'border-neutral-203 hover:border-neutral-400 hover:bg-neutral-50 bg-white'
              }`}
            >
              My applications ({studentApps.length})
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`py-2 px-4 rounded border uppercase transition-all ${
                activeTab === 'settings'
                  ? 'border-neutral-950 bg-neutral-950 text-white font-bold'
                  : 'border-neutral-203 hover:border-neutral-400 hover:bg-neutral-50 bg-white'
              }`}
            >
              Configure profile
            </button>
          </div>
        </div>

        {successMsg && (
          <div className="mb-6 bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-lg text-xs font-sans text-center">
            {successMsg}
          </div>
        )}

        {/* ========================================================
            TAB 1: DISPATCHED APPLICATIONS LEDGER
           ======================================================== */}
        {activeTab === 'applications' && (
          <div className="space-y-6">
            <h2 className="font-serif text-xl font-normal text-neutral-900 mb-2">
              Dossier & Application Tracking
            </h2>

            {studentApps.length === 0 ? (
              <div className="bg-white border border-neutral-200 rounded-xl p-12 text-center text-neutral-400 font-sans">
                <p className="text-sm">You have not dispatched any selective application files yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {studentApps.map((app) => {
                  const isExpanded = expandedAppId === app.id;
                  
                  // Status designs
                  const statusStyles = {
                    pending: 'border-neutral-300 bg-neutral-50 text-neutral-500',
                    offered: 'border-amber-400 bg-amber-50 text-amber-900 font-bold',
                    rejected: 'border-red-300 bg-red-50 text-red-700',
                    accepted: 'border-emerald-400 bg-emerald-50 text-emerald-800 font-bold'
                  }[app.status];

                  return (
                    <div 
                      key={app.id}
                      className="bg-white border border-neutral-200 rounded-xl p-6"
                    >
                      <div className="sm:flex justify-between items-start gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2 font-mono text-[9px]">
                            <span className="text-neutral-400">RECORD #{app.id.toUpperCase()}</span>
                            <span>•</span>
                            <span className="text-neutral-400">{app.appliedAt.split('T')[0]}</span>
                          </div>
                          
                          <h3 className="font-serif text-base font-semibold text-neutral-950">
                            {app.targetTitle}
                          </h3>
                          <span className="text-[10px] font-mono uppercase text-neutral-400">
                            Target: {app.targetType} Channel
                          </span>
                        </div>

                        {/* Status Label */}
                        <div className="mt-2 sm:mt-0 flex flex-col sm:items-end">
                          <span className={`rounded border text-[9px] font-mono px-2.5 py-0.5 uppercase tracking-widest ${statusStyles}`}>
                            {app.status === 'offered' ? '★ OFFERED' : app.status === 'accepted' ? '✔ ACCEPTED' : app.status}
                          </span>
                        </div>
                      </div>

                      {/* Cover letter expander */}
                      <div className="mt-4 border-t border-neutral-100 pt-3">
                        <button
                          onClick={() => setExpandedAppId(isExpanded ? null : app.id)}
                          className="text-[10px] font-mono text-amber-800 font-bold uppercase transition-colors"
                        >
                          {isExpanded ? '[ HIDE INTENT STATEMENT ]' : '[ INSPECT SENT INTENT STATEMENT ]'}
                        </button>
                        
                        {isExpanded && (
                          <div className="mt-3 bg-neutral-50 rounded-lg p-4 text-xs font-sans text-neutral-600 leading-relaxed max-w-2xl border border-neutral-100">
                            <span className="block font-mono text-[8px] text-neutral-400 uppercase mb-2">Sent Cover Letter Transcript:</span>
                            "{app.coverLetter}"
                          </div>
                        )}
                      </div>

                      {/* Organizer feedback notes */}
                      {app.organizerNotes && (
                        <div className="mt-4 bg-amber-50/50 border border-amber-100 p-4 rounded-lg">
                          <span className="block font-mono text-[8.5px] font-bold text-amber-900 uppercase tracking-widest mb-1.5">
                            Curation Assessment & Evaluation Report
                          </span>
                          <p className="text-xs font-sans text-amber-950 italic leading-relaxed">
                            "{app.organizerNotes}"
                          </p>
                        </div>
                      )}

                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ========================================================
            TAB 2: INTERACTIVE TEXT PROFILE CONFIGURATOR
           ======================================================== */}
        {activeTab === 'settings' && (
          <form onSubmit={handleUpdateProfile} className="bg-white border border-neutral-200 rounded-xl p-8 space-y-6">
            <div className="border-b border-neutral-100 pb-4">
              <h2 className="font-serif text-xl font-normal text-neutral-900 leading-tight">
                Profile Curation Ledger
              </h2>
              <p className="text-neutral-500 text-xs mt-1 font-sans">
                Configure your structured text parameters. Eventia bans icons/photos to isolate credentials with high-couture readability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              
              <div>
                <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1.5">
                  Academic Institution
                </label>
                <input
                  type="text"
                  required
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1.5">
                  Visualized Major
                </label>
                <input
                  type="text"
                  required
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1.5">
                  Graduation Class
                </label>
                <select
                  value={gradYear}
                  onChange={(e) => setGradYear(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none text-neutral-600 font-mono"
                >
                  <option value="2026">2026 (Alumnus)</option>
                  <option value="2027">2027 (Undergrad)</option>
                  <option value="2028">2028 (Sophomore)</option>
                  <option value="2029">2029 (Freshman)</option>
                </select>
              </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1.5">
                  LinkedIn Registry (URL)
                </label>
                <input
                  type="text"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/sophia-yale"
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none font-mono"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1.5">
                  GitHub Ledger (URL)
                </label>
                <input
                  type="text"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/sophia-delegates"
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1.5">
                Comma-separated Disciplines & Skills
              </label>
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="Public Speaking, Geopolitics, Latin, LaTeX, Quantitative Econometrics"
                className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none font-sans"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1.5">
                Summary Bio Narrative
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded p-3 text-xs focus:outline-none resize-none font-sans"
              ></textarea>
            </div>

            <div>
              <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1.5">
                Statement of Curation (Personal Mission) *
              </label>
              <textarea
                required
                rows={5}
                value={statement}
                onChange={(e) => setStatement(e.target.value)}
                className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded p-3 text-xs focus:outline-none resize-none font-sans leading-relaxed"
              ></textarea>
            </div>

            {/* STRICT DISCLOSURE FOR AVATAR LOCK */}
            <div className="bg-neutral-50 p-4 rounded-lg flex items-center gap-3 border border-neutral-200 text-xs text-neutral-500 font-mono">
              <span className="text-amber-800 text-[10px] font-bold">[!] ANTI-AVATAR RESTRICTION TRIGGERED</span>
              <span>Visual initials, round profile icons, or vector portraits are banned from this workspace to preserve editorial quietude. All user identity representation remains text-based.</span>
            </div>

            <div className="pt-2 text-right">
              <button
                type="submit"
                className="bg-neutral-955 bg-neutral-950 hover:bg-neutral-850 text-white font-mono text-[10px] tracking-widest uppercase font-semibold py-3 px-6 rounded transition-colors"
              >
                Secure My Changes
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};

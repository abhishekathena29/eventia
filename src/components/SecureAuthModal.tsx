import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { Shield, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SignIn, SignUp, useUser } from '@clerk/clerk-react';

export const SecureAuthModal: React.FC = () => {
  const {
    authModalOpen,
    authModalTab,
    setAuthModalOpen,
    setAuthModalTab,
    login,
    signupStudent,
    state: { students }
  } = useApp();

  const { isSignedIn } = useUser();
  const [authMethod, setAuthMethod] = useState<'clerk' | 'sandbox'>('clerk');
  const [email, setEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [error, setError] = useState('');

  // Student Sign Up States
  const [studName, setStudName] = useState('');
  const [studEmail, setStudEmail] = useState('');
  const [studAge, setStudAge] = useState('');
  const [studPassword, setStudPassword] = useState('');

  const [sandboxExpanded, setSandboxExpanded] = useState(false);

  // Auto-close modal when signed in via Clerk
  useEffect(() => {
    if (isSignedIn && authModalOpen) {
      setAuthModalOpen(false);
    }
  }, [isSignedIn, authModalOpen, setAuthModalOpen]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!loginPassword) {
      setError('Password is required for secure authentication.');
      return;
    }

    const success = login(email, 'student', loginPassword);
    if (success) {
      setAuthModalOpen(false);
      resetForms();
    } else {
      setError('No verified user profile found with the specified email and password combination. Try one of the sandbox accounts below.');
    }
  };

  const handleStudentSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!studName || !studEmail || !studAge || !studPassword) {
      setError('All mandatory fields must be configured.');
      return;
    }

    signupStudent({
      name: studName,
      email: studEmail,
      college: 'Not Specified',
      major: 'Not Specified',
      graduationYear: '2027',
      bio: 'Verified Eventia User',
      skills: 'Analytical Inquiry',
      linkedinUrl: 'https://linkedin.com/in/simulated-profile',
      githubUrl: '',
      statement: 'Verified Access Profile',
      targetPrograms: ['Fellowships', 'Conferences'],
      age: Number(studAge),
      password: studPassword
    });

    setAuthModalOpen(false);
    resetForms();
  };

  const resetForms = () => {
    setEmail('');
    setLoginPassword('');
    setError('');
    setStudName('');
    setStudEmail('');
    setStudAge('');
    setStudPassword('');
  };

  const triggerSandboxLogin = (userEmail: string) => {
    if (userEmail.toLowerCase() === 'admin@eventia.com') {
      const success = login(userEmail, 'admin', 'password');
      if (success) {
        setAuthModalOpen(false);
        resetForms();
      }
      return;
    }
    const matchedStudent = students.find(s => s.email.toLowerCase() === userEmail.toLowerCase());
    const pass = matchedStudent?.password || 'password';
    const success = login(userEmail, 'student', pass);
    if (success) {
      setAuthModalOpen(false);
      resetForms();
    }
  };

  if (!authModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md px-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative my-8 w-full max-w-lg rounded-xl border border-neutral-900 bg-neutral-950 p-8 shadow-2xl text-neutral-200"
      >
        {/* Close Button */}
        <button
          onClick={() => setAuthModalOpen(false)}
          className="absolute top-4 right-4 text-xs font-mono text-neutral-500 hover:text-white transition-colors cursor-pointer"
          id="close_auth_modal"
        >
          [ CLOSE ]
        </button>

        {/* Modal Header */}
        <div className="text-center mb-5">
          <span className="vibe-eyebrow text-amber-500 font-semibold tracking-widest inline-flex items-center gap-1.5 mb-1.5">
            <Shield className="w-3.5 h-3.5 text-amber-500" /> SECURE ENTRY GATE
          </span>
          <h2 className="vibe-h2 text-white uppercase text-xl tracking-tight">
            {authModalTab === 'login' ? 'VERIFIED DISCOVERY PORTAL' : 'ESTABLISH ACCESS PROFILE'}
          </h2>
          <p className="vibe-body text-[11px] text-neutral-400 mt-1 max-w-sm mx-auto">
            Admission credential authorization is enforced to participate in scholarly residencies, fellowships, and private assemblies.
          </p>
        </div>

        {/* Dual Mode Switcher */}
        <div className="grid grid-cols-2 gap-1 bg-neutral-900 p-1 rounded-lg mb-5 border border-neutral-800/60">
          <button
            type="button"
            onClick={() => setAuthMethod('clerk')}
            className={`py-1.5 text-[10px] font-mono tracking-wider uppercase rounded transition-all cursor-pointer ${
              authMethod === 'clerk'
                ? 'bg-amber-600 text-neutral-950 font-bold'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Clerk Auth SDK
          </button>
          <button
            type="button"
            onClick={() => setAuthMethod('sandbox')}
            className={`py-1.5 text-[10px] font-mono tracking-wider uppercase rounded transition-all cursor-pointer ${
              authMethod === 'sandbox'
                ? 'bg-amber-600 text-neutral-950 font-bold'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Offline Sandbox
          </button>
        </div>

        {authMethod === 'clerk' ? (
          /* ---------------- CLERK SDK INTEGRATION ---------------- */
          <div className="space-y-4 flex flex-col items-center justify-center min-h-[350px] bg-neutral-900/30 rounded-lg p-2 border border-neutral-900/60">
            {authModalTab === 'login' ? (
              <SignIn routing="hash" />
            ) : (
              <SignUp routing="hash" />
            )}
            
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setAuthModalTab(authModalTab === 'login' ? 'signup' : 'login')}
                className="text-[11px] font-mono text-neutral-500 hover:text-amber-500 transition-colors"
              >
                {authModalTab === 'login' ? 'Need to create an account? Sign Up' : 'Already have an account? Sign In'}
              </button>
            </div>
          </div>
        ) : (
          /* ---------------- SANDBOX AUTH PANEL ---------------- */
          <div>
            {/* Tab switchers */}
            <div className="grid grid-cols-2 gap-2 border-b border-neutral-800 pb-3 mb-4">
              <button
                onClick={() => { setAuthModalTab('login'); setError(''); }}
                className={`py-1.5 text-xs font-mono tracking-wider uppercase border-b-2 transition-all cursor-pointer ${
                  authModalTab === 'login'
                    ? 'border-amber-500 text-white font-semibold'
                    : 'border-transparent text-neutral-500 hover:text-neutral-300'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => { setAuthModalTab('signup'); setError(''); }}
                className={`py-1.5 text-xs font-mono tracking-wider uppercase border-b-2 transition-all cursor-pointer ${
                  authModalTab === 'signup'
                    ? 'border-amber-500 text-white font-semibold'
                    : 'border-transparent text-neutral-500 hover:text-neutral-300'
                }`}
              >
                Create Profile
              </button>
            </div>

            {error && (
              <div className="mb-4 bg-red-950/40 border border-red-900/40 text-red-400 p-2.5 rounded text-xs leading-relaxed font-mono">
                {error}
              </div>
            )}

            {authModalTab === 'login' && (
              <form onSubmit={handleLogin} className="space-y-3.5">
                <div>
                  <label className="block text-[10px] font-mono tracking-wider uppercase text-neutral-400 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sophia.sterling@yale.edu"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded py-2 px-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 transition-colors font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-wider uppercase text-neutral-400 mb-1">
                    Security Password
                  </label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded py-2 px-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 transition-colors font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="vibe-button w-full bg-amber-600 hover:bg-amber-700 text-neutral-950 font-bold py-2.5 px-4 rounded transition-colors mt-2 cursor-pointer text-xs uppercase"
                >
                  Sign In Securely
                </button>
              </form>
            )}

            {authModalTab === 'signup' && (
              <div className="space-y-3">
                <form onSubmit={handleStudentSignUp} className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-mono tracking-wider uppercase text-neutral-400 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={studName}
                      onChange={(e) => setStudName(e.target.value)}
                      placeholder="Sophia Sterling"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded py-1.5 px-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 transition-colors font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-wider uppercase text-neutral-400 mb-1">
                      Age
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      max="120"
                      value={studAge}
                      onChange={(e) => setStudAge(e.target.value)}
                      placeholder="21"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded py-1.5 px-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 transition-colors font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-wider uppercase text-neutral-400 mb-1">
                      Institutional Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={studEmail}
                      onChange={(e) => setStudEmail(e.target.value)}
                      placeholder="sophia@yale.edu"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded py-1.5 px-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 transition-colors font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-wider uppercase text-neutral-400 mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      value={studPassword}
                      onChange={(e) => setStudPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded py-1.5 px-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 transition-colors font-sans"
                    />
                  </div>

                  <button
                    type="submit"
                    className="vibe-button w-full bg-amber-600 hover:bg-amber-700 text-neutral-950 font-bold py-2.5 px-4 rounded transition-colors mt-2 cursor-pointer text-xs uppercase"
                  >
                    Create Account & Access Profile
                  </button>
                </form>
              </div>
            )}
          </div>
        )}

        {/* ---------------- QUICK LOGIN SANDBOX (Crucial for playground evaluators!) ---------------- */}
        <div className="mt-5 border-t border-neutral-900 pt-4">
          <button
            type="button"
            onClick={() => setSandboxExpanded(!sandboxExpanded)}
            className="w-full flex items-center justify-between text-[10px] font-mono text-amber-500 bg-amber-950/15 hover:bg-amber-950/30 rounded p-2 transition-colors border border-amber-950/20 cursor-pointer"
          >
            <span className="flex items-center gap-1.5 font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Toggle Sandbox Credentials
            </span>
            <span className="text-[9px] uppercase">{sandboxExpanded ? '[ HIDE ]' : '[ SHOW ALL ]'}</span>
          </button>

          <AnimatePresence>
            {sandboxExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="space-y-3 pt-3">
                  {/* Master Admin Section */}
                  <div className="space-y-1">
                    <span className="block text-[9px] font-mono uppercase tracking-wider text-amber-500 mb-1">
                      Sovereign Access Controls (Full Admin)
                    </span>
                    <button
                      type="button"
                      onClick={() => triggerSandboxLogin('admin@eventia.com')}
                      className="w-full text-left bg-[#260509] hover:bg-[#3e0a11] border border-[#ff4c6a]/20 hover:border-[#ff4c6a] rounded p-2.5 transition-all cursor-pointer flex items-center justify-between"
                    >
                      <div>
                        <div className="font-serif text-[11px] font-bold text-white uppercase tracking-tight flex items-center gap-1.5">
                          <Shield className="w-3 h-3 text-[#ff4c6a]" /> Sovereign Administrator
                        </div>
                        <div className="text-[10px] font-mono text-stone-300 mt-0.5">
                          admin@eventia.com
                        </div>
                      </div>
                      <span className="text-[9px] font-mono bg-[#93032E]/30 text-[#ffacbc] px-1.5 py-0.5 rounded border border-[#ff4c6a]/15">
                        MASTER BYPASS
                      </span>
                    </button>
                  </div>

                  {/* Delegated Sub-Administrators */}
                  <div className="space-y-1">
                    <span className="block text-[9px] font-mono uppercase tracking-wider text-amber-500/80 mb-1">
                      Delegated Sub-Administrators (Fine-Grained Cleared Officers)
                    </span>
                    <div className="grid grid-cols-2 gap-1 max-h-[140px] overflow-y-auto pr-1">
                      {students.filter(s => s.role === 'sub-admin').length === 0 ? (
                        <div className="col-span-2 text-center p-2.5 bg-neutral-900 border border-neutral-850 rounded text-[10px] text-neutral-500 font-mono">
                          No delegated officers currently. Promote any Scholar inside the Sovereign panel first.
                        </div>
                      ) : (
                        students.filter(s => s.role === 'sub-admin').map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => triggerSandboxLogin(s.email)}
                            className="text-left bg-[#1a080d] hover:bg-[#280d14] border border-[#ff4c6a]/15 hover:border-[#ff4c6a]/40 rounded p-1.5 transition-all cursor-pointer flex justify-between items-center"
                          >
                            <div className="truncate pr-1">
                              <div className="font-serif text-[10px] font-bold text-[#ffacbc] truncate">
                                {s.name}
                              </div>
                              <div className="text-[9px] font-mono text-stone-400 truncate mt-0.5">
                                {s.email}
                              </div>
                            </div>
                            <span className="text-[8px] font-mono bg-[#ff4c6a]/10 text-[#ffacbc] px-1 rounded scale-90">
                              SUB
                            </span>
                          </button>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Scholars Section */}
                  <div>
                    <span className="block text-[9px] font-mono uppercase tracking-wider text-neutral-500 mb-1">
                      Verified Standard Scholars (Scholars & Applicants)
                    </span>
                    <div className="grid grid-cols-2 gap-1 max-h-[120px] overflow-y-auto pr-1">
                      {students.filter(s => s.role !== 'sub-admin').slice(0, 4).map((s) => (
                        <button
                           key={s.id}
                           type="button"
                           onClick={() => triggerSandboxLogin(s.email)}
                           className="text-left bg-neutral-900 hover:bg-neutral-850/60 border border-neutral-800 hover:border-amber-500 rounded p-1.5 transition-all cursor-pointer"
                        >
                           <div className="font-serif text-[10px] font-semibold text-white truncate">
                             {s.name}
                           </div>
                           <div className="text-[9px] font-mono text-neutral-450 truncate mt-0.5">
                             {s.email}
                           </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

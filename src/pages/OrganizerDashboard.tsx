import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EventOpportunity, LongTermOpportunity, UserRole } from '../types';
import { Shield, Sparkles, Building, Briefcase, Plus, Check, X, AlertCircle } from 'lucide-react';

export const OrganizerDashboard: React.FC = () => {
  const { 
    currentUser, 
    currentOrganizer, 
    state: { applications, events, opportunities },
    createEvent,
    createLongTermOpportunity,
    updateApplicationStatus,
    updateOrganizerProfile
  } = useApp();

  const [activeTab, setActiveTab] = useState<'applicants' | 'create' | 'settings'>('applicants');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // ----------------------------------------
  // ONBOARDING STATES (For uncompleted users)
  // ----------------------------------------
  const [obOrgName, setObOrgName] = useState(currentOrganizer?.organizationName || '');
  const [obSector, setObSector] = useState(currentOrganizer?.sector || '');
  const [obDomain, setObDomain] = useState(currentOrganizer?.domain || '');
  const [obMission, setObMission] = useState(currentOrganizer?.mission || '');

  // ----------------------------------------
  // CREATION FLOW STATES
  // ----------------------------------------
  const creationType = 'event';
  
  // Event state
  const [evTitle, setEvTitle] = useState('');
  const [evType, setEvType] = useState<'creativity' | 'activity' | 'service'>('creativity');
  const [evDate, setEvDate] = useState('2026-10-12 to 2026-10-16');
  const [evLoc, setEvLoc] = useState('');
  const [evDesc, setEvDesc] = useState('');
  const [evFull, setEvFull] = useState('');
  const [evEligibility, setEvEligibility] = useState('');
  const [evDeadline, setEvDeadline] = useState('2026-09-15');
  const [evFee, setEvFee] = useState('$150');
  const [evMaxUnits, setEvMaxUnits] = useState(50);
  const [evTags, setEvTags] = useState('');

  // Opportunity state
  const [opTitle, setOpTitle] = useState('');
  const [opType, setOpType] = useState<'fellowship' | 'internship' | 'research' | 'scholarship' | 'leadership_program' | 'ambassador_program'>('fellowship');
  const [opDuration, setOpDuration] = useState('3 Months');
  const [opLoc, setOpLoc] = useState('');
  const [opStipend, setOpStipend] = useState('$3,500 / month');
  const [opDesc, setOpDesc] = useState('');
  const [opFull, setOpFull] = useState('');
  const [opEligibility, setOpEligibility] = useState('');
  const [opDeadline, setOpDeadline] = useState('2026-09-01');
  const [opTags, setOpTags] = useState('');

  // Appraisal states
  const [reviewerNotes, setReviewerNotes] = useState<{ [appId: string]: string }>({});
  const [expandedAppId, setExpandedAppId] = useState<string | null>(null);

  if (!currentUser || !currentOrganizer) {
    return (
      <div className="bg-[#FAF9F5] py-20 text-center font-sans">
        <p className="text-neutral-500 font-serif">Secure organizer credentials are required to inspect this control deck.</p>
      </div>
    );
  }

  // 1. CHECK ONBOARDING COMPLETENESS
  const isProfileIncomplete = !currentOrganizer.organizationName || !currentOrganizer.mission || !currentOrganizer.sector;

  const handleOnboardingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!obOrgName || !obSector || !obDomain || !obMission) {
      setErrorMsg('All fields must be declared to secure verification.');
      return;
    }

    updateOrganizerProfile({
      organizationName: obOrgName,
      sector: obSector,
      domain: obDomain,
      mission: obMission
    });

    setSuccessMsg('Organizer Onboarding Complete! Welcome to the Eventia Curation Circle.');
    setErrorMsg('');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  // ----------------------------------------
  // ACTIONS SUBMIT
  // ----------------------------------------
  const handleCreateSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    if (creationType === 'event') {
      if (!evTitle || !evLoc || !evDesc || !evFull || !evEligibility) {
        setErrorMsg('All parameters are required to finalize the post.');
        return;
      }

      createEvent({
        title: evTitle,
        type: evType,
        date: evDate,
        location: evLoc,
        description: evDesc,
        fullDescription: evFull,
        eligibility: evEligibility,
        applicationDeadline: evDeadline,
        fee: evFee,
        maxParticipants: Number(evMaxUnits),
        tags: evTags ? evTags.split(',').map(t => t.trim()) : ['Selective', 'Diplomacy'],
        isFeatured: false
      });

      setSuccessMsg(`Elite Live Event "${evTitle}" published dynamically inside the directory.`);
      resetEventForm();
    } else {
      if (!opTitle || !opLoc || !opDesc || !opFull || !opEligibility) {
        setErrorMsg('All residency parameters are mandatory.');
        return;
      }

      createLongTermOpportunity({
        title: opTitle,
        type: opType,
        duration: opDuration,
        location: opLoc,
        stipend: opStipend,
        description: opDesc,
        fullDescription: opFull,
        eligibility: opEligibility,
        applicationDeadline: opDeadline,
        isFeatured: false,
        tags: opTags ? opTags.split(',').map(t => t.trim()) : ['Funded Residency', 'Economics']
      });

      setSuccessMsg(`Long-Term Opportunity "${opTitle}" compiled and published inside our ledger.`);
      resetOpportunityForm();
    }

    setActiveTab('applicants');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const resetEventForm = () => {
    setEvTitle('');
    setEvLoc('');
    setEvDesc('');
    setEvFull('');
    setEvEligibility('');
    setEvTags('');
  };

  const resetOpportunityForm = () => {
    setOpTitle('');
    setOpLoc('');
    setOpDesc('');
    setOpFull('');
    setOpEligibility('');
    setOpTags('');
  };

  // Filter applications targeted at THIS organizer's items
  const activeEventIds = events.filter(e => e.organizerId === currentOrganizer.id).map(e => e.id);
  const activeOppIds = opportunities.filter(o => o.organizerId === currentOrganizer.id).map(o => o.id);
  const activeTargetIds = [...activeEventIds, ...activeOppIds];

  const targetApplications = applications.filter(app => activeTargetIds.includes(app.targetId));

  const handleDecision = (appId: string, status: 'offered' | 'rejected' | 'accepted') => {
    const note = reviewerNotes[appId] || '';
    updateApplicationStatus(appId, status, note);
    
    // Clear decision notepad
    setReviewerNotes(prev => {
      const copy = { ...prev };
      delete copy[appId];
      return copy;
    });

    setSuccessMsg(`Status for dossier record #${appId.slice(-6)} set to "${status}" successfully.`);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  // Profile Onboarding Form for incomplete organizers
  if (isProfileIncomplete) {
    return (
      <div className="bg-[#FAF9F5] py-16 px-6 sm:px-8 min-h-screen flex items-center justify-center">
        <div className="bg-white border border-neutral-200 rounded-2xl p-8 max-w-lg w-full shadow-lg">
          
          <div className="text-center mb-6">
            <Building className="w-10 h-10 text-amber-700 mx-auto mb-2" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#9d5b0f] font-bold">
              Step 01: License Alignment Setup
            </span>
            <h2 className="font-serif text-3xl font-normal text-neutral-950 mt-1">
              Organizer Onboarding
            </h2>
            <p className="text-neutral-500 text-xs mt-1 font-sans">
              To publish opportunities in Eventia, secure your organizational profile details.
            </p>
          </div>

          <form onSubmit={handleOnboardingSubmit} className="space-y-4">
            {errorMsg && (
              <div className="bg-red-50 text-red-700 p-3 rounded-lg border border-red-100 text-xs font-sans">
                {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                Official Organization Name *
              </label>
              <input
                type="text"
                required
                value={obOrgName}
                onChange={(e) => setObOrgName(e.target.value)}
                placeholder="e.g. Stanford Web3 Initiative"
                className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-900 rounded p-2.5 text-xs text-neutral-900 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                  Representative Sector *
                </label>
                <input
                  type="text"
                  required
                  value={obSector}
                  onChange={(e) => setObSector(e.target.value)}
                  placeholder="e.g., Deep Tech & Cryptography"
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-900 rounded p-2.5 text-xs text-neutral-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                  Curation Web Domain *
                </label>
                <input
                  type="text"
                  required
                  value={obDomain}
                  onChange={(e) => setObDomain(e.target.value)}
                  placeholder="e.g. stanfordweb3.org"
                  className="w-full bg-white border border-neutral-200 focus:border-neutral-900 rounded p-2.5 text-xs text-neutral-900 focus:outline-none font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                Organizational Mission Narrative *
              </label>
              <textarea
                required
                rows={4}
                value={obMission}
                onChange={(e) => setObMission(e.target.value)}
                placeholder="Declare the developmental focus metrics or research parameters your lab maintains..."
                className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-900 rounded p-3 text-xs text-neutral-900 focus:outline-none resize-none font-sans"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-700 hover:bg-amber-800 text-white font-mono text-xs font-bold tracking-widest uppercase py-3.5 rounded"
            >
              Secure Institutional License
            </button>
          </form>

        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F5] text-neutral-950 min-h-screen py-10 px-6 sm:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Organizer Header */}
        <div className="bg-white border border-neutral-200 rounded-2xl p-8 mb-8 md:flex justify-between items-center shadow-sm">
          <div>
            <div className="flex items-center gap-1 bg-purple-50 text-purple-950 border border-purple-200 rounded-full px-2.5 py-0.5 text-[9px] font-mono tracking-widest uppercase w-max mb-3">
              <Building className="w-3.5 h-3.5 text-purple-700" /> Verified Organizer Cockpit
            </div>
            
            {/* STRICT TEXT ONLY REPRSENTATION */}
            <h1 className="font-serif text-3xl font-normal text-neutral-900">
              {currentOrganizer.organizationName}
            </h1>
            <p className="text-xs font-mono text-neutral-400 mt-1 uppercase">
              Managing Director: {currentOrganizer.name} ({currentOrganizer.email}) • Domain: {currentOrganizer.domain}
            </p>
          </div>

          <div className="flex gap-2 font-mono text-[10px] mt-4 md:mt-0">
            <button
              onClick={() => setActiveTab('applicants')}
              className={`py-2 px-4 rounded border uppercase transition-all flex items-center gap-1.5 ${
                activeTab === 'applicants'
                  ? 'border-neutral-950 bg-neutral-950 text-white font-bold'
                  : 'border-neutral-200 hover:border-neutral-400 bg-white text-neutral-500'
              }`}
            >
              Review Dossiers ({targetApplications.length})
            </button>
            <button
              onClick={() => setActiveTab('create')}
              className={`py-2 px-4 rounded border uppercase transition-all flex items-center gap-1.5 ${
                activeTab === 'create'
                  ? 'border-neutral-950 bg-neutral-950 text-white font-bold'
                  : 'border-neutral-200 hover:border-neutral-400 bg-white text-neutral-500'
              }`}
            >
              <Plus className="w-3.5 h-3.5" /> Publish Listings
            </button>
          </div>
        </div>

        {successMsg && (
          <div className="mb-6 bg-emerald-50 border border-emerald-250 text-emerald-800 p-4 rounded-lg text-xs font-sans text-center">
            {successMsg}
          </div>
        )}

        {errorMsg && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg text-xs font-sans text-center">
            {errorMsg}
          </div>
        )}

        {/* ========================================================
            TAB 1: REVIEW DOSSIERS & APPRAISAL
           ======================================================== */}
        {activeTab === 'applicants' && (
          <div className="space-y-6">
            <h2 className="font-serif text-xl font-normal text-neutral-950 mb-2">
              Student Application Appraisal Ledger
            </h2>

            {targetApplications.length === 0 ? (
              <div className="bg-white border border-neutral-250 rounded-xl p-16 text-center text-neutral-400 font-sans">
                <AlertCircle className="w-8 h-8 text-neutral-300 mx-auto mb-3" />
                <p className="text-sm font-semibold">No user dossier application files registered for appraisal yet.</p>
                <p className="text-xs text-neutral-550 mt-1">Create and publish events or fellowships to invite applications of candidate pools.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {targetApplications.map((app) => {
                  const isExpanded = expandedAppId === app.id;
                  const personalNotes = reviewerNotes[app.id] || '';

                  return (
                    <div 
                      key={app.id}
                      className="bg-white border border-neutral-200 rounded-xl p-6"
                    >
                      <div className="sm:flex justify-between items-start gap-4 mb-4">
                        <div>
                          <span className="inline-block border border-neutral-200 bg-neutral-50 rounded text-[8.5px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 mb-1.5">
                            Target: {app.targetTitle}
                          </span>
                          
                          <h3 className="font-serif text-lg font-bold text-neutral-950">
                            {app.studentName}
                          </h3>
                          <p className="text-[10px] font-mono text-neutral-500 uppercase">
                            Institution: {app.studentCollege}
                          </p>
                        </div>

                        <div className="mt-2 sm:mt-0 flex flex-col sm:items-end font-mono text-[9px] text-right">
                          <span className="text-neutral-400">FILED: {app.appliedAt.split('T')[0]}</span>
                          <span className={`block font-bold uppercase py-1 mt-1 rounded text-[8.5px] tracking-wider uppercase ${
                            app.status === 'offered' ? 'text-[#c47115]' : app.status === 'accepted' ? 'text-emerald-700' : app.status === 'rejected' ? 'text-red-700' : 'text-neutral-500'
                          }`}>
                            CURRENT: {app.status}
                          </span>
                        </div>
                      </div>

                      {/* Expand Cover Letter */}
                      <div className="bg-neutral-50 rounded-lg p-4 mb-4 border border-neutral-100">
                        <button
                          onClick={() => setExpandedAppId(isExpanded ? null : app.id)}
                          className="flex justify-between w-full hover:text-amber-800 transition-colors font-mono text-[10px] uppercase font-bold"
                        >
                          <span>[ Intent Cover Letter Transcript ]</span>
                          <span>{isExpanded ? 'Collapse' : 'Expand Statement'}</span>
                        </button>
                        
                        {(isExpanded || applications.length === 1) && (
                          <p className="text-xs font-sans text-neutral-600 leading-relaxed mt-2 italic">
                            "{app.coverLetter}"
                          </p>
                        )}
                      </div>

                      {/* Review Appraisal Control */}
                      <div className="border-t border-neutral-100 pt-4 space-y-3">
                        <label className="block text-[9px] font-mono tracking-widest text-[#a15f12] uppercase font-bold">
                          Appraisal Notes & Feedback Commentary
                        </label>
                        <input
                          type="text"
                          value={personalNotes}
                          onChange={(e) => setReviewerNotes({ ...reviewerNotes, [app.id]: e.target.value })}
                          placeholder="e.g. Solid reference. Offering placement inside Geneva delegation."
                          className="w-full bg-neutral-50 border border-neutral-300 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none"
                        />

                        <div className="flex gap-2">
                          <button
                            onClick={() => handleDecision(app.id, 'offered')}
                            className="bg-amber-600 hover:bg-amber-700 text-white font-mono text-[9px] tracking-widest uppercase font-bold px-3 py-1.5 rounded flex items-center gap-1"
                          >
                            <Sparkles className="w-3 h-3 text-white" /> Offer Placement
                          </button>
                          <button
                            onClick={() => handleDecision(app.id, 'accepted')}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-[9px] tracking-widest uppercase font-bold px-3 py-1.5 rounded flex items-center gap-1"
                          >
                            <Check className="w-3 h-3" /> Confirm Seat
                          </button>
                          <button
                            onClick={() => handleDecision(app.id, 'rejected')}
                            className="border border-red-200 text-red-600 hover:bg-red-50 font-mono text-[9px] tracking-widest uppercase font-bold px-3 py-1.5 rounded flex items-center gap-1"
                          >
                            <X className="w-3 h-3" /> Decline File
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ========================================================
            TAB 2: MULTI-STEP CREATION FLOW (Dynamic publish)
           ======================================================== */}
        {activeTab === 'create' && (
          <div className="bg-white border border-neutral-200 rounded-xl p-8 space-y-6">
            <div className="border-b border-neutral-105 pb-4">
              <h2 className="font-serif text-xl font-normal text-neutral-900 leading-tight">
                Publish Listings Channel
              </h2>
              <p className="text-neutral-500 text-xs font-sans mt-0.5">
                Manuscript compilation framework. Author a new live curated academic event.
              </p>
            </div>

            {/* FORM CONSTITUTION */}
            <form onSubmit={handleCreateSubmission} className="space-y-4">
              
              {creationType === 'event' ? (
                // ---------------- LIVE EVENT CREATE ----------------
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                        Convention Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={evTitle}
                        onChange={(e) => setEvTitle(e.target.value)}
                        placeholder="e.g. Geneva Global Mediation Assembly"
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                        Convention Format Category
                      </label>
                      <select
                        value={evType}
                        onChange={(e: any) => setEvType(e.target.value)}
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none text-neutral-600 font-mono"
                      >
                        <option value="creativity">Creativity</option>
                        <option value="activity">Activity</option>
                        <option value="service">Service</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                        Physical Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={evLoc}
                        onChange={(e) => setEvLoc(e.target.value)}
                        placeholder="Geneva, Switzerland"
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                        Date Duration Scope *
                      </label>
                      <input
                        type="text"
                        required
                        value={evDate}
                        onChange={(e) => setEvDate(e.target.value)}
                        placeholder="2026-10-12 to 2026-10-16"
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none focus:bg-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                        Admission fee Structure *
                      </label>
                      <input
                        type="text"
                        required
                        value={evFee}
                        onChange={(e) => setEvFee(e.target.value)}
                        placeholder="$120 - Supported Board"
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none focus:bg-white font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                        Application Deadline Lock *
                      </label>
                      <input
                        type="date"
                        required
                        value={evDeadline}
                        onChange={(e) => setEvDeadline(e.target.value)}
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none focus:bg-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                        Maximum Cohort Capacity *
                      </label>
                      <input
                        type="number"
                        required
                        value={evMaxUnits}
                        onChange={(e) => setEvMaxUnits(Number(e.target.value))}
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none focus:bg-white font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                      Target Tags (Comma Separated)
                    </label>
                    <input
                      type="text"
                      value={evTags}
                      onChange={(e) => setEvTags(e.target.value)}
                      placeholder="Diplomacy, Public Law, Treaties"
                      className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                      Brief Outline Description *
                    </label>
                    <input
                      type="text"
                      required
                      value={evDesc}
                      onChange={(e) => setEvDesc(e.target.value)}
                      placeholder="A prestigious 4-day mediation council drafting sovereign climate boundaries..."
                      className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                      Exhaustive Narrative Agenda Details *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={evFull}
                      onChange={(e) => setEvFull(e.target.value)}
                      placeholder="Describe the overall curriculum of the convention, expected papers, available board library indexes..."
                      className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded p-3 text-xs focus:outline-none resize-none font-sans"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                      Vetting Eligibility parameters *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={evEligibility}
                      onChange={(e) => setEvEligibility(e.target.value)}
                      placeholder="Open exclusively to upper level international law, security or statistics student scholars..."
                      className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded p-3 text-xs focus:outline-none resize-none font-sans"
                    ></textarea>
                  </div>

                </div>
              ) : (
                // ---------------- LONG OPPORTUNITY CREATE ----------------
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                        Residency Portfolio Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={opTitle}
                        onChange={(e) => setOpTitle(e.target.value)}
                        placeholder="e.g. Swiss Glaciology Resident Fellowship"
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                        Curation Program Category
                      </label>
                      <select
                        value={opType}
                        onChange={(e: any) => setOpType(e.target.value)}
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none text-neutral-600 font-mono"
                      >
                        <option value="fellowship">High Resident Fellowship</option>
                        <option value="internship">Stipendiary Internship</option>
                        <option value="research">Scientific Research Program</option>
                        <option value="scholarship">Endowed Tuition Scholarship</option>
                        <option value="leadership_program">Executive Leadership Program</option>
                        <option value="ambassador_program">Sovereign Ambassador Program</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                        Location / Model Style *
                      </label>
                      <input
                        type="text"
                        required
                        value={opLoc}
                        onChange={(e) => setOpLoc(e.target.value)}
                        placeholder="Davos, Switzerland (Hybrid)"
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                        Contract Term Duration *
                      </label>
                      <input
                        type="text"
                        required
                        value={opDuration}
                        onChange={(e) => setOpDuration(e.target.value)}
                        placeholder="6 Months"
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none focus:bg-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                        Stipend / Endowment Allowance *
                      </label>
                      <input
                        type="text"
                        required
                        value={opStipend}
                        onChange={(e) => setOpStipend(e.target.value)}
                        placeholder="CHF 4,200 / month + travel"
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none focus:bg-white font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                        Secure Deadlines Lock *
                      </label>
                      <input
                        type="date"
                        required
                        value={opDeadline}
                        onChange={(e) => setOpDeadline(e.target.value)}
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none focus:bg-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                        Cohort Tags (Comma Separated)
                      </label>
                      <input
                        type="text"
                        value={opTags}
                        onChange={(e) => setOpTags(e.target.value)}
                        placeholder="Ecology, Physical Research, Swiss Alps"
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                      Brief Summary Outline *
                    </label>
                    <input
                      type="text"
                      required
                      value={opDesc}
                      onChange={(e) => setOpDesc(e.target.value)}
                      placeholder="A prestigious residency tracking crevasse hydrology models inside high alpine glaciers..."
                      className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded py-2 px-3 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                      Detailed Narrative specs *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={opFull}
                      onChange={(e) => setOpFull(e.target.value)}
                      placeholder="Describe the operational curriculum, stipend structure details, target academic credits applicable details..."
                      className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded p-3 text-xs focus:outline-none resize-none font-sans"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-1">
                      Selective Vetting Eligibility criteria *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={opEligibility}
                      onChange={(e) => setOpEligibility(e.target.value)}
                      placeholder="Must map past engineering hardware, physics structures or relevant GIS portfolios..."
                      className="w-full bg-neutral-50 border border-neutral-200 focus:border-neutral-950 rounded p-3 text-xs focus:outline-none resize-none font-sans"
                    ></textarea>
                  </div>

                </div>
              )}

              <hr className="border-neutral-150 pt-2" />

              <div className="text-right">
                <button
                  type="submit"
                  className="bg-neutral-950 hover:bg-neutral-850 text-white font-mono text-[10px] tracking-widest uppercase font-bold py-3.5 px-6 rounded transition-all"
                >
                  Compile & Deploy Manuscript
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};

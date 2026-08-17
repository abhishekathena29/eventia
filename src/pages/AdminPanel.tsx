import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Shield, Sparkles, Building, Trash2, CheckCircle, XCircle, Users, BookOpen, 
  Award, FileText, Image, Edit, Plus, Check, X, Star, MessageSquare, Tag, 
  Eye, EyeOff, AlertTriangle, ChevronUp, ChevronDown, Settings, Mail, Phone, 
  Instagram, Twitter, Linkedin, Search, Filter, Compass, DollarSign, Calendar, MapPin
} from 'lucide-react';
import { EventOpportunity, StudentProfile, OrganizerProfile, Review, FAQItem, PlatformCategory } from '../types';

export const AdminPanel: React.FC = () => {
  const { 
    currentUser, 
    state,
    updatePlatformSettings,
    updateEventDetails,
    adminCreateEvent,
    adminCreateSubAdmin,
    updateUserProfile,
    deleteUserAdmin,
    moderateReview,
    toggleVerification,
    deleteItem,
    updateAboutUs
  } = useApp();

  // Current subtab in the layout deck
  const [activeTab, setActiveTab] = useState<'analytics' | 'subadmins' | 'events' | 'users' | 'website' | 'categories' | 'reviews' | 'rules'>('analytics');
  
  // Status and feedback alerts
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Sub-admin Invitation & Management State
  const [inviteSubAdminEmail, setInviteSubAdminEmail] = useState('');
  const [inviteSubAdminPermissions, setInviteSubAdminPermissions] = useState<string[]>([
    'manage_events',
    'manage_users',
    'manage_verification',
    'manage_about_us'
  ]);
  const [editingSubAdminId, setEditingSubAdminId] = useState<string | null>(null);
  const [editingSubAdminPermissions, setEditingSubAdminPermissions] = useState<string[]>([]);

  // ----------------------------------------------------
  // GENERAL FILTERS & SEARCH STATES
  // ----------------------------------------------------
  const [eventSearch, setEventSearch] = useState('');
  const [eventCategoryFilter, setEventCategoryFilter] = useState('all');
  const [eventStatusFilter, setEventStatusFilter] = useState('all');

  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('all');
  const [userStatusFilter, setUserStatusFilter] = useState('all');

  // ----------------------------------------------------
  // CREATE/EDIT EVENT FORM STATES
  // ----------------------------------------------------
  const [showEventModal, setShowEventModal] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);

  const [formEventTitle, setFormEventTitle] = useState('');
  const [formEventType, setFormEventType] = useState('creativity');
  const [formEventDate, setFormEventDate] = useState('2026-10-12 to 2026-10-16');
  const [formEventLoc, setFormEventLoc] = useState('');
  const [formEventDesc, setFormEventDesc] = useState('');
  const [formEventFullDesc, setFormEventFullDesc] = useState('');
  const [formEventEligibility, setFormEventEligibility] = useState('');
  const [formEventDeadline, setFormEventDeadline] = useState('2026-09-30');
  const [formEventFee, setFormEventFee] = useState('Free');
  const [formEventIsFeatured, setFormEventIsFeatured] = useState(false);
  const [formEventTags, setFormEventTags] = useState('');
  const [formEventMaxPart, setFormEventMaxPart] = useState(200);
  const [formEventBanner, setFormEventBanner] = useState('');
  const [formEventTiming, setFormEventTiming] = useState('09:00 AM - 05:00 PM CET');
  const [formEventRegLink, setFormEventRegLink] = useState('');
  const [formEventStatus, setFormEventStatus] = useState<'published' | 'draft'>('published');
  const [formEventIsVerified, setFormEventIsVerified] = useState(true);

  // ----------------------------------------------------
  // EDIT USER FORM STATES
  // ----------------------------------------------------
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editingUserRole, setEditingUserRole] = useState<'student' | 'organizer'>('student');

  const [formUserName, setFormUserName] = useState('');
  const [formUserEmail, setFormUserEmail] = useState('');
  const [formUserSecondary, setFormUserSecondary] = useState(''); // College (for Student) or Organization Name (for Org)
  const [formUserBio, setFormUserBio] = useState('');
  const [formUserVerification, setFormUserVerification] = useState(false);
  const [formUserStatus, setFormUserStatus] = useState<'active' | 'suspended' | 'banned'>('active');
  const [formUserPrivilege, setFormUserPrivilege] = useState<'student' | 'sub-admin' | 'admin'>('student');

  // ----------------------------------------------------
  // CATEGORY FORM STATES
  // ----------------------------------------------------
  const [newCatLabel, setNewCatLabel] = useState('');
  const [newCatValue, setNewCatValue] = useState('');
  const [renamingCatId, setRenamingCatId] = useState<string | null>(null);
  const [renamingCatLabel, setRenamingCatLabel] = useState('');

  // ----------------------------------------------------
  // EDITORIAL HERO / STATS FORM STATES
  // ----------------------------------------------------
  const [heroTitle, setHeroTitle] = useState(state.settings?.heroTitle || '');
  const [heroSubtext, setHeroSubtext] = useState(state.settings?.heroSubtext || '');
  const [heroMainCta, setHeroMainCta] = useState(state.settings?.heroMainCta || 'Explore Portfolios');
  const [heroSecCta, setHeroSecCta] = useState(state.settings?.heroSecCta || 'Charter Manifesto');
  const [bannerImage, setBannerImage] = useState(state.settings?.bannerImage || '');
  
  const [supportEmail, setSupportEmail] = useState(state.settings?.supportEmail || 'chancellor@eventia.com');
  const [contactPhone, setContactPhone] = useState(state.settings?.contactPhone || '+41 (22) 730-8111');
  const [instagramHandle, setInstagramHandle] = useState(state.settings?.instagramHandle || 'eventia.hq');
  const [twitterHandle, setTwitterHandle] = useState(state.settings?.twitterHandle || 'eventia_conclave');
  const [linkedinUrl, setLinkedinUrl] = useState(state.settings?.linkedinUrl || '');
  const [copyrightText, setCopyrightText] = useState(state.settings?.copyrightText || '');

  const [statsScholarCount, setStatsScholarCount] = useState(state.settings?.statsScholarCount || 304);
  const [statsAssetCount, setStatsAssetCount] = useState(state.settings?.statsAssetCount || 154);
  const [statsMatchPercentage, setStatsMatchPercentage] = useState(state.settings?.statsMatchPercentage || '94%');

  // Founder and About editorial states
  const [founderName, setFounderName] = useState(state.aboutUs?.founderName || 'Eleanor Vance');
  const [founderTitle, setFounderTitle] = useState(state.aboutUs?.founderTitle || 'Sole Founder & Chancellor');
  const [founderDescription, setFounderDescription] = useState(state.aboutUs?.founderDescription || 'Eleanor Vance spent decades curating diplomatic registries across Western Europe...');
  const [founderImage, setFounderImage] = useState(state.aboutUs?.founderImage || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600');
  const [teamDescription, setTeamDescription] = useState(state.aboutUs?.teamDescription || 'A hand-selected panel curating elite academic events, sports, and Hackathons.');
  const [backgroundContent, setBackgroundContent] = useState(state.aboutUs?.backgroundContent || 'Established in Geneva, CH under strict privacy and aesthetic guidelines.');

  // FAQ CRUD states
  const [newFaqQuestion, setNewFaqQuestion] = useState('');
  const [newFaqAnswer, setNewFaqAnswer] = useState('');

  // ----------------------------------------------------
  // SYSTEM PRE-CONDITIONS
  // ----------------------------------------------------
  if (!currentUser) {
    return (
      <div className="bg-[#0e0204] text-[#ffd0d9] py-20 text-center font-sans min-h-screen flex items-center justify-center">
        <div className="max-w-md p-8 bg-black/60 border border-[#4a1c22] rounded-xl space-y-4">
          <AlertTriangle className="w-12 h-12 text-[#ff4c6a] mx-auto animate-bounce" />
          <p className="text-sm font-serif">Executive administrator credentials are required to index this console.</p>
        </div>
      </div>
    );
  }

  // Privilege restriction: Sub-admins only view restricted tools
  const isMasterAdmin = currentUser.role === 'admin' && currentUser.email === 'admin@eventia.com';
  const isAdminOrSubAdmin = currentUser.role === 'admin' || currentUser.role === 'student' || currentUser.role === 'sub-admin';
  
  // Checking custom privileges from State
  const dbStudent = state.students.find(s => s.id === currentUser.id);
  const hasSubAdminPrivileges = dbStudent?.role === 'sub-admin' || currentUser.role === 'admin' || currentUser.role === 'sub-admin';

  // Fine-grained permission mapping
  const subAdminPermissions = dbStudent?.subAdminPermissions || (dbStudent?.role === 'sub-admin' ? ['manage_events', 'manage_users', 'manage_verification', 'manage_about_us'] : []);
  const hasEventPermission = isMasterAdmin || subAdminPermissions.includes('manage_events');
  const hasUserPermission = isMasterAdmin || subAdminPermissions.includes('manage_users');
  const hasVerificationPermission = isMasterAdmin || subAdminPermissions.includes('manage_verification');
  const hasAboutUsPermission = isMasterAdmin || subAdminPermissions.includes('manage_about_us');

  if (!hasSubAdminPrivileges) {
    return (
      <div className="bg-[#0e0204] text-[#ffd0d9] py-20 text-center font-sans min-h-screen flex items-center justify-center">
        <div className="max-w-md p-8 bg-black/60 border border-[#4a1c22] rounded-xl space-y-4">
          <AlertTriangle className="w-12 h-12 text-[#ff4c6a] mx-auto animate-bounce" />
          <p className="text-sm font-serif">Authorized Clearance required. You currently have a standard explorer profile.</p>
        </div>
      </div>
    );
  }

  // Auto-redirect sub-admin if on an unauthorized tab
  React.useEffect(() => {
    const allowedTabs = [];
    if (isMasterAdmin) {
      allowedTabs.push('analytics', 'subadmins', 'events', 'users', 'website', 'categories', 'reviews', 'rules');
    } else {
      if (hasEventPermission) allowedTabs.push('events');
      if (hasUserPermission) allowedTabs.push('users');
      if (hasAboutUsPermission) allowedTabs.push('website');
    }
    
    if (allowedTabs.length > 0 && !allowedTabs.includes(activeTab)) {
      setActiveTab(allowedTabs[0] as any);
    }
  }, [isMasterAdmin, hasEventPermission, hasUserPermission, hasAboutUsPermission, activeTab]);

  // Show status triggers
  const triggerSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const triggerError = (msg: string) => {
    setErrorMsg(msg);
    setTimeout(() => setErrorMsg(''), 4000);
  };

  // ----------------------------------------------------
  // EVENT FORM HANDLERS
  // ----------------------------------------------------
  const handleOpenCreateEvent = () => {
    setEditingEventId(null);
    setFormEventTitle('');
    setFormEventType(state.settings?.categories[0]?.value || 'creativity');
    setFormEventDate('2026-10-12 to 2026-10-16');
    setFormEventLoc('');
    setFormEventDesc('');
    setFormEventFullDesc('');
    setFormEventEligibility('Verified Scholars and high-potential researchers.');
    setFormEventDeadline('2026-09-30');
    setFormEventFee('Free');
    setFormEventIsFeatured(false);
    setFormEventTags('');
    setFormEventMaxPart(200);
    setFormEventBanner('');
    setFormEventTiming('09:00 AM - 05:00 PM CET');
    setFormEventRegLink('');
    setFormEventStatus('published');
    setFormEventIsVerified(true);
    setShowEventModal(true);
  };

  const handleOpenEditEvent = (ev: EventOpportunity) => {
    setEditingEventId(ev.id);
    setFormEventTitle(ev.title);
    setFormEventType(ev.type);
    setFormEventDate(ev.date);
    setFormEventLoc(ev.location);
    setFormEventDesc(ev.description);
    setFormEventFullDesc(ev.fullDescription);
    setFormEventEligibility(ev.eligibility);
    setFormEventDeadline(ev.applicationDeadline);
    setFormEventFee(ev.fee);
    setFormEventIsFeatured(ev.isFeatured);
    setFormEventTags(ev.tags.join(', '));
    setFormEventMaxPart(ev.maxParticipants);
    setFormEventBanner(ev.bannerImage || '');
    setFormEventTiming(ev.timing || '09:00 AM - 05:00 PM CET');
    setFormEventRegLink(ev.registrationLink || '');
    setFormEventStatus(ev.status || 'published');
    setFormEventIsVerified(ev.isVerified ?? true);
    setShowEventModal(true);
  };

  const handleSaveEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!hasEventPermission) {
      triggerError("Security Alert: Event catalog modifications are restricted under current clearances.");
      return;
    }

    // Verify verification toggle permission
    const originalEvent = editingEventId ? state.events.find(ev => ev.id === editingEventId) : null;
    const originalIsVerified = originalEvent ? (originalEvent.isVerified ?? true) : true;
    if (formEventIsVerified !== originalIsVerified && !hasVerificationPermission) {
      triggerError("Access Blocked: Event registry verifications require Verification clearance.");
      return;
    }

    const tagList = formEventTags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    const slug = formEventTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const eventDetails = {
      title: formEventTitle,
      type: formEventType,
      date: formEventDate,
      location: formEventLoc,
      description: formEventDesc,
      fullDescription: formEventFullDesc,
      eligibility: formEventEligibility,
      applicationDeadline: formEventDeadline,
      fee: formEventFee,
      isFeatured: formEventIsFeatured,
      tags: tagList,
      maxParticipants: Number(formEventMaxPart),
      bannerImage: formEventBanner || undefined,
      timing: formEventTiming,
      registrationLink: formEventRegLink || undefined,
      status: formEventStatus,
      isVerified: formEventIsVerified,
    };

    if (editingEventId) {
      updateEventDetails(editingEventId, eventDetails);
      triggerSuccess(`Successfully updated Event "${formEventTitle}"`);
    } else {
      const generatedId = `ev_admin_${Date.now()}`;
      const newEvent: EventOpportunity = {
        id: generatedId,
        slug,
        organizerId: 'admin_1',
        organizerName: 'Eventia Charter Registry',
        registeredCount: 0,
        ...eventDetails,
      };
      adminCreateEvent(newEvent);
      triggerSuccess(`Successfully registered event "${formEventTitle}" onto current ledger`);
    }

    setShowEventModal(false);
  };

  const handleDeleteEventClick = (id: string, title: string) => {
    if (!hasEventPermission) {
      triggerError("Access Denied: Assembly deletion is restricted under current clearances.");
      return;
    }
    if (window.confirm(`Are you sure you want to permanently destructure event "${title}"?`)) {
      deleteItem(id, 'event');
      triggerSuccess(`Dropped event "${title}" successfully.`);
    }
  };

  // ----------------------------------------------------
  // USER DIR HANDLERS
  // ----------------------------------------------------
  const handleOpenEditUser = (userId: string, isStudent: boolean) => {
    if (isStudent) {
      const std = state.students.find(s => s.id === userId);
      if (!std) return;
      setEditingUserId(userId);
      setEditingUserRole('student');
      setFormUserName(std.name);
      setFormUserEmail(std.email);
      setFormUserSecondary(std.college);
      setFormUserBio(std.bio);
      setFormUserVerification(std.isVerified ?? false);
      setFormUserStatus(std.status || 'active');
      setFormUserPrivilege(std.role || 'student');
    } else {
      const org = state.organizers.find(o => o.id === userId);
      if (!org) return;
      setEditingUserId(userId);
      setEditingUserRole('organizer');
      setFormUserName(org.name);
      setFormUserEmail(org.email);
      setFormUserSecondary(org.organizationName);
      setFormUserBio(org.mission);
      setFormUserVerification(org.isVerified);
      setFormUserStatus(org.status || 'active');
      setFormUserPrivilege('organizer' as any); // mapped helper
    }
    setShowUserModal(true);
  };

  const handleSaveUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!hasUserPermission) {
      triggerError("Clearance Error: Authorized clearance required to commit user updates.");
      return;
    }

    // Verify verification toggle permission
    const existingIsVerified = editingUserRole === 'student'
      ? !!state.students.find(s => s.id === editingUserId)?.isVerified
      : !!state.organizers.find(o => o.id === editingUserId)?.isVerified;

    if (formUserVerification !== existingIsVerified && !hasVerificationPermission) {
      triggerError("Access Blocked: Personnel verifications require Verification clearance.");
      return;
    }

    if (editingUserRole === 'student') {
      const updates = {
        name: formUserName,
        email: formUserEmail,
        college: formUserSecondary,
        bio: formUserBio,
        isVerified: formUserVerification,
        status: formUserStatus,
        role: formUserPrivilege,
      };
      updateUserProfile(editingUserId!, 'student', updates);
      triggerSuccess(`Updated Credentials Directory for Scholar: ${formUserName}`);
    } else {
      const updates = {
        name: formUserName,
        email: formUserEmail,
        organizationName: formUserSecondary,
        mission: formUserBio,
        isVerified: formUserVerification,
        status: formUserStatus,
      };
      updateUserProfile(editingUserId!, 'organizer', updates);
      triggerSuccess(`Updated Partner Records for Institution: ${formUserSecondary}`);
    }

    setShowUserModal(false);
  };

  const handleDeleteUserClick = (id: string, name: string, role: string) => {
    if (!isMasterAdmin) {
      triggerError("Access Blocked: Personnel purging demands Master Chancellor permissions.");
      return;
    }
    if (window.confirm(`CRITICAL WARNING: This sweeps all details, applications and reviews created by "${name}". Proceed?`)) {
      deleteUserAdmin(id, role);
      triggerSuccess(`Successfully purged account of "${name}" from the database.`);
    }
  };

  // ----------------------------------------------------
  // SUB-ADMIN MANAGEMENT Handlers
  // ----------------------------------------------------
  const handleAddSubAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isMasterAdmin) {
      triggerError("Security Alert: Only Master Admin can delegate Sub-Admin clearance.");
      return;
    }

    const email = inviteSubAdminEmail.trim().toLowerCase();
    if (!email) {
      triggerError("Please specify a valid email address.");
      return;
    }

    // Check if they are already in state.students
    const student = state.students.find(s => s.email.toLowerCase() === email);
    if (student) {
      updateUserProfile(student.id, 'student', {
        role: 'sub-admin',
        subAdminPermissions: inviteSubAdminPermissions
      });
      triggerSuccess(`Successfully promoted existing user '${student.name}' to Sub-Admin with designated privileges!`);
      setInviteSubAdminEmail('');
      return;
    }

    // Provision a brand new sub-admin student
    const username = email.split('@')[0];
    const capitalizeName = username.split(/[\._-]/).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
    
    const newSubAdmin: StudentProfile = {
      id: `student_sub_${Date.now()}`,
      name: capitalizeName || 'Sub-Admin Candidate',
      email: email,
      college: 'Imperial Administration Center',
      major: 'Platform Operations',
      graduationYear: '2027',
      bio: 'Assigned platform management and operational curation privileges.',
      skills: 'Administration, Auditing, Curation',
      linkedinUrl: '',
      githubUrl: '',
      statement: 'Sovereign-nominated sub-admin record.',
      targetPrograms: ['Operations'],
      role: 'sub-admin',
      isVerified: true,
      status: 'active',
      subAdminPermissions: inviteSubAdminPermissions
    };

    adminCreateSubAdmin(newSubAdmin);
    triggerSuccess(`Provisioned a new Sub-Admin account for '${email}' with selected credentials.`);
    setInviteSubAdminEmail('');
  };

  const handleRevokeSubAdmin = (id: string) => {
    if (!isMasterAdmin) {
      triggerError("Security Alert: Only Master Admin can revoke Sub-Admin clearance.");
      return;
    }
    updateUserProfile(id, 'student', {
      role: 'student',
      subAdminPermissions: []
    });
    triggerSuccess("Sub-admin privileges revoked and reverted to standard Scholar clearance.");
  };

  const handleRemoveSubAdminRecord = (id: string) => {
    if (!isMasterAdmin) {
      triggerError("Security Alert: Only Master Admin can remove Sub-Admin records.");
      return;
    }
    if (window.confirm("Are you sure you want to completely erase this sub-admin profile file?")) {
      deleteUserAdmin(id, 'student');
      triggerSuccess("Sub-admin record deleted successfully from the registry.");
    }
  };

  const handleTogglePermission = (id: string, perm: string) => {
    if (!isMasterAdmin) {
      triggerError("Security Alert: Only Master Admin can modify clearance matrices.");
      return;
    }
    const student = state.students.find(s => s.id === id);
    if (!student) return;
    const current = student.subAdminPermissions || ['manage_events', 'manage_users', 'manage_verification', 'manage_about_us'];
    const updated = current.includes(perm)
      ? current.filter(p => p !== perm)
      : [...current, perm];
    
    updateUserProfile(id, 'student', {
      subAdminPermissions: updated
    });
    triggerSuccess(`Clearance structure modified for ${student.name}.`);
  };

  // ----------------------------------------------------
  // WEBSITE EDITORIAL & HERO SETTINGS
  // ----------------------------------------------------
  const handleSaveEditorialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!hasAboutUsPermission) {
      triggerError("Clearance Error: Authorized clearance required to modify editorial text.");
      return;
    }

    if (isMasterAdmin) {
      // Save settings
      const settingsUpdates = {
        heroTitle,
        heroSubtext,
        heroMainCta,
        heroSecCta,
        bannerImage,
        supportEmail,
        contactPhone,
        instagramHandle,
        twitterHandle,
        linkedinUrl,
        copyrightText,
        statsScholarCount: Number(statsScholarCount),
        statsAssetCount: Number(statsAssetCount),
        statsMatchPercentage,
      };

      updatePlatformSettings(settingsUpdates);
    }
    
    // Also sync the default aboutUs model mapping
    updateAboutUs({
      founderName,
      founderTitle,
      founderDescription,
      founderImage,
      teamDescription,
      backgroundContent,
      missionText: heroSubtext,
    });

    triggerSuccess("Centralized Website Configurations successfully synchronized.");
  };

  // FAQ Add
  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasAboutUsPermission) {
      triggerError("Clearance Error: Authorized clearance required to modify FAQ catalogs.");
      return;
    }
    if (!newFaqQuestion.trim() || !newFaqAnswer.trim()) return;

    const newFaq: FAQItem = {
      id: `faq_${Date.now()}`,
      question: newFaqQuestion,
      answer: newFaqAnswer,
    };

    const currentFaqs = state.settings?.faqs || [];
    updatePlatformSettings({
      faqs: [...currentFaqs, newFaq],
    });

    setNewFaqQuestion('');
    setNewFaqAnswer('');
    triggerSuccess("Added new FAQ Item to page directories.");
  };

  const handleDeleteFaq = (faqId: string) => {
    if (!hasAboutUsPermission) {
      triggerError("Clearance Error: Authorized clearance required to modify FAQ catalogs.");
      return;
    }
    const currentFaqs = state.settings?.faqs || [];
    updatePlatformSettings({
      faqs: currentFaqs.filter(faq => faq.id !== faqId),
    });
    triggerSuccess("FAQ item completely pruned.");
  };

  // ----------------------------------------------------
  // CATEGORY MANAGEMENT HANDLERS
  // ----------------------------------------------------
  const handleAddCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatLabel || !newCatValue) return;

    const val = newCatValue.toLowerCase().replace(/[^a-z0-9]+/g, '_');
    
    // Double check existence
    const exists = state.settings?.categories.some(c => c.value === val);
    if (exists) {
      triggerError("Category value already registered in index.");
      return;
    }

    const newCat: PlatformCategory = {
      id: `cat_${Date.now()}`,
      label: newCatLabel,
      value: val,
      order: (state.settings?.categories.length || 0) + 1,
      isHidden: false,
    };

    updatePlatformSettings({
      categories: [...(state.settings?.categories || []), newCat],
    });

    setNewCatLabel('');
    setNewCatValue('');
    triggerSuccess(`Successfully initiated Curatorial sector: ${newCatLabel}`);
  };

  const handleRenameCategory = (catId: string) => {
    if (!renamingCatLabel.trim()) return;
    
    const updatedCats = state.settings?.categories.map(c => {
      if (c.id === catId) {
        return { ...c, label: renamingCatLabel };
      }
      return c;
    });

    updatePlatformSettings({ categories: updatedCats });
    setRenamingCatId(null);
    setRenamingCatLabel('');
    triggerSuccess("Curatorial sector successfully renamed.");
  };

  const handleToggleCategoryVisibility = (catId: string) => {
    const updatedCats = state.settings?.categories.map(c => {
      if (c.id === catId) {
        return { ...c, isHidden: !c.isHidden };
      }
      return c;
    });
    updatePlatformSettings({ categories: updatedCats });
    triggerSuccess("Sector display visibility matrix toggled.");
  };

  const handleMoveCategory = (index: number, direction: 'up' | 'down') => {
    const cats = [...(state.settings?.categories || [])];
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === cats.length - 1) return;

    const targetSwapIndex = direction === 'up' ? index - 1 : index + 1;
    const temp = cats[index];
    cats[index] = cats[targetSwapIndex];
    cats[targetSwapIndex] = temp;

    // Resave with order
    const updated = cats.map((c, idx) => ({ ...c, order: idx + 1 }));
    updatePlatformSettings({ categories: updated });
  };

  const handleDeleteCategory = (catId: string, label: string) => {
    if (label === 'Creativity' || label === 'Activity' || label === 'Service') {
      triggerError("Platform Baseline Constraint: Core systems require Creativity, Activity, Service taxonomy.");
      return;
    }
    if (window.confirm(`Remove category "${label}"? This does not delete actual events, but separates their visibility filter.`)) {
      const updatedCats = state.settings?.categories.filter(c => c.id !== catId);
      updatePlatformSettings({ categories: updatedCats });
      triggerSuccess(`Pruned curation sector taxonomy: ${label}`);
    }
  };

  // ----------------------------------------------------
  // REVIEWS MODERATION HANDLERS
  // ----------------------------------------------------
  const handleDeleteReview = (reviewId: string) => {
    if (window.confirm("Purge student review? This cannot be undone.")) {
      moderateReview(reviewId, 'delete');
      triggerSuccess("Commentary ledger successfully cleared of targeted review.");
    }
  };

  // ----------------------------------------------------
  // FILTERING COMPUTATIONS
  // ----------------------------------------------------
  const filteredEvents = state.events.filter(ev => {
    const matchesSearch = ev.title.toLowerCase().includes(eventSearch.toLowerCase()) || 
                          ev.organizerName.toLowerCase().includes(eventSearch.toLowerCase()) ||
                          ev.location.toLowerCase().includes(eventSearch.toLowerCase());
    const matchesCategory = eventCategoryFilter === 'all' || ev.type === eventCategoryFilter;
    const matchesStatus = eventStatusFilter === 'all' || 
                          (eventStatusFilter === 'verified' && ev.isVerified) ||
                          (eventStatusFilter === 'unverified' && !ev.isVerified) ||
                          (eventStatusFilter === 'published' && ev.status !== 'draft') ||
                          (eventStatusFilter === 'draft' && ev.status === 'draft');
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const filteredStudents = state.students.filter(std => {
    const matchesSearch = std.name.toLowerCase().includes(userSearch.toLowerCase()) || 
                          std.email.toLowerCase().includes(userSearch.toLowerCase()) ||
                          std.college.toLowerCase().includes(userSearch.toLowerCase());
    const matchesStatus = userStatusFilter === 'all' || 
                          (userStatusFilter === 'active' && std.status !== 'suspended' && std.status !== 'banned') ||
                          (userStatusFilter === 'suspended' && std.status === 'suspended') ||
                          (userStatusFilter === 'banned' && std.status === 'banned') ||
                          (userStatusFilter === 'sub-admin' && std.role === 'sub-admin');
    return matchesSearch && matchesStatus && (userRoleFilter === 'all' || userRoleFilter === 'student');
  });

  const filteredOrganizers = state.organizers.filter(org => {
    const matchesSearch = org.name.toLowerCase().includes(userSearch.toLowerCase()) || 
                          org.email.toLowerCase().includes(userSearch.toLowerCase()) ||
                          org.organizationName.toLowerCase().includes(userSearch.toLowerCase());
    const matchesStatus = userStatusFilter === 'all' || 
                          (userStatusFilter === 'active' && org.status !== 'suspended' && org.status !== 'banned') ||
                          (userStatusFilter === 'suspended' && org.status === 'suspended') ||
                          (userStatusFilter === 'banned' && org.status === 'banned');
    return matchesSearch && matchesStatus && (userRoleFilter === 'all' || userRoleFilter === 'organizer');
  });

  // Calculate global summary calculations
  const totalSubAdmins = state.students.filter(s => s.role === 'sub-admin').length;
  const activeBans = state.students.filter(s => s.status === 'banned').length + state.organizers.filter(o => o.status === 'banned').length;
  const averageRating = state.reviews.length > 0 
    ? (state.reviews.reduce((sum, r) => sum + r.rating, 0) / state.reviews.length).toFixed(1)
    : '5.0';

  return (
    <div className="bg-[#110103] text-stone-200 min-h-screen py-10 px-4 sm:px-8 border-t border-[#461219]">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* ========================================================
            ADMIN PANEL HEADLINES
           ======================================================== */}
        <div className="bg-stone-900 border border-[#370e13] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#93032E]/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#260509] border border-[#ff4c6a]/20 rounded-md">
              <Shield className="w-4 h-4 text-[#ffacbc] animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#ffacbc] font-bold">Eventia Imperial Control Dome</span>
            </div>
            <h1 className="font-serif text-3xl font-light text-white tracking-tight">Master Platform Directorate</h1>
            <p className="text-xs text-stone-400 font-mono">
              Chancellor Clearances: <span className="text-white font-bold">{currentUser.name}</span> • Level: <span className="text-[#ffacbc] font-bold">{isMasterAdmin ? 'Sovereign Administrator' : 'Sub-Admin Restricted Status'}</span>
            </p>
          </div>

          {/* Quick Tab Deck */}
          <div className="flex flex-wrap gap-2 relative z-10 bg-black/45 p-1 rounded-xl border border-[#3e141a]">
            {Object.entries({
              ...(isMasterAdmin ? { analytics: 'Metrics' } : {}),
              ...(isMasterAdmin ? { subadmins: 'Privilege Hub' } : {}),
              ...(hasEventPermission ? { events: 'Assemblies' } : {}),
              ...(hasUserPermission ? { users: 'Scholars' } : {}),
              ...(hasAboutUsPermission ? { website: 'Editorial' } : {}),
              ...(isMasterAdmin ? { categories: 'Taxonomy' } : {}),
              ...(isMasterAdmin ? { reviews: 'Moderation' } : {}),
              ...(isMasterAdmin ? { rules: 'Gateways' } : {})
            }).map(([tabId, label]) => (
              <button
                key={tabId}
                onClick={() => setActiveTab(tabId as any)}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                  activeTab === tabId
                    ? 'bg-[#93032E] text-white shadow-lg shadow-[#93032E]/30 font-bold'
                    : 'text-stone-400 hover:text-white hover:bg-stone-850 bg-transparent'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Global Action Feedbacks */}
        {successMsg && (
          <div className="bg-[#123821] border border-emerald-500/30 text-emerald-300 p-4 rounded-xl text-xs font-mono flex items-center gap-2 animate-fade-in shadow-lg">
            <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}
        {errorMsg && (
          <div className="bg-[#411116] border border-red-500/30 text-red-300 p-4 rounded-xl text-xs font-mono flex items-center gap-2 animate-fade-in shadow-lg">
            <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* ========================================================
            TAB 1: INTEGRATIONAL ANALYTICS FEED
           ======================================================== */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-stone-900 border border-[#370e13] rounded-xl p-5 shadow-xl relative overflow-hidden group">
                <div className="absolute top-2 right-2 p-1.5 bg-[#411116]/30 text-[#ffacbc] rounded-md">
                  <BookOpen className="w-4 h-4" />
                </div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-stone-400">Total Assemblies</span>
                <span className="text-3xl font-serif text-white block mt-2 font-bold">{state.events.length}</span>
                <span className="block text-[9px] font-mono text-[#ffacbc] mt-1">Live curations registered</span>
              </div>

              <div className="bg-stone-900 border border-[#370e13] rounded-xl p-5 shadow-xl relative overflow-hidden group">
                <div className="absolute top-2 right-2 p-1.5 bg-[#411116]/30 text-[#ffacbc] rounded-md">
                  <Users className="w-4 h-4" />
                </div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-stone-400">Academic Scholars</span>
                <span className="text-3xl font-serif text-white block mt-2 font-bold">{state.students.length}</span>
                <span className="block text-[9px] font-mono text-emerald-400 mt-1">+{totalSubAdmins} sub-administrators</span>
              </div>

              <div className="bg-stone-900 border border-[#370e13] rounded-xl p-5 shadow-xl relative overflow-hidden group">
                <div className="absolute top-2 right-2 p-1.5 bg-[#411116]/30 text-[#ffacbc] rounded-md">
                  <Building className="w-4 h-4" />
                </div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-stone-400">Sovereign Partners</span>
                <span className="text-3xl font-serif text-white block mt-2 font-bold">{state.organizers.length}</span>
                <span className="block text-[9px] font-mono text-stone-400 mt-1">Verified partner nodes</span>
              </div>

              <div className="bg-stone-900 border border-[#370e13] rounded-xl p-5 shadow-xl relative overflow-hidden group">
                <div className="absolute top-2 right-2 p-1.5 bg-[#411116]/30 text-[#ffacbc] rounded-md">
                  <Star className="w-4 h-4 text-[#ffacbc]" />
                </div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-stone-400">Reviews & Engagement</span>
                <span className="text-3xl font-serif text-[#ffacbc] block mt-2 font-bold">{averageRating} ★</span>
                <span className="block text-[9px] font-mono text-yellow-400 mt-1">{state.reviews.length} rated commentaries</span>
              </div>

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Engagement Analytics and Logs */}
              <div className="bg-stone-900 border border-[#370e13] p-6 rounded-xl space-y-4">
                <h3 className="font-serif text-lg font-light text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#ffacbc]" /> Flagged Engagement Feed
                </h3>
                <div className="text-stone-400 text-xs leading-relaxed space-y-3 font-mono">
                  <p className="border-l border-[#93032E] pl-2.5">
                    <span className="text-[#ffacbc]">[{new Date().toLocaleTimeString()}]</span> Core Registry loaded with {state.events.length} curated events under {state.settings?.categories?.length || 3} Dynamic Taxonomy groups.
                  </p>
                  <p className="border-l border-amber-600 pl-2.5">
                    <span className="text-[#ffacbc]">[{new Date().toLocaleDateString()}]</span> Curation License Board reports no pending fraud alerts. Active bans currently set to: <span className="text-amber-500 font-bold">{activeBans}</span> profiles.
                  </p>
                  <p className="border-l border-[#93032E] pl-2.5">
                    <span className="text-[#ffacbc]">[{new Date().toLocaleDateString()}]</span> General stats config represents high-performance enrollment ({statsScholarCount} global scholars verified).
                  </p>
                </div>
              </div>

              {/* Quick Launch Panel */}
              <div className="bg-stone-900 border border-[#370e13] p-6 rounded-xl space-y-4">
                <h3 className="font-serif text-lg font-light text-white">System Supervisor Matrix</h3>
                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <button onClick={() => setActiveTab('events')} className="p-3 bg-stone-850 hover:bg-[#93032E]/30 border border-[#3e141a]/60 hover:border-[#ff4c6a]/40 rounded-lg text-left transition-colors cursor-pointer">
                    <span className="block font-bold text-white uppercase">Curation Lab</span>
                    <span className="text-[10px] text-stone-400">Launch Event Builder</span>
                  </button>
                  <button onClick={() => setActiveTab('users')} className="p-3 bg-stone-850 hover:bg-[#93032E]/30 border border-[#3e141a]/60 hover:border-[#ff4c6a]/40 rounded-lg text-left transition-colors cursor-pointer">
                    <span className="block font-bold text-white uppercase">Scholar Directory</span>
                    <span className="text-[10px] text-stone-400">Promote or Banish users</span>
                  </button>
                  <button onClick={() => setActiveTab('website')} className="p-3 bg-stone-850 hover:bg-[#93032E]/30 border border-[#3e141a]/60 hover:border-[#ff4c6a]/40 rounded-lg text-left transition-colors cursor-pointer">
                    <span className="block font-bold text-white uppercase">Editorial Desk</span>
                    <span className="text-[10px] text-stone-400">Refit Hero texts and FAQ</span>
                  </button>
                  <button onClick={() => { setActiveTab('categories'); }} className="p-3 bg-stone-850 hover:bg-[#93032E]/30 border border-[#3e141a]/60 hover:border-[#ff4c6a]/40 rounded-lg text-left transition-colors cursor-pointer">
                    <span className="block font-bold text-white uppercase">Taxonomy Board</span>
                    <span className="text-[10px] text-stone-400">Modify Curation Sectors</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ========================================================
            TAB: SUB-ADMIN PRIVILEGE HUB
           ======================================================== */}
        {activeTab === 'subadmins' && isMasterAdmin && (
          <div className="space-y-6 animate-fade-in" id="sub_admin_management_hub">
            {/* Header section card */}
            <div className="bg-stone-900 border border-[#3e141a] rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#93032E]/10 rounded-full blur-[100px] pointer-events-none" />
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#260509] border border-[#ff4c6a]/10 rounded-md">
                  <Shield className="w-3.5 h-3.5 text-[#ffacbc]" />
                  <span className="text-[9px] font-mono uppercase tracking-widest text-[#ffacbc]">Sovereign Delegation Panel</span>
                </div>
                <h2 className="font-serif text-2xl font-light text-white tracking-tight">Access privilege & operational delegation hub</h2>
                <p className="text-sm text-stone-400 leading-relaxed font-sans">
                  Delegate operational authority to verified sub-administrators simply by entering their registered email credentials. 
                  Sub-admins are constrained by fine-grained security policies and cannot view analytics or perform deep modifications.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Invite/Grant Form */}
              <div className="lg:col-span-4 bg-stone-900 border border-[#370e13] rounded-2xl p-6 space-y-6">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-light text-white flex items-center gap-2">
                    <Plus className="w-5 h-5 text-[#ff4c6a]" />
                    Provision Cleared Admin
                  </h3>
                  <p className="text-xs text-stone-400 font-sans">
                    Enter the email of an existing Scholar to promote them, or invite a new email address to instantly provision a new Sub-Admin.
                  </p>
                </div>

                <form onSubmit={handleAddSubAdmin} className="space-y-5">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-wider">Scholar Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-stone-500" />
                      <input
                        type="email"
                        required
                        value={inviteSubAdminEmail}
                        onChange={(e) => setInviteSubAdminEmail(e.target.value)}
                        placeholder="chancellor@eventia.com"
                        className="w-full bg-stone-950/70 border border-[#3e141a]/60 hover:border-[#ff4c6a]/30 focus:border-[#ff4c6a] text-sm text-stone-100 rounded-lg py-2.5 pl-10 pr-4 outline-none transition-all placeholder-stone-600 font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-wider">Initial Permission Matrix</label>
                    
                    <div className="space-y-2">
                      {[
                        { id: 'manage_events', title: 'Manage Assemblies & Events', desc: 'Allows organizing, verifying, and modifying event listings' },
                        { id: 'manage_users', title: 'Manage Scholar Directories', desc: 'Permissions to review profile standings' },
                        { id: 'manage_verification', title: 'Manage Registry Verifications', desc: 'Sovereign authority to lock/unlock active user verification status' },
                        { id: 'manage_about_us', title: 'Manage About Us Copywriting', desc: 'Permitted to alter the core editorial copy' }
                      ].map((perm) => {
                        const isChecked = inviteSubAdminPermissions.includes(perm.id);
                        return (
                          <label key={perm.id} className="flex items-start gap-3 p-2.5 bg-stone-950/40 border border-[#3e141a]/40 hover:border-[#93032E]/30 rounded-lg cursor-pointer transition-all">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {
                                setInviteSubAdminPermissions(prev =>
                                  prev.includes(perm.id) ? prev.filter(x => x !== perm.id) : [...prev, perm.id]
                                );
                              }}
                              className="mt-1 accent-red-700 cursor-pointer"
                            />
                            <div className="space-y-0.5 pointer-events-none select-none">
                              <span className="block text-xs font-semibold text-stone-250">{perm.title}</span>
                              <span className="block text-[9px] text-stone-400 font-sans leading-tight">{perm.desc}</span>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#93032E] hover:bg-[#b10437] border border-[#ff4c6a]/20 text-white font-mono text-xs uppercase tracking-widest py-3 rounded-lg font-bold transition-all shadow-md hover:scale-[1.01] cursor-pointer"
                  >
                    Grant Subtrace Clearance
                  </button>
                </form>
              </div>

              {/* Right Column: List of current Sub-Admins */}
              <div className="lg:col-span-8 bg-stone-900 border border-[#370e13] rounded-2xl p-6 space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-lg font-light text-white flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#ff4c6a]" />
                    Active Delegated Officers ({state.students.filter(s => s.role === 'sub-admin').length})
                  </h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#3e141a] text-[10px] font-mono text-stone-400 uppercase tracking-wider">
                        <th className="pb-3 font-semibold">Administrator</th>
                        <th className="pb-3 font-semibold">Privilege Settings</th>
                        <th className="pb-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-850">
                      {state.students.filter(s => s.role === 'sub-admin').length === 0 ? (
                        <tr>
                          <td colSpan={3} className="py-10 text-center text-stone-500 font-mono text-xs">
                            No delegated sub-administrators cataloged in the registry yet.
                          </td>
                        </tr>
                      ) : (
                        state.students
                          .filter(s => s.role === 'sub-admin')
                          .map((sub) => {
                            const perms = sub.subAdminPermissions || ['manage_events', 'manage_users', 'manage_verification', 'manage_about_us'];
                            return (
                              <tr key={sub.id} className="group hover:bg-stone-850/30 transition-all">
                                <td className="py-4">
                                  <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#93032E]/30 to-stone-900 border border-[#ff4c6a]/20 flex items-center justify-center font-serif text-white font-bold select-none">
                                      {sub.name.charAt(0)}
                                    </div>
                                    <div>
                                      <span className="block text-sm font-semibold text-white">{sub.name}</span>
                                      <span className="block text-xs text-stone-400 font-mono">{sub.email}</span>
                                    </div>
                                  </div>
                                </td>
                                
                                <td className="py-4">
                                  <div className="space-y-1.5">
                                    <div className="flex flex-wrap gap-1.5">
                                      {[
                                        { id: 'manage_events', title: 'Events' },
                                        { id: 'manage_users', title: 'Users' },
                                        { id: 'manage_verification', title: 'Verification' },
                                        { id: 'manage_about_us', title: 'Editorial' }
                                      ].map(p => {
                                        const hasP = perms.includes(p.id);
                                        return (
                                          <button
                                            key={p.id}
                                            onClick={() => handleTogglePermission(sub.id, p.id)}
                                            className={`text-[9px] font-mono px-1.5 py-0.5 rounded border transition-all cursor-pointer ${
                                              hasP 
                                                ? 'bg-[#93032E]/20 text-[#ffacbc] border-[#ff4c6a]/40 font-bold' 
                                                : 'bg-stone-950/40 text-stone-550 border-stone-850'
                                            }`}
                                            title={`Toggle: ${p.title}`}
                                          >
                                            {hasP ? '●' : '○'} {p.title}
                                          </button>
                                        );
                                      })}
                                    </div>
                                    <span className="block text-[9px] text-stone-500 font-mono">Click indicator to toggle specific clearance live</span>
                                  </div>
                                </td>

                                <td className="py-4 text-right">
                                  <div className="flex items-center justify-end gap-2">
                                    <button
                                      onClick={() => handleRevokeSubAdmin(sub.id)}
                                      className="px-2.5 py-1 text-[10px] font-mono uppercase bg-amber-950/30 text-amber-400 hover:bg-amber-900/40 border border-amber-900/30 rounded transition-all cursor-pointer"
                                      title="Revert to standard Scholar"
                                    >
                                      Demote
                                    </button>
                                    <button
                                      onClick={() => handleRemoveSubAdminRecord(sub.id)}
                                      className="p-1.5 text-stone-500 hover:text-red-500 hover:bg-red-950/20 rounded transition-all cursor-pointer"
                                      title="Erase account completely"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 2: EVENT & ASSEMBLY CURATION
           ======================================================== */}
        {activeTab === 'events' && (
          <div className="bg-stone-900 border border-[#370e13] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="font-serif text-xl font-light text-white">Assemblies & Event Curation Deck</h2>
                <p className="text-xs text-stone-400 mt-1">Publish, update, drop, verify or configure listing details in real-time.</p>
              </div>
              <button
                onClick={handleOpenCreateEvent}
                className="bg-[#93032E] hover:bg-[#b00537] text-white py-2.5 px-4 rounded-xl text-xs font-mono uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Append Curated Assembly
              </button>
            </div>

            {/* Filter Deck */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 bg-black/40 p-4 border border-[#370e13] rounded-xl text-xs font-mono">
              <div className="md:col-span-6 relative">
                <Search className="w-4 h-4 text-stone-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Identify by title, location or keyword..."
                  value={eventSearch}
                  onChange={(e) => setEventSearch(e.target.value)}
                  className="w-full bg-[#1c0709] border border-[#3a1015] focus:border-[#ff4c6a] rounded-lg py-2 pl-9 pr-3 text-stone-200 outline-none placeholder-stone-500"
                />
              </div>

              {/* Type Category Filter */}
              <div className="md:col-span-3">
                <select
                  value={eventCategoryFilter}
                  onChange={(e) => setEventCategoryFilter(e.target.value)}
                  className="w-full bg-[#1c0709] border border-[#3a1015] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-stone-350 outline-none"
                >
                  <option value="all">Sectors: All Combined</option>
                  {state.settings?.categories.map(c => (
                    <option key={c.id} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>

              {/* Verification & Publish Status Filter */}
              <div className="md:col-span-3">
                <select
                  value={eventStatusFilter}
                  onChange={(e) => setEventStatusFilter(e.target.value)}
                  className="w-full bg-[#1c0709] border border-[#3a1015] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-stone-350 outline-none"
                >
                  <option value="all">Status: Entire Ledger</option>
                  <option value="verified">Licensed/Verified Badge Only</option>
                  <option value="unverified">Standard/Unverified Only</option>
                  <option value="published">Status: Published Only</option>
                  <option value="draft">Status: Drafts Only</option>
                </select>
              </div>
            </div>

            {/* Events Output Grid */}
            <div className="grid grid-cols-1 gap-4">
              {filteredEvents.length === 0 ? (
                <div className="text-center py-12 border border-[#3a1015] rounded-xl bg-black/20">
                  <AlertTriangle className="w-8 h-8 text-[#ff4c6a] mx-auto mb-2 opacity-50" />
                  <p className="font-serif text-sm italic text-stone-400">No matching assemblies loaded on target directory filters.</p>
                </div>
              ) : (
                filteredEvents.map((ev) => (
                  <div 
                    key={ev.id} 
                    className="p-5 border border-[#3a1015] bg-[#1a070a]/30 rounded-xl relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all hover:bg-stone-850"
                  >
                    <div className="space-y-1.5 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif font-bold text-base text-white">{ev.title}</span>
                        
                        {/* Dynamic category badge */}
                        <span className="px-2 py-0.5 rounded-full text-[8.5px] font-mono tracking-wider uppercase bg-[#530419] text-[#ffd0d9]">
                          {ev.type}
                        </span>

                        {ev.isVerified && (
                          <span className="inline-flex items-center gap-1 bg-[#122e1b] text-emerald-400 text-[8.5px] font-mono px-1.5 py-0.5 rounded border border-emerald-500/25">
                            ★ VERIFIED BADGE
                          </span>
                        )}

                        {ev.status === 'draft' && (
                          <span className="bg-[#242424] text-stone-400 text-[8.5px] font-mono px-1.5 py-0.5 rounded border border-stone-700">
                            DRAFT OUTLINE
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-400 font-mono">
                        <span className="flex items-center gap-1"><Building className="w-3.5 h-3.5 text-[#ffacbc]" /> Host: {ev.organizerName}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#ffacbc]" /> Venue: {ev.location}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#ffacbc]" /> Schedule: {ev.date}</span>
                      </div>
                      
                      <p className="text-xs text-stone-400 font-sans leading-relaxed line-clamp-2">
                        {ev.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {ev.tags.map((tag, idx) => (
                          <span key={idx} className="bg-black/40 text-[#ffacbc] text-[9.5px] font-mono px-2 py-0.5 border border-[#3e141a]">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex sm:flex-row md:flex-col justify-end gap-2 w-full md:w-auto mt-2 md:mt-0 font-mono text-[10px]">
                      
                      {/* Curation Quick Actions */}
                      <button
                        onClick={() => handleOpenEditEvent(ev)}
                        className="py-2 px-3.5 bg-stone-850 hover:bg-stone-750 text-white rounded border border-stone-700 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" /> Modify Files
                      </button>

                      {/* Verify event direct switch */}
                      <button
                        onClick={() => {
                          const updated = !ev.isVerified;
                          updateEventDetails(ev.id, { isVerified: updated });
                          triggerSuccess(`Toggled Verification status for Event: ${ev.title}`);
                        }}
                        className={`py-2 px-3.5 rounded border transition-colors flex items-center justify-center gap-1 cursor-pointer ${
                          ev.isVerified 
                            ? 'bg-[#122e1b]/40 border-emerald-500/20 text-emerald-400 hover:bg-[#1c4329]' 
                            : 'bg-[#411116]/40 border-[#ff4c6a]/20 text-[#ffd0d9] hover:bg-[#52131b]'
                        }`}
                      >
                        {ev.isVerified ? '✓ Verified License' : '✗ Audit Verified Badge'}
                      </button>

                      {/* Status toggle published / draft */}
                      <button
                        onClick={() => {
                          const updated = ev.status === 'draft' ? 'published' : 'draft';
                          updateEventDetails(ev.id, { status: updated as any });
                          triggerSuccess(`Marketed status for "${ev.title}" shifted to ${updated}`);
                        }}
                        className="py-2 px-3.5 bg-black/55 text-stone-300 hover:text-white border border-[#3a1015] rounded transition-colors cursor-pointer"
                      >
                        {ev.status === 'draft' ? '👁 Publish Listing' : '👁 Keep as Draft'}
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => handleDeleteEventClick(ev.id, ev.title)}
                        className="py-2 px-3.5 bg-red-950/40 hover:bg-red-900 border border-red-800/40 text-red-300 rounded transition-colors flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Destroy dossier
                      </button>

                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 3: ACADEMIC SCHOLARS & HOSTS (Users)
           ======================================================== */}
        {activeTab === 'users' && (
          <div className="bg-stone-900 border border-[#370e13] rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-serif text-xl font-light text-white">Academic Scholars & Partner Host Core</h2>
              <p className="text-xs text-stone-400 mt-1">Audit profile records, promote to restricted sub-admins, verify domains, or ban users from platform entry.</p>
            </div>

            {/* User filters */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 bg-black/40 p-4 border border-[#370e13] rounded-xl text-xs font-mono">
              <div className="md:col-span-6 relative">
                <Search className="w-4 h-4 text-stone-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Identify by name, academic major, organization or email ID..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="w-full bg-[#1c0709] border border-[#3a1015] focus:border-[#ff4c6a] rounded-lg py-2 pl-9 pr-3 text-stone-200 outline-none placeholder-stone-500"
                />
              </div>

              <div className="md:col-span-3">
                <select
                  value={userRoleFilter}
                  onChange={(e) => setUserRoleFilter(e.target.value)}
                  className="w-full bg-[#1c0709] border border-[#3a1015] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-stone-350 outline-none"
                >
                  <option value="all">Fractions: All Classes</option>
                  <option value="student">Certified Scholars Only (Students)</option>
                  <option value="organizer">Partner Hosts Only (Organizers)</option>
                </select>
              </div>

              <div className="md:col-span-3">
                <select
                  value={userStatusFilter}
                  onChange={(e) => setUserStatusFilter(e.target.value)}
                  className="w-full bg-[#1c0709] border border-[#3a1015] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-stone-350 outline-none"
                >
                  <option value="all">Sovereignty: All States</option>
                  <option value="active">Active Members Only</option>
                  <option value="suspended">Suspended Records</option>
                  <option value="banned">Permabanned Accounts</option>
                  <option value="sub-admin">Sub-Administrator Roles</option>
                </select>
              </div>
            </div>

            {/* Integrated listing of Students & Organizers */}
            <div className="space-y-4">
              
              {/* Render Students if role is student or all */}
              {(userRoleFilter === 'all' || userRoleFilter === 'student') && (
                <div className="space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#ffacbc] font-bold">Scholar Records ({filteredStudents.length})</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {filteredStudents.map(std => (
                      <div key={std.id} className="p-4 bg-[#1e1e1e] border border-[#3e141a]/60 rounded-xl md:flex justify-between items-center hover:bg-stone-850">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-serif font-bold text-white text-sm">{std.name}</span>
                            <span className="font-mono text-[9px] text-[#ffacbc] bg-[#411116] px-2 py-0.5 border border-[#ff4c6a]/20">SCHOLAR</span>
                            
                            {std.isVerified && (
                              <span className="bg-[#122e1b] text-emerald-400 text-[8.5px] font-mono px-1.5 py-0.5 rounded">VERIFIED SEAL</span>
                            )}
                            
                            {std.role === 'sub-admin' && (
                              <span className="bg-amber-950 text-amber-300 text-[8.5px] font-mono px-1.5 py-0.5 rounded border border-amber-600/35">SUB-ADMIN Clearance</span>
                            )}

                            {std.status === 'suspended' && (
                              <span className="bg-[#5c4014] text-yellow-300 text-[8.5px] font-mono px-1.5 py-0.5 rounded">SUSPENDED Entry</span>
                            )}

                            {std.status === 'banned' && (
                              <span className="bg-[#5a050d] text-[#ff4c6a] text-[8.5px] font-mono px-1.5 py-0.5 rounded">BAN STATE</span>
                            )}
                          </div>
                          <span className="block text-xs text-stone-400 font-mono">Email: {std.email} • Institute: {std.college} • Major: {std.major}</span>
                          <p className="text-xs italic text-stone-500 max-w-xl">"{std.bio || 'This scholar has kept their biography empty.'}"</p>
                        </div>

                        {/* Scholar Management Tools */}
                        <div className="mt-4 md:mt-0 flex flex-wrap gap-2 text-[10px] font-mono">
                          
                          {/* Mod Details */}
                          <button
                            onClick={() => handleOpenEditUser(std.id, true)}
                            className="bg-stone-850 hover:bg-stone-750 text-white border border-stone-700 py-1.5 px-2.5 rounded transition-colors cursor-pointer"
                          >
                            Edit dossiers
                          </button>

                          {/* Toggle verification */}
                          <button
                            onClick={() => {
                              if (!hasVerificationPermission) {
                                triggerError("Clearance Error: Authorized clearance required to change verification seals.");
                                return;
                              }
                              const updated = !std.isVerified;
                              updateUserProfile(std.id, 'student', { isVerified: updated });
                              triggerSuccess(`Verification state shifted for student: ${std.name}`);
                            }}
                            className={`py-1.5 px-2.5 rounded border transition-colors cursor-pointer ${
                              std.isVerified 
                                ? 'bg-emerald-950/40 border-emerald-800/30 text-emerald-400' 
                                : 'bg-black/60 border-stone-700 text-stone-400'
                            }`}
                          >
                            {std.isVerified ? 'Seal Active' : 'Append Seal'}
                          </button>

                          {/* Promote / Demote sub-admin */}
                          {isMasterAdmin && (
                            <button
                              onClick={() => {
                                const newRole = std.role === 'sub-admin' ? 'student' : 'sub-admin';
                                updateUserProfile(std.id, 'student', { role: newRole as any });
                                triggerSuccess(`Promoted status for "${std.name}" updated to: ${newRole.toUpperCase()}`);
                              }}
                              className="bg-[#93032E] hover:bg-[#b00537] text-white py-1.5 px-2.5 rounded transition-colors cursor-pointer"
                            >
                              {std.role === 'sub-admin' ? 'Demote to Explorer' : 'Promote to Sub-Admin'}
                            </button>
                          )}

                          {/* Ban Toggle */}
                          {isMasterAdmin && (
                            <button
                              onClick={() => {
                                const nextStatus = std.status === 'banned' ? 'active' : 'banned';
                                updateUserProfile(std.id, 'student', { status: nextStatus });
                                triggerSuccess(`Scholar status updated to: ${nextStatus.toUpperCase()}`);
                              }}
                              className={`py-1.5 px-2.5 rounded transition-colors cursor-pointer ${
                                std.status === 'banned' ? 'bg-emerald-850 hover:bg-emerald-700 text-emerald-200' : 'bg-red-950 hover:bg-red-900 border border-red-700/40 text-red-300'
                              }`}
                            >
                              {std.status === 'banned' ? 'Restore Entrance' : 'Banish Account'}
                            </button>
                          )}

                          {/* Delete Student */}
                          {isMasterAdmin && (
                            <button
                              onClick={() => handleDeleteUserClick(std.id, std.name, 'student')}
                              className="text-red-400 hover:text-red-200 p-1.5 bg-black/60 border border-red-800/20 hover:border-red-500 rounded cursor-pointer"
                              title="Delete Scholar Account"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}

                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Render Organizers if role is organizer or all */}
              {(userRoleFilter === 'all' || userRoleFilter === 'organizer') && (
                <div className="space-y-3 pt-4">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-stone-400 font-bold">Partner Hosts Records ({filteredOrganizers.length})</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {filteredOrganizers.map(org => (
                      <div key={org.id} className="p-4 bg-[#1e1e1e] border border-[#3e141a]/60 rounded-xl md:flex justify-between items-center hover:bg-stone-850">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-serif font-bold text-white text-sm">{org.organizationName || org.name}</span>
                            <span className="font-mono text-[9px] text-[#ffacbc] bg-stone-900 px-2 py-0.5 border border-stone-700">HOST COORDINATOR</span>
                            
                            {org.isVerified && (
                              <span className="bg-[#122e1b] text-emerald-400 text-[8.5px] font-mono px-1.5 py-0.5 rounded">APPROVED LICENSE</span>
                            )}

                            {org.status === 'suspended' && (
                              <span className="bg-[#5c4014] text-yellow-300 text-[8.5px] font-mono px-1.5 py-0.5 rounded">SUSPENDED LICENSE</span>
                            )}

                            {org.status === 'banned' && (
                              <span className="bg-[#5a050d] text-[#ff4c6a] text-[8.5px] font-mono px-1.5 py-0.5 rounded">BAN STATE</span>
                            )}
                          </div>
                          
                          <span className="block text-xs text-stone-400 font-mono">
                            Representative: {org.name} • Contact ID: {org.email} • Domain Scope: {org.domain || 'All'}
                          </span>
                          <span className="block text-xs text-[#ffacbc] font-mono">Sector Specialty: {org.sector}</span>
                          <p className="text-xs italic text-stone-500 max-w-xl">"{org.mission || 'No mission profile registered.'}"</p>
                        </div>

                        {/* Organizer actions */}
                        <div className="mt-4 md:mt-0 flex flex-wrap gap-2 text-[10px] font-mono">
                          
                          {/* Mod details */}
                          <button
                            onClick={() => handleOpenEditUser(org.id, false)}
                            className="bg-stone-850 hover:bg-stone-750 text-white border border-stone-700 py-1.5 px-2.5 rounded transition-colors cursor-pointer"
                          >
                            Edit Records
                          </button>

                          {/* Toggle verification */}
                          <button
                            onClick={() => {
                              if (!hasVerificationPermission) {
                                triggerError("Clearance Error: Authorization clearance required for toggle verifications.");
                                return;
                              }
                              toggleVerification(org.id);
                              triggerSuccess(`Licensing registry for host "${org.organizationName}" modified.`);
                            }}
                            className={`py-1.5 px-2.5 rounded border transition-colors cursor-pointer ${
                              org.isVerified 
                                ? 'bg-emerald-950/40 border-emerald-800/30 text-emerald-400' 
                                : 'bg-black/60 border-stone-700 text-stone-400'
                            }`}
                          >
                            {org.isVerified ? 'License Authenticated' : 'Grant Clearance License'}
                          </button>

                          {/* Ban/Suspend Toggle */}
                          {isMasterAdmin && (
                            <button
                              onClick={() => {
                                const nextStatus = org.status === 'suspended' ? 'active' : 'suspended';
                                updateUserProfile(org.id, 'organizer', { status: nextStatus });
                                triggerSuccess(`Organizer host account operational status updated to: ${nextStatus.toUpperCase()}`);
                              }}
                              className={`py-1.5 px-2.5 rounded transition-colors cursor-pointer ${
                                org.status === 'suspended' ? 'bg-emerald-850 hover:bg-emerald-700 text-emerald-200' : 'bg-[#5c4014] text-yellow-300'
                              }`}
                            >
                              {org.status === 'suspended' ? 'Lift suspension' : 'Suspend License'}
                            </button>
                          )}

                          {/* Purge Account */}
                          {isMasterAdmin && (
                            <button
                              onClick={() => handleDeleteUserClick(org.id, org.organizationName || org.name, 'organizer')}
                              className="text-red-400 hover:text-red-200 p-1.5 bg-black/60 border border-red-800/20 hover:border-red-500 rounded cursor-pointer"
                              title="Audit Out Host Account"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}

                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* ========================================================
            TAB 4: EDITORIAL BOARD & WEBSITE CONTENT
           ======================================================== */}
        {activeTab === 'website' && (
          <div className="bg-stone-900 border border-[#370e13] rounded-2xl p-6 sm:p-8 space-y-8">
            <div>
              <h2 className="font-serif text-xl font-light text-white">Central Website Content & Copywriting Manager</h2>
              <p className="text-xs text-stone-400 mt-1">Refit visible text blocks, hero banner headers, statistics, contact addresses, and FAQ catalogs instantly.</p>
            </div>

            <form onSubmit={handleSaveEditorialSubmit} className="space-y-6">
              
              {isMasterAdmin && (
                <>
                  {/* Homepage Hero Settings */}
              <div className="bg-black/40 border border-[#3e141a]/60 rounded-xl p-5 space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#ffacbc] font-bold">1. Homepage Hero Section</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Main Heading Statement
                    </label>
                    <input
                      type="text"
                      required
                      value={heroTitle}
                      onChange={(e) => setHeroTitle(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-xs text-white uppercase outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Hero Representational Banner (URL)
                    </label>
                    <input
                      type="text"
                      required
                      value={bannerImage}
                      onChange={(e) => setBannerImage(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-xs text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-1 font-bold">
                    Subtext Paragraph / Manifesto Quote
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={heroSubtext}
                    onChange={(e) => setHeroSubtext(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-xs text-white outline-none leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Primary Button Action (CTA Text)
                    </label>
                    <input
                      type="text"
                      required
                      value={heroMainCta}
                      onChange={(e) => setHeroMainCta(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-xs text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Secondary Button Action (CTA Text)
                    </label>
                    <input
                      type="text"
                      required
                      value={heroSecCta}
                      onChange={(e) => setHeroSecCta(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-xs text-white outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Stats Numbers */}
              <div className="bg-black/40 border border-[#3e141a]/60 rounded-xl p-5 space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#ffacbc] font-bold font-semibold">2. Trust Metrics (Counters)</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Metric 1: Scholars count
                    </label>
                    <input
                      type="number"
                      required
                      value={statsScholarCount}
                      onChange={(e) => setStatsScholarCount(Number(e.target.value))}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Metric 2: Curated Assets Total
                    </label>
                    <input
                      type="number"
                      required
                      value={statsAssetCount}
                      onChange={(e) => setStatsAssetCount(Number(e.target.value))}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Metric 3: Success Match % code (Text)
                    </label>
                    <input
                      type="text"
                      required
                      value={statsMatchPercentage}
                      onChange={(e) => setStatsMatchPercentage(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Footers and Contact Channels */}
              <div className="bg-black/40 border border-[#3e141a]/60 rounded-xl p-5 space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#ffacbc] font-bold">3. Contact Dispatch Channels & Support handles</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Support Email
                    </label>
                    <input
                      type="email"
                      required
                      value={supportEmail}
                      onChange={(e) => setSupportEmail(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Strategic Hotline Phone
                    </label>
                    <input
                      type="text"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Instagram Handle
                    </label>
                    <input
                      type="text"
                      required
                      value={instagramHandle}
                      onChange={(e) => setInstagramHandle(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Twitter Handle
                    </label>
                    <input
                      type="text"
                      required
                      value={twitterHandle}
                      onChange={(e) => setTwitterHandle(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      LinkedIn URL Profile
                    </label>
                    <input
                      type="text"
                      required
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-1 font-bold">
                    Footer Copyright Text Statement
                  </label>
                  <input
                    type="text"
                    required
                    value={copyrightText}
                    onChange={(e) => setCopyrightText(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-3 px-3 text-xs text-white outline-none"
                  />
                </div>
              </div>
              </>
              )}

              {/* Founder and About Us Team Custom Editorial */}
              <div className="bg-black/40 border border-[#3e141a]/60 rounded-xl p-5 space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#ffacbc] font-bold">4. About Us & Founder Editorial Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Founder Name
                    </label>
                    <input
                      type="text"
                      required
                      value={founderName}
                      onChange={(e) => setFounderName(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Founder Title / Designation
                    </label>
                    <input
                      type="text"
                      required
                      value={founderTitle}
                      onChange={(e) => setFounderTitle(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-1 font-bold">
                    Founder Portrait Image (HTTP/HTTPS URL)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      value={founderImage}
                      onChange={(e) => setFounderImage(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-xs text-white outline-none font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setFounderImage('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600')}
                      className="px-3 py-1.5 bg-stone-800 text-[10px] font-mono hover:bg-stone-750 text-white rounded transition-colors"
                    >
                      Lady
                    </button>
                    <button
                      type="button"
                      onClick={() => setFounderImage('https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600')}
                      className="px-3 py-1.5 bg-stone-800 text-[10px] font-mono hover:bg-stone-750 text-white rounded transition-colors"
                    >
                      Gentleman
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-1 font-bold">
                    founder Biography / Narrative Statement
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={founderDescription}
                    onChange={(e) => setFounderDescription(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-xs text-white outline-none leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Editorial Board & Team Description
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={teamDescription}
                      onChange={(e) => setTeamDescription(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none leading-relaxed"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">
                      Academic Background History Statement
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={backgroundContent}
                      onChange={(e) => setBackgroundContent(e.target.value)}
                      className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none leading-relaxed"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="bg-[#93032E] hover:bg-[#b00537] text-white font-mono text-xs uppercase font-bold tracking-widest py-3 px-6 rounded-lg transition-colors cursor-pointer"
                >
                  Synchronize Visual Assets & Texts
                </button>
              </div>
            </form>

            {/* Live FAQs Management Block */}
            <div className="bg-black/40 border border-[#3e141a]/60 rounded-xl p-5 space-y-6">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#ffacbc] font-bold">4. Platform FAQ Catalog</h3>
                <p className="text-[11px] text-stone-400 mt-0.5">Customize, re-author, or completely delete the frequently asked questions catalog records on this panel dynamically.</p>
              </div>

              {/* List Current FAQs */}
              <div className="space-y-3.5">
                {(state.settings?.faqs || []).map((faq, index) => (
                  <div key={faq.id} className="p-4 bg-[#110103] border border-[#4a131b]/40 rounded-lg flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <h4 className="font-serif font-bold text-sm text-stone-100">{index + 1}. {faq.question}</h4>
                      <p className="text-xs text-stone-400 leading-relaxed font-sans">{faq.answer}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteFaq(faq.id)}
                      className="text-red-400 hover:text-red-200 p-1 bg-black/40 border border-[#3e141a] rounded transition-colors cursor-pointer"
                      title="Prune FAQ record"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Author a new FAQ */}
              <form onSubmit={handleAddFaq} className="space-y-3 pt-3 border-t border-[#3e141a]/40 text-xs font-mono">
                <span className="block text-[10px] uppercase tracking-widest text-stone-400 font-bold">Author New FAQ Panel</span>
                <div className="space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="Enter question text..."
                    value={newFaqQuestion}
                    onChange={(e) => setNewFaqQuestion(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  />
                  <textarea
                    required
                    rows={2}
                    placeholder="Enter thorough answer text..."
                    value={newFaqAnswer}
                    onChange={(e) => setNewFaqAnswer(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-stone-800 hover:bg-stone-750 text-white font-mono text-[10px] uppercase tracking-widest font-bold py-2 px-4 rounded transition-colors cursor-pointer"
                >
                  Append FAQ record
                </button>
              </form>
            </div>

          </div>
        )}

        {/* ========================================================
            TAB 5: CATEGORY TAXONOMY
           ======================================================== */}
        {activeTab === 'categories' && (
          <div className="bg-stone-900 border border-[#370e13] rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-serif text-xl font-light text-white">Curatorial Category Taxonomy Manager</h2>
              <p className="text-xs text-stone-400 mt-1">Re-author dynamic curation sectors, change sort order index on screens, hide sectors temporarily from listing pages, or append newer sectors.</p>
            </div>

            {/* Table layout categorization taxonomy */}
            <div className="border border-[#4a131b]/40 rounded-xl overflow-hidden bg-black/45">
              <div className="grid grid-cols-12 gap-2 p-3 bg-stone-950 font-mono text-[9px] uppercase tracking-widest text-stone-400 border-b border-[#370e13]">
                <div className="col-span-1 text-center">Order</div>
                <div className="col-span-4">Sector Display Label</div>
                <div className="col-span-3">Core Identifier (Slug)</div>
                <div className="col-span-2 text-center">Visibility Matrix</div>
                <div className="col-span-2 text-right">Sequence & Drop</div>
              </div>

              <div className="divide-y divide-[#370e13] font-mono text-xs">
                {(state.settings?.categories || []).map((cat, index) => (
                  <div key={cat.id} className="grid grid-cols-12 gap-2 p-3.5 items-center hover:bg-[#1a070a]/30">
                    <div className="col-span-1 text-center font-bold text-[#ffacbc]">{index + 1}</div>
                    
                    {/* Editable / Rename label inline */}
                    <div className="col-span-4">
                      {renamingCatId === cat.id ? (
                        <div className="flex gap-1">
                          <input
                            type="text"
                            value={renamingCatLabel}
                            onChange={(e) => setRenamingCatLabel(e.target.value)}
                            className="bg-[#1c0709] border border-[#ff4c6a] rounded py-1 px-2 text-xs text-white uppercase outline-none"
                          />
                          <button onClick={() => handleRenameCategory(cat.id)} className="p-1 bg-[#122e1b] hover:bg-emerald-800 text-emerald-400 border border-emerald-500/20 rounded cursor-pointer">
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => setRenamingCatId(null)} className="p-1 bg-[#411116] hover:bg-red-900 text-red-300 border border-red-500/20 rounded cursor-pointer">
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="font-serif font-bold text-stone-200">{cat.label}</span>
                          <button 
                            onClick={() => { setRenamingCatId(cat.id); setRenamingCatLabel(cat.label); }}
                            className="text-stone-400 hover:text-white p-0.5 ml-1 transition-colors cursor-pointer"
                          >
                            <Edit className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="col-span-3 text-stone-400">{cat.value}</div>
                    
                    {/* Toggle visibility */}
                    <div className="col-span-2 text-center">
                      <button
                        onClick={() => handleToggleCategoryVisibility(cat.id)}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[9px] uppercase tracking-wider font-bold transition-all border cursor-pointer ${
                          cat.isHidden 
                            ? 'bg-red-950/20 border-red-900/30 text-[#ff4c6a] hover:bg-red-900/30' 
                            : 'bg-emerald-950/20 border-emerald-900/30 text-emerald-400 hover:bg-emerald-900/30'
                        }`}
                      >
                        {cat.isHidden ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                        {cat.isHidden ? 'Hiding' : 'Exposed'}
                      </button>
                    </div>

                    {/* Move Sequence & delete */}
                    <div className="col-span-2 flex justify-end gap-2 items-center">
                      <button 
                        disabled={index === 0}
                        onClick={() => handleMoveCategory(index, 'up')}
                        className="p-1 bg-stone-850 hover:bg-stone-750 disabled:opacity-30 border border-stone-700 rounded text-stone-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        disabled={index === (state.settings?.categories.length - 1)}
                        onClick={() => handleMoveCategory(index, 'down')}
                        className="p-1 bg-stone-850 hover:bg-stone-750 disabled:opacity-30 border border-stone-700 rounded text-stone-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => handleDeleteCategory(cat.id, cat.label)}
                        className="p-1.5 bg-red-950/30 hover:bg-red-900 border border-red-900/40 text-red-300 rounded cursor-pointer"
                        title="Remove category"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Create new dynamics taxonomy */}
            <form onSubmit={handleAddCategorySubmit} className="bg-black/45 border border-[#3e141a]/60 p-5 rounded-xl space-y-4 max-w-lg text-xs font-mono">
              <span className="block text-[10px] uppercase tracking-widest text-stone-400 font-bold">Inaugurate Dynamic Curatorial Sector</span>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] tracking-widest uppercase text-stone-400 mb-1 font-bold">Sector Label Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Quantitative Finance"
                    value={newCatLabel}
                    onChange={(e) => {
                      setNewCatLabel(e.target.value);
                      // Auto-suggest slug
                      setNewCatValue(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '_'));
                    }}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[9px] tracking-widest uppercase text-stone-400 mb-1 font-bold">Taxonomy Slug Value</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. quantum_finance"
                    value={newCatValue}
                    onChange={(e) => setNewCatValue(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#93032E] hover:bg-[#b00537] text-white tracking-widest font-bold uppercase text-[9px] px-4 py-2 rounded transition-colors cursor-pointer"
              >
                Inaugurate Taxonomy Sector
              </button>
            </form>

          </div>
        )}

        {/* ========================================================
            TAB 6: COMMENTS & RATING MODERATION
           ======================================================== */}
        {activeTab === 'reviews' && (
          <div className="bg-stone-900 border border-[#370e13] rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-serif text-xl font-light text-white">Scholar Reviews & Commentary Moderation Panel</h2>
              <p className="text-xs text-stone-400 mt-1">View rating scorecards, remove inaccurate comments or clear commercial spam from directories instantly.</p>
            </div>

            <div className="space-y-4">
              {state.reviews.length === 0 ? (
                <div className="text-center py-12 border border-[#3a1015] rounded-xl bg-black/20">
                  <MessageSquare className="w-8 h-8 text-[#ff4c6a] mx-auto mb-2 opacity-50" />
                  <p className="font-serif text-sm italic text-stone-400">All student review ledgers represents blank states.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 font-mono text-xs">
                  {state.reviews.map(rev => {
                    const matchedEvent = state.events.find(e => e.id === rev.targetId);
                    return (
                      <div key={rev.id} className="p-4 bg-[#1e1e1e] border border-[#3e141a]/60 rounded-xl flex justify-between items-start gap-4">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-serif font-bold text-white mb-0.5">{rev.studentName}</span>
                            <span className="inline-flex gap-0.5 text-yellow-400 font-bold">
                              {Array.from({ length: 5 }).map((_, idx) => (
                                <Star key={idx} className={`w-3.5 h-3.5 ${idx < rev.rating ? 'fill-yellow-400 text-yellow-400' : 'text-stone-600'}`} />
                              ))}
                            </span>
                            <span className="text-[9.5px] text-stone-500">Scheduled: {rev.createdAt}</span>
                          </div>

                          <div className="text-xs text-stone-400">
                            Subject: <span className="text-[#ffacbc] font-bold">"{matchedEvent?.title || 'Selected Opportunity id: ' + rev.targetId}"</span>
                          </div>

                          <p className="font-sans leading-relaxed text-stone-300 italic">
                            "{rev.comment}"
                          </p>
                        </div>

                        <button
                          onClick={() => handleDeleteReview(rev.id)}
                          className="bg-red-950/40 hover:bg-red-900 border border-red-800/20 text-red-300 p-2 rounded transition-colors flex items-center justify-center gap-1 cursor-pointer"
                          title="Purge commentary"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 7: RULES & VISA CHIPS
           ======================================================== */}
        {activeTab === 'rules' && (
          <div className="bg-stone-900 border border-[#370e13] rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-serif text-xl font-light text-white">Platform Governance Rules & Visibility Gateways</h2>
              <p className="text-xs text-stone-400 mt-1">Configure baseline visibility constraints, security rules, and future integration modules instantly.</p>
            </div>

            <div className="space-y-6 font-mono text-xs">
              
              {/* Visibility parameters */}
              <div className="bg-black/45 border border-[#3e141a]/60 rounded-xl p-5 space-y-5">
                <h3 className="text-xs uppercase tracking-widest text-[#ffacbc] font-bold">Access Gateways (Rules Matrix)</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center bg-stone-900 p-4 border border-[#3e141a]/30 rounded-lg">
                    <div className="space-y-1">
                      <span className="block font-bold text-stone-100">Require login to view application index and apply</span>
                      <p className="text-[10px] text-stone-400 font-sans leading-relaxed max-w-xl">Requires scholars to log in using Clerk or standard credentials before accessing application and catalog pipelines.</p>
                    </div>
                    <button
                      onClick={() => {
                        const current = state.settings?.visibilityRules?.requireLoginToApply ?? true;
                        updatePlatformSettings({
                          visibilityRules: {
                            ...(state.settings?.visibilityRules || {}),
                            requireLoginToApply: !current
                          } as any
                        });
                        triggerSuccess("Session authentication security rule modified.");
                      }}
                      className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 flex cursor-pointer ${
                        (state.settings?.visibilityRules?.requireLoginToApply ?? true) ? 'bg-[#93032E] justify-end' : 'bg-stone-750 justify-start'
                      }`}
                    >
                      <div className="w-4 h-4 bg-white rounded-full shadow-md" />
                    </button>
                  </div>

                  <div className="flex justify-between items-center bg-stone-900 p-4 border border-[#3e141a]/30 rounded-lg">
                    <div className="space-y-1">
                      <span className="block font-bold text-stone-100">Hide unverified assemblies from directory catalog</span>
                      <p className="text-[10px] text-stone-400 font-sans leading-relaxed max-w-xl font-light">Completely filters out unverified organizer hosts and events from target student searches unless verified badge is granted.</p>
                    </div>
                    <button
                      onClick={() => {
                        const current = state.settings?.visibilityRules?.unverifiedEventsHidden ?? false;
                        updatePlatformSettings({
                          visibilityRules: {
                            ...(state.settings?.visibilityRules || {}),
                            unverifiedEventsHidden: !current
                          } as any
                        });
                        triggerSuccess("Dynamic verification catalog hide constraints synchronized.");
                      }}
                      className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 flex cursor-pointer ${
                        (state.settings?.visibilityRules?.unverifiedEventsHidden ?? false) ? 'bg-[#93032E] justify-end' : 'bg-stone-750 justify-start'
                      }`}
                    >
                      <div className="w-4 h-4 bg-white rounded-full shadow-md" />
                    </button>
                  </div>

                  <div className="flex justify-between items-center bg-stone-900 p-4 border border-[#3e141a]/30 rounded-lg">
                    <div className="space-y-1">
                      <span className="block font-bold text-stone-100">Allow unverified partner hosts to compile listings</span>
                      <p className="text-[10px] text-stone-400 font-sans leading-relaxed max-w-xl">Permits custom host accounts to register events initially as draft outlines before administrative licenses are granted.</p>
                    </div>
                    <button
                      onClick={() => {
                        const current = state.settings?.visibilityRules?.unverifiedOrganizersCanPost ?? true;
                        updatePlatformSettings({
                          visibilityRules: {
                            ...(state.settings?.visibilityRules || {}),
                            unverifiedOrganizersCanPost: !current
                          } as any
                        });
                        triggerSuccess("Dynamic unverified organizers list clearance modified.");
                      }}
                      className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 flex cursor-pointer ${
                        (state.settings?.visibilityRules?.unverifiedOrganizersCanPost ?? true) ? 'bg-[#93032E] justify-end' : 'bg-stone-750 justify-start'
                      }`}
                    >
                      <div className="w-4 h-4 bg-white rounded-full shadow-md" />
                    </button>
                  </div>

                </div>
              </div>

              {/* Integrations rules */}
              <div className="bg-black/45 border border-[#3e141a]/60 rounded-xl p-5 space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-[#ffacbc] font-bold">Future Integrational Nodes</h3>
                <p className="text-[11px] text-stone-400 font-sans leading-relaxed max-w-xl font-light">
                  Eventia maintains pre-initialized configuration wires for cryptographic Web3 credential storage, automatic Slack/Discord notifications, and calendar sync. Enable handles when required.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
                  <div className="p-3 bg-stone-850/40 border border-[#3e141a]/40 rounded-lg text-center opacity-60">
                    <span className="block font-bold text-stone-350">Slack Webhook</span>
                    <span className="text-[9px] text-[#ff4c6a]">DISCONNECTED</span>
                  </div>
                  <div className="p-3 bg-stone-850/40 border border-[#3e141a]/40 rounded-lg text-center opacity-60">
                    <span className="block font-bold text-stone-350">Discord Webhook</span>
                    <span className="text-[9px] text-[#ff4c6a]">DISCONNECTED</span>
                  </div>
                  <div className="p-3 bg-stone-850/40 border border-[#3e141a]/40 rounded-lg text-center opacity-60">
                    <span className="block font-bold text-stone-350">Clerk Webhook Sync</span>
                    <span className="text-[9px] text-emerald-400 font-bold font-mono">ESTABLISHED</span>
                  </div>
                  <div className="p-3 bg-stone-850/40 border border-[#3e141a]/40 rounded-lg text-center opacity-60">
                    <span className="block font-bold text-stone-350">WalletConnect</span>
                    <span className="text-[9px] text-stone-500">INTEGRATING</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* ========================================================
          MODAL A: EVENT AUTHORING & MODIFICATION FORM
         ======================================================== */}
      {showEventModal && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50 overflow-y-auto backdrop-blur-sm">
          <div className="bg-stone-900 border border-[#4a1c22] rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto text-xs p-6 space-y-4 shadow-2xl relative">
            <button 
              onClick={() => setShowEventModal(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-white border border-[#3e141a] p-1.5 bg-black/30 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <span className="text-[9px] font-mono text-[#ffacbc] uppercase tracking-widest font-bold">Assembly Content Matrix</span>
              <h3 className="font-serif text-xl font-light text-white">
                {editingEventId ? 'Modify Curation Event Blueprint' : 'Inaugurate New Live Assembly Listing'}
              </h3>
            </div>

            <form onSubmit={handleSaveEventSubmit} className="space-y-4 font-mono text-stone-200">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9.5px] uppercase text-stone-400 mb-1 font-bold">Event Title Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Geneva Diplomatic Arbitration Plenary"
                    value={formEventTitle}
                    onChange={(e) => setFormEventTitle(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[9.5px] uppercase text-stone-400 mb-1 font-bold">Curatorial Sector (Type)</label>
                  <select
                    value={formEventType}
                    onChange={(e) => setFormEventType(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  >
                    {state.settings?.categories.map(c => (
                      <option key={c.id} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[9.5px] uppercase text-stone-400 mb-1 font-bold">Curation Date Range</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2026-10-12 to 2026-10-16"
                    value={formEventDate}
                    onChange={(e) => setFormEventDate(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[9.5px] uppercase text-stone-400 mb-1 font-bold">Curation Time / Schedule</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 09:00 AM - 05:00 PM CET"
                    value={formEventTiming}
                    onChange={(e) => setFormEventTiming(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[9.5px] uppercase text-stone-400 mb-1 font-bold">Venue Location</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Geneva Castle, CH"
                    value={formEventLoc}
                    onChange={(e) => setFormEventLoc(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9.5px] uppercase text-stone-400 mb-1 font-bold">Headline Summary Description</label>
                <textarea
                  required
                  rows={2}
                  maxLength={180}
                  placeholder="Enter a brief, eye-catching text (maximum 180 chars)..."
                  value={formEventDesc}
                  onChange={(e) => setFormEventDesc(e.target.value)}
                  className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[9.5px] uppercase text-stone-400 mb-1 font-bold">Detailed Full Description (Rich formatting)</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Inscribe a detailed description of dynamic agendas and objectives..."
                  value={formEventFullDesc}
                  onChange={(e) => setFormEventFullDesc(e.target.value)}
                  className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9.5px] uppercase text-stone-400 mb-1 font-bold">Banner Image (HTTP/HTTPS URL)</label>
                  <input
                    type="text"
                    placeholder="e.g. https://images.unsplash.com/..."
                    value={formEventBanner}
                    onChange={(e) => setFormEventBanner(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[9.5px] uppercase text-stone-400 mb-1 font-bold">Application / Form Registration Link</label>
                  <input
                    type="text"
                    placeholder="e.g. https://forms.gle/..."
                    value={formEventRegLink}
                    onChange={(e) => setFormEventRegLink(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-[9.5px] uppercase text-stone-400 mb-1 font-bold">Admission / Delegate Fee</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Free or $150"
                    value={formEventFee}
                    onChange={(e) => setFormEventFee(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[9.5px] uppercase text-stone-400 mb-1 font-bold">Max Seat Limit</label>
                  <input
                    type="number"
                    required
                    value={formEventMaxPart}
                    onChange={(e) => setFormEventMaxPart(Number(e.target.value))}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[9.5px] uppercase text-stone-400 mb-1 font-bold">Criteria Dynamic Deadline</label>
                  <input
                    type="text"
                    required
                    placeholder="YYYY-MM-DD"
                    value={formEventDeadline}
                    onChange={(e) => setFormEventDeadline(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[9.5px] uppercase text-stone-400 mb-1 font-bold">Tags (Comma-separated)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Politics, Policy, Swiss"
                    value={formEventTags}
                    onChange={(e) => setFormEventTags(e.target.value)}
                    className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9.5px] uppercase text-stone-400 mb-1 font-bold">Eligibility Constraints / Requirements</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. High performing economics and geopolitics graduates."
                  value={formEventEligibility}
                  onChange={(e) => setFormEventEligibility(e.target.value)}
                  className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-6 pt-2 bg-black/25 p-4 border border-[#370e13] rounded-xl text-[10.5px]">
                
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formEventIsFeatured}
                    onChange={(e) => setFormEventIsFeatured(e.target.checked)}
                    className="accent-[#93032E]"
                  />
                  <span>Promote/Feature on Priority Ledger</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formEventIsVerified}
                    onChange={(e) => setFormEventIsVerified(e.target.checked)}
                    className="accent-[#93032E]"
                  />
                  <span>Grant Official Integrity seal badge</span>
                </label>

                <div className="flex items-center gap-2 ml-auto">
                  <span>Author Mode:</span>
                  <select
                    value={formEventStatus}
                    onChange={(e) => setFormEventStatus(e.target.value as any)}
                    className="bg-[#1c0709] border border-[#3a1015] rounded px-2 py-1 text-[10px]"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft Outline</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEventModal(false)}
                  className="font-mono text-xs uppercase bg-transparent hover:bg-stone-800 border border-stone-700 py-2 px-4 rounded-xl text-stone-300"
                >
                  Discard
                </button>
                <button
                  type="submit"
                  className="font-mono text-xs uppercase bg-[#93032E] hover:bg-[#b00537] text-white font-bold py-2 px-5 rounded-xl transition-all"
                >
                  {editingEventId ? 'Commit Modifications' : 'Publish Assembly'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL B: ACCOUNT EDITORIAL FORM (Users)
         ======================================================== */}
      {showUserModal && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50 overflow-y-auto backdrop-blur-sm">
          <div className="bg-stone-900 border border-[#4a1c22] rounded-2xl w-full max-w-xl text-xs p-6 space-y-4 shadow-2xl relative">
            <button 
              onClick={() => setShowUserModal(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-white border border-[#3e141a] p-1.5 bg-black/30 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <span className="text-[9px] font-mono text-[#ffacbc] uppercase tracking-widest font-bold">Institutional Credentialing Desk</span>
              <h3 className="font-serif text-xl font-light text-white">
                Edit {editingUserRole === 'student' ? 'Scholar Credentials' : 'Coordinating Host Credentials'}
              </h3>
            </div>

            <form onSubmit={handleSaveUserSubmit} className="space-y-4 font-mono text-stone-200">
              
              <div>
                <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">Display Full Name</label>
                <input
                  type="text"
                  required
                  value={formUserName}
                  onChange={(e) => setFormUserName(e.target.value)}
                  className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">Secured Email ID</label>
                <input
                  type="email"
                  required
                  value={formUserEmail}
                  onChange={(e) => setFormUserEmail(e.target.value)}
                  className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">
                  {editingUserRole === 'student' ? 'Academic College / University' : 'Organization Name Title'}
                </label>
                <input
                  type="text"
                  required
                  value={formUserSecondary}
                  onChange={(e) => setFormUserSecondary(e.target.value)}
                  className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-1 font-bold">
                  {editingUserRole === 'student' ? 'Scholar Personal Statement' : 'Partner Mission Manifesto'}
                </label>
                <textarea
                  rows={4}
                  value={formUserBio}
                  onChange={(e) => setFormUserBio(e.target.value)}
                  className="w-full bg-[#1c0709] border border-[#370e13] focus:border-[#ff4c6a] rounded-lg py-2 px-3 text-white outline-none leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-black/25 p-4 border border-[#370e13] rounded-xl text-[10.5px]">
                
                <div>
                  <label className="block text-[9px] tracking-widest uppercase text-stone-400 mb-1.5 font-bold">Clearance Status</label>
                  <select
                    value={formUserStatus}
                    onChange={(e) => setFormUserStatus(e.target.value as any)}
                    className="w-full bg-[#1c0709] border border-[#3e141a] rounded px-2.5 py-1.5 text-[#ffacbc]"
                  >
                    <option value="active">Active Explorer</option>
                    <option value="suspended">Suspended Entry</option>
                    <option value="banned">Banned Member</option>
                  </select>
                </div>

                {editingUserRole === 'student' ? (
                  <div>
                    <label className="block text-[9px] tracking-widest uppercase text-stone-400 mb-1.5 font-bold">Privilege Tier</label>
                    <select
                      value={formUserPrivilege}
                      onChange={(e) => setFormUserPrivilege(e.target.value as any)}
                      className="w-full bg-[#1c0709] border border-[#3e141a] rounded px-2.5 py-1.5 text-[#ffacbc]"
                    >
                      <option value="student">Certified Scholar</option>
                      <option value="sub-admin">Sub-Admin Clearance</option>
                    </select>
                  </div>
                ) : (
                  <div className="flex items-center">
                    <label className="flex items-center gap-1.5 mt-4 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formUserVerification}
                        onChange={(e) => setFormUserVerification(e.target.checked)}
                        className="accent-[#93032E]"
                      />
                      <span>Licensed Partner Seal</span>
                    </label>
                  </div>
                )}
              </div>

              {editingUserRole === 'student' && (
                <label className="flex items-center gap-1.5 p-1 text-[10.5px] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formUserVerification}
                    onChange={(e) => setFormUserVerification(e.target.checked)}
                    className="accent-[#93032E]"
                  />
                  <span>Assign official integrity verified seal badge to this scholar</span>
                </label>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUserModal(false)}
                  className="font-mono text-xs uppercase bg-transparent hover:bg-stone-800 border border-stone-700 py-2 px-4 rounded-xl text-stone-300"
                >
                  Discard
                </button>
                <button
                  type="submit"
                  className="font-mono text-xs uppercase bg-[#93032E] hover:bg-[#b00537] text-white font-bold py-2 px-5 rounded-xl transition-all"
                >
                  Sync User Credentials
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

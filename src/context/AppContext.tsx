import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  StudentProfile,
  OrganizerProfile,
  EventOpportunity,
  LongTermOpportunity,
  Application,
  SavedItem,
  Review,
  SystemStats,
  UserRole,
  AboutUsContent,
  PlatformSettings,
  FAQItem,
  PlatformCategory
} from '../types';
import {
  loadState,
  saveState,
  EventiaState,
  INITIAL_STUDENTS,
  INITIAL_ORGANIZERS
} from '../data';
import { THEMES } from '../themes';
import { useUser, useClerk } from '@clerk/clerk-react';

interface AppContextProps {
  state: EventiaState;
  currentUser: { id: string; email: string; name: string; role: UserRole } | null;
  currentStudent: StudentProfile | null;
  currentOrganizer: OrganizerProfile | null;
  authModalOpen: boolean;
  authModalTab: 'login' | 'signup';
  setAuthModalOpen: (open: boolean) => void;
  setAuthModalTab: (tab: 'login' | 'signup') => void;
  
  // Theme state
  activeTheme: string;
  setActiveTheme: (theme: string) => void;
  
  // Auth Operations
  login: (email: string, role: UserRole, password?: string) => boolean;
  loginAsUser: (id: string, role: UserRole) => void;
  signupStudent: (profile: Omit<StudentProfile, 'id'>) => void;
  signupOrganizer: (profile: Omit<OrganizerProfile, 'id' | 'isVerified'>) => void;
  logout: () => void;
  
  // Student Actions
  saveItem: (targetId: string, targetType: 'event' | 'opportunity') => void;
  unsaveItem: (targetId: string, targetType: 'event' | 'opportunity') => void;
  applyToItem: (targetId: string, targetType: 'event' | 'opportunity', coverLetter: string) => boolean;
  submitReview: (targetId: string, rating: number, comment: string) => void;
  updateStudentProfile: (profile: Partial<StudentProfile>) => void;
  
  // Organizer Actions
  createEvent: (eventData: Omit<EventOpportunity, 'id' | 'organizerId' | 'organizerName' | 'registeredCount' | 'slug'>) => void;
  createLongTermOpportunity: (oppData: Omit<LongTermOpportunity, 'id' | 'organizerId' | 'organizerName' | 'slug'>) => void;
  updateApplicationStatus: (appId: string, status: 'pending' | 'offered' | 'rejected' | 'accepted', notes?: string) => void;
  updateOrganizerProfile: (profile: Partial<OrganizerProfile>) => void;

  // Admin Actions
  toggleVerification: (orgId: string) => void;
  deleteItem: (id: string, type: 'event' | 'opportunity') => void;
  updateAboutUs: (content: Partial<AboutUsContent>) => void;
  updatePlatformSettings: (settings: Partial<PlatformSettings>) => void;
  updateEventDetails: (eventId: string, details: Partial<EventOpportunity>) => void;
  adminCreateEvent: (eventData: EventOpportunity) => void;
  adminCreateSubAdmin: (studentProfile: StudentProfile) => void;
  updateUserProfile: (userId: string, role: string, profile: Partial<StudentProfile | OrganizerProfile>) => void;
  deleteUserAdmin: (userId: string, role: string) => void;
  moderateReview: (reviewId: string, action: 'approve' | 'delete') => void;

  // View state
  view: string;
  setView: (view: string) => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [appState, setAppState] = useState<EventiaState>(() => loadState());
  const [view, setView] = useState<string>('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'signup'>('login');
  const [activeTheme, setActiveTheme] = useState<string>(() => localStorage.getItem('eventia_theme') || 'signature');

  // Clerk state integration
  const { isSignedIn, user, isLoaded } = useUser();
  const { signOut } = useClerk();

  // Sync Clerk Session to local state
  useEffect(() => {
    if (!isLoaded) return;

    if (isSignedIn && user) {
      const email = user.primaryEmailAddress?.emailAddress || '';
      
      // Look for existing student by email
      const existingStudent = appState.students.find(s => s.email.toLowerCase() === email.toLowerCase());
      if (existingStudent) {
        if (!appState.currentSession.user || appState.currentSession.user.id !== existingStudent.id) {
          setAppState(prev => ({
            ...prev,
            currentSession: {
              user: { id: existingStudent.id, email: existingStudent.email, name: existingStudent.name, role: 'student' }
            }
          }));
        }
      } else {
        // Look for existing organizer
        const existingOrganizer = appState.organizers.find(o => o.email.toLowerCase() === email.toLowerCase());
        if (existingOrganizer) {
          if (!appState.currentSession.user || appState.currentSession.user.id !== existingOrganizer.id) {
            setAppState(prev => ({
              ...prev,
              currentSession: {
                user: { id: existingOrganizer.id, email: existingOrganizer.email, name: existingOrganizer.organizationName, role: 'organizer' }
              }
            }));
          }
        } else {
          // Provision a new student profile for this Clerk user
          const newId = `clerk_${user.id}`;
          const alreadyAdded = appState.students.some(s => s.id === newId);
          if (!alreadyAdded) {
            const newStudent: StudentProfile = {
              id: newId,
              name: user.fullName || user.firstName || 'Scholarly Explorer',
              email: email,
              college: 'Eventia Global Scholar',
              major: 'Interdisciplinary Inquiry',
              graduationYear: '2028',
              bio: 'A verified academic voyager authenticated via Clerk',
              skills: 'Advanced Rigor, Empirical Research',
              linkedinUrl: '',
              githubUrl: '',
              statement: 'Admitted access profile verified via global secure federated authentication.',
              targetPrograms: ['Fellowships', 'Conferences', 'Physical Retreats'],
              age: 21,
              password: 'clerk-managed'
            };

            setAppState(prev => ({
              ...prev,
              students: [...prev.students, newStudent],
              currentSession: {
                user: { id: newId, email: email, name: newStudent.name, role: 'student' }
              }
            }));
          } else {
            if (!appState.currentSession.user || appState.currentSession.user.id !== newId) {
              const matched = appState.students.find(s => s.id === newId);
              setAppState(prev => ({
                ...prev,
                currentSession: {
                  user: { id: newId, email: email, name: matched?.name || 'Scholarly Explorer', role: 'student' }
                }
              }));
            }
          }
        }
      }
    } else {
      // If signed out of Clerk but we have active clerk-based session, log out locally too
      if (appState.currentSession.user && appState.currentSession.user.id.startsWith('clerk_')) {
        setAppState(prev => ({
          ...prev,
          currentSession: { user: null }
        }));
      }
    }
  }, [isSignedIn, user, isLoaded, appState.students, appState.organizers, appState.currentSession.user]);

  useEffect(() => {
    saveState(appState);
  }, [appState]);

  useEffect(() => {
    localStorage.setItem('eventia_theme', activeTheme);
    const themeObj = THEMES.find(t => t.id === activeTheme) || THEMES[0];
    const root = document.documentElement;
    if (root) {
      root.style.setProperty('--primary', themeObj.primary);
      root.style.setProperty('--background', themeObj.background);
      root.style.setProperty('--surface', themeObj.surface);
      root.style.setProperty('--accent', themeObj.accent);
      root.style.setProperty('--text', themeObj.text);
      root.style.setProperty('--muted', themeObj.muted);
      
      // Add custom helper for contrast-rich styling based on theme brightness
      root.style.setProperty('--is-dark-theme', themeObj.isDark ? '1' : '0');
    }
  }, [activeTheme]);

  const currentUser = appState.currentSession.user;

  // Get active student profile if role is 'student'
  const currentStudent = currentUser && currentUser.role === 'student'
    ? appState.students.find(s => s.id === currentUser.id) || null
    : null;

  // Get active organizer profile if role is 'organizer'
  const currentOrganizer = currentUser && currentUser.role === 'organizer'
    ? appState.organizers.find(o => o.id === currentUser.id) || null
    : null;

  // ----------------------------------------
  // ACTIONS
  // ----------------------------------------

  const login = (email: string, role: UserRole, password?: string): boolean => {
    // If the email matches the Master Admin, automatically routes as administrator role
    const effectiveRole = email.toLowerCase() === 'admin@eventia.com' ? 'admin' : role;

    // Lookup user in pre-loaded lists
    if (effectiveRole === 'student') {
      const student = appState.students.find(s => s.email.toLowerCase() === email.toLowerCase());
      if (student) {
        const expectedPassword = student.password || 'password';
        if (password === expectedPassword) {
          setAppState(prev => ({
            ...prev,
            currentSession: {
              user: { id: student.id, email: student.email, name: student.name, role: 'student' }
            }
          }));
          return true;
        }
      }
    } else if (effectiveRole === 'organizer') {
      const organizer = appState.organizers.find(o => o.email.toLowerCase() === email.toLowerCase());
      if (organizer) {
        setAppState(prev => ({
          ...prev,
          currentSession: {
            user: { id: organizer.id, email: organizer.email, name: organizer.organizationName, role: 'organizer' }
          }
        }));
        return true;
      }
    } else if (effectiveRole === 'admin' && email.toLowerCase() === 'admin@eventia.com') {
      setAppState(prev => ({
        ...prev,
        currentSession: {
          user: { id: 'admin_1', email: 'admin@eventia.com', name: 'Platform Director', role: 'admin' }
        }
      }));
      return true;
    }
    return false;
  };

  const loginAsUser = (id: string, role: UserRole) => {
    if (role === 'student') {
      const student = appState.students.find(s => s.id === id);
      if (student) {
        setAppState(prev => ({
          ...prev,
          currentSession: {
            user: { id: student.id, email: student.email, name: student.name, role: 'student' }
          }
        }));
      }
    } else if (role === 'organizer') {
      const o = appState.organizers.find(org => org.id === id);
      if (o) {
        setAppState(prev => ({
          ...prev,
          currentSession: {
            user: { id: o.id, email: o.email, name: o.organizationName, role: 'organizer' }
          }
        }));
      }
    } else if (role === 'admin') {
      setAppState(prev => ({
        ...prev,
        currentSession: {
          user: { id: 'admin_1', email: 'admin@eventia.com', name: 'Executive Director', role: 'admin' }
        }
      }));
    }
  };

  const signupStudent = (profile: Omit<StudentProfile, 'id'>) => {
    const newId = `student_${appState.students.length + 1}`;
    const newStudent: StudentProfile = {
      ...profile,
      id: newId
    };

    setAppState(prev => ({
      ...prev,
      students: [...prev.students, newStudent],
      currentSession: {
        user: { id: newId, email: newStudent.email, name: newStudent.name, role: 'student' }
      }
    }));
  };

  const signupOrganizer = (profile: Omit<OrganizerProfile, 'id' | 'isVerified'>) => {
    const newId = `org_${appState.organizers.length + 1}`;
    const newOrganizer: OrganizerProfile = {
      ...profile,
      id: newId,
      isVerified: false
    };

    setAppState(prev => ({
      ...prev,
      organizers: [...prev.organizers, newOrganizer],
      currentSession: {
        user: { id: newId, email: newOrganizer.email, name: newOrganizer.organizationName, role: 'organizer' }
      }
    }));
  };

  const logout = () => {
    if (isSignedIn) {
      signOut();
    }
    setAppState(prev => ({
      ...prev,
      currentSession: { user: null }
    }));
  };

  const saveItem = (targetId: string, targetType: 'event' | 'opportunity') => {
    if (!currentUser) return;
    const exists = appState.savedItems.some(
      item => item.studentId === currentUser.id && item.targetId === targetId && item.targetType === targetType
    );
    if (exists) return;

    const newItem: SavedItem = {
      id: `save_${Date.now()}`,
      studentId: currentUser.id,
      targetId,
      targetType,
      savedAt: new Date().toISOString()
    };

    setAppState(prev => ({
      ...prev,
      savedItems: [...prev.savedItems, newItem]
    }));
  };

  const unsaveItem = (targetId: string, targetType: 'event' | 'opportunity') => {
    if (!currentUser) return;
    setAppState(prev => ({
      ...prev,
      savedItems: prev.savedItems.filter(
        item => !(item.studentId === currentUser.id && item.targetId === targetId && item.targetType === targetType)
      )
    }));
  };

  const applyToItem = (targetId: string, targetType: 'event' | 'opportunity', coverLetter: string): boolean => {
    if (!currentUser || currentUser.role !== 'student') return false;

    // Check pre-existing application
    const exists = appState.applications.some(
      app => app.studentId === currentUser.id && app.targetId === targetId && app.targetType === targetType
    );
    if (exists) return false;

    const targetTitle = targetType === 'event'
      ? appState.events.find(e => e.id === targetId)?.title || 'Selected Event'
      : appState.opportunities.find(o => o.id === targetId)?.title || 'Selected Opportunity';

    const newApp: Application = {
      id: `app_${Date.now()}`,
      studentId: currentUser.id,
      studentName: currentUser.name,
      studentCollege: currentStudent?.college || 'Selected University',
      targetId,
      targetTitle,
      targetType,
      status: 'pending',
      appliedAt: new Date().toISOString(),
      coverLetter
    };

    setAppState(prev => {
      // Increment registeredCount if target is an event
      let updatedEvents = [...prev.events];
      if (targetType === 'event') {
        updatedEvents = prev.events.map(ev => 
          ev.id === targetId 
            ? { ...ev, registeredCount: Math.min(ev.maxParticipants, ev.registeredCount + 1) } 
            : ev
        );
      }

      return {
        ...prev,
        events: updatedEvents,
        applications: [...prev.applications, newApp]
      };
    });

    return true;
  };

  const submitReview = (targetId: string, rating: number, comment: string) => {
    if (!currentUser || currentUser.role !== 'student') return;

    const newReview: Review = {
      id: `rev_${Date.now()}`,
      targetId,
      studentId: currentUser.id,
      studentName: currentUser.name,
      rating,
      comment,
      createdAt: new Date().toISOString()
    };

    setAppState(prev => ({
      ...prev,
      reviews: [...prev.reviews, newReview]
    }));
  };

  const updateStudentProfile = (updatedFields: Partial<StudentProfile>) => {
    if (!currentUser || currentUser.role !== 'student') return;

    setAppState(prev => ({
      ...prev,
      students: prev.students.map(s => 
        s.id === currentUser.id ? { ...s, ...updatedFields } : s
      )
    }));
  };

  const createEvent = (eventData: Omit<EventOpportunity, 'id' | 'organizerId' | 'organizerName' | 'registeredCount' | 'slug'>) => {
    if (!currentUser || currentUser.role !== 'organizer' || !currentOrganizer) return;

    const newId = `event_${appState.events.length + 1}`;
    const slug = eventData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const newEvent: EventOpportunity = {
      ...eventData,
      id: newId,
      slug,
      organizerId: currentOrganizer.id,
      organizerName: currentOrganizer.organizationName,
      registeredCount: 0,
      agenda: eventData.agenda || [
        '09:00 - High-Table Welcome Address',
        '11:00 - Masterclasses and Technical Audits',
        '14:00 - Prototyping Circle Discussions',
        '18:00 - Feedback Panel Evaluations'
      ]
    };

    setAppState(prev => ({
      ...prev,
      events: [...prev.events, newEvent]
    }));
  };

  const createLongTermOpportunity = (oppData: Omit<LongTermOpportunity, 'id' | 'organizerId' | 'organizerName' | 'slug'>) => {
    if (!currentUser || currentUser.role !== 'organizer' || !currentOrganizer) return;

    const newId = `opp_${appState.opportunities.length + 1}`;
    const slug = oppData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const newOpp: LongTermOpportunity = {
      ...oppData,
      id: newId,
      slug,
      organizerId: currentOrganizer.id,
      organizerName: currentOrganizer.organizationName
    };

    setAppState(prev => ({
      ...prev,
      opportunities: [...prev.opportunities, newOpp]
    }));
  };

  const updateApplicationStatus = (appId: string, status: 'pending' | 'offered' | 'rejected' | 'accepted', notes?: string) => {
    setAppState(prev => ({
      ...prev,
      applications: prev.applications.map(app => 
        app.id === appId 
          ? { ...app, status, organizerNotes: notes || app.organizerNotes } 
          : app
      )
    }));
  };

  const updateOrganizerProfile = (updatedFields: Partial<OrganizerProfile>) => {
    if (!currentUser || currentUser.role !== 'organizer') return;

    setAppState(prev => ({
      ...prev,
      organizers: prev.organizers.map(o => 
        o.id === currentUser.id ? { ...o, ...updatedFields } : o
      )
    }));
  };

  const toggleVerification = (orgId: string) => {
    setAppState(prev => ({
      ...prev,
      organizers: prev.organizers.map(o => 
        o.id === orgId ? { ...o, isVerified: !o.isVerified } : o
      )
    }));
  };

  const deleteItem = (id: string, type: 'event' | 'opportunity') => {
    setAppState(prev => {
      if (type === 'event') {
        return {
          ...prev,
          events: prev.events.filter(e => e.id !== id),
          applications: prev.applications.filter(app => !(app.targetId === id && app.targetType === 'event')),
          savedItems: prev.savedItems.filter(s => !(s.targetId === id && s.targetType === 'event'))
        };
      } else {
        return {
          ...prev,
          opportunities: prev.opportunities.filter(o => o.id !== id),
          applications: prev.applications.filter(app => !(app.targetId === id && app.targetType === 'opportunity')),
          savedItems: prev.savedItems.filter(s => !(s.targetId === id && s.targetType === 'opportunity'))
        };
      }
    });
  };

  const updateAboutUs = (content: Partial<AboutUsContent>) => {
    setAppState(prev => ({
      ...prev,
      aboutUs: {
        ...prev.aboutUs,
        ...content
      }
    }));
  };

  const updatePlatformSettings = (settings: Partial<PlatformSettings>) => {
    setAppState(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...settings
      }
    }));
  };

  const updateEventDetails = (eventId: string, details: Partial<EventOpportunity>) => {
    setAppState(prev => ({
      ...prev,
      events: prev.events.map(ev => {
        if (ev.id === eventId) {
          return { ...ev, ...details };
        }
        return ev;
      })
    }));
  };

  const adminCreateEvent = (eventData: EventOpportunity) => {
    setAppState(prev => ({
      ...prev,
      events: [...prev.events, eventData]
    }));
  };

  const adminCreateSubAdmin = (studentProfile: StudentProfile) => {
    setAppState(prev => ({
      ...prev,
      students: [...prev.students, studentProfile]
    }));
  };

  const updateUserProfile = (userId: string, role: string, profile: Partial<StudentProfile | OrganizerProfile>) => {
    setAppState(prev => {
      if (role === 'student') {
        return {
          ...prev,
          students: prev.students.map(std => {
            if (std.id === userId) {
              return { ...std, ...profile } as StudentProfile;
            }
            return std;
          })
        };
      } else {
        return {
          ...prev,
          organizers: prev.organizers.map(org => {
            if (org.id === userId) {
              return { ...org, ...profile } as OrganizerProfile;
            }
            return org;
          })
        };
      }
    });
  };

  const deleteUserAdmin = (userId: string, role: string) => {
    setAppState(prev => {
      if (role === 'student') {
        return {
          ...prev,
          students: prev.students.filter(s => s.id !== userId),
          reviews: prev.reviews.filter(r => r.studentId !== userId),
          applications: prev.applications.filter(a => a.studentId !== userId),
          savedItems: prev.savedItems.filter(s => s.studentId !== userId)
        };
      } else {
        return {
          ...prev,
          organizers: prev.organizers.filter(o => o.id !== userId)
        };
      }
    });
  };

  const moderateReview = (reviewId: string, action: 'approve' | 'delete') => {
    setAppState(prev => {
      if (action === 'delete') {
        return {
          ...prev,
          reviews: prev.reviews.filter(r => r.id !== reviewId)
        };
      }
      return prev;
    });
  };

  return (
    <AppContext.Provider
      value={{
        state: appState,
        currentUser,
        currentStudent,
        currentOrganizer,
        authModalOpen,
        authModalTab,
        setAuthModalOpen,
        setAuthModalTab,
        login,
        loginAsUser,
        signupStudent,
        signupOrganizer,
        logout,
        saveItem,
        unsaveItem,
        applyToItem,
        submitReview,
        updateStudentProfile,
        createEvent,
        createLongTermOpportunity,
        updateApplicationStatus,
        updateOrganizerProfile,
        toggleVerification,
        deleteItem,
        updateAboutUs,
        updatePlatformSettings,
        updateEventDetails,
        adminCreateEvent,
        adminCreateSubAdmin,
        updateUserProfile,
        deleteUserAdmin,
        moderateReview,
        view,
        setView,
        activeTheme,
        setActiveTheme
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

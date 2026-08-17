/**
 * Types for Eventia - Luxury Student-Opportunity Platform
 */

export type UserRole = 'student' | 'organizer' | 'admin' | 'sub-admin';

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  college: string;
  major: string;
  graduationYear: string;
  bio: string;
  skills: string; // Comma separated list
  linkedinUrl: string;
  githubUrl: string;
  statement: string; // Personal statement of purpose
  targetPrograms: string[]; // e.g. ["Fellowships", "Research"]
  age?: number;
  password?: string;
  status?: 'active' | 'suspended' | 'banned';
  role?: UserRole;
  isVerified?: boolean;
  subAdminPermissions?: string[]; // permissions like "manage_events", "manage_users", "manage_about_us", "manage_verification"
}

export interface OrganizerProfile {
  id: string;
  name: string; // Contact person
  email: string;
  organizationName: string;
  sector: string; // e.g. "Web3 Research", "Global Youth Governance"
  domain: string; // e.g. "stanfordweb3.org"
  mission: string;
  isVerified: boolean;
  status?: 'active' | 'suspended' | 'banned';
}

export interface AuthSession {
  user: {
    id: string;
    email: string;
    name: string;
    role: UserRole;
  } | null;
}

export type EventType =
  | 'creativity'
  | 'activity'
  | 'service';

export interface AboutUsContent {
  founderName: string;
  founderTitle: string;
  founderDescription: string;
  founderImage: string;
  teamDescription: string;
  missionText: string;
  backgroundContent: string;
}

export interface EventOpportunity {
  id: string;
  title: string;
  slug: string;
  type: EventType | string; // Allow dynamic category strings
  organizerId: string;
  organizerName: string;
  date: string;
  location: string;
  description: string;
  fullDescription: string;
  agenda?: string[];
  eligibility: string;
  applicationDeadline: string;
  fee: string; // "$150", "Free"
  isFeatured: boolean;
  tags: string[];
  maxParticipants: number;
  registeredCount: number;
  bannerImage?: string;
  timing?: string;
  registrationLink?: string;
  status?: 'published' | 'draft';
  isVerified?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface PlatformCategory {
  id: string;
  label: string;
  value: string;
  isHidden?: boolean;
  order: number;
}

export interface PlatformSettings {
  heroTitle: string;
  heroSubtext: string;
  heroMainCta: string;
  heroSecCta: string;
  bannerImage: string;
  supportEmail: string;
  contactPhone: string;
  instagramHandle: string;
  twitterHandle: string;
  linkedinUrl: string;
  copyrightText: string;
  statsScholarCount: number;
  statsAssetCount: number;
  statsMatchPercentage: string;
  faqs: FAQItem[];
  categories: PlatformCategory[];
  visibilityRules: {
    unverifiedEventsHidden: boolean;
    requireLoginToApply: boolean;
    unverifiedOrganizersCanPost: boolean;
  };
}

export type OpportunityType =
  | 'fellowship'
  | 'internship'
  | 'research'
  | 'scholarship'
  | 'leadership_program'
  | 'ambassador_program';

export interface LongTermOpportunity {
  id: string;
  title: string;
  slug: string;
  type: OpportunityType;
  organizerId: string;
  organizerName: string;
  duration: string; // e.g. "3 months", "Academic Year"
  location: string; // e.g. "Zürich, CH", "Remote"
  stipend: string; // e.g. "$5,000 / month", "Fully Funded"
  description: string;
  fullDescription: string;
  eligibility: string;
  applicationDeadline: string;
  isFeatured: boolean;
  tags: string[];
}

export interface Application {
  id: string;
  studentId: string;
  studentName: string;
  studentCollege: string;
  targetId: string; // Reference to EventOpportunity or LongTermOpportunity ID
  targetTitle: string;
  targetType: 'event' | 'opportunity';
  status: 'pending' | 'offered' | 'rejected' | 'accepted';
  appliedAt: string;
  coverLetter: string;
  organizerNotes?: string;
}

export interface SavedItem {
  id: string;
  studentId: string;
  targetId: string;
  targetType: 'event' | 'opportunity';
  savedAt: string;
}

export interface Review {
  id: string;
  targetId: string; // EventOpportunity ID or LongTermOpportunity ID
  studentId: string;
  studentName: string;
  rating: number; // 1-5 stars
  comment: string;
  createdAt: string;
}

export interface SystemStats {
  opportunitiesCount: number;
  studentsCount: number;
  partnersCount: number;
  matchRate: string;
}

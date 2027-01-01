export type CourseId = 'hsc-a-level' | 'ssc-o-level';

export interface CourseModule {
  subject: 'Biology' | 'Chemistry';
  topics: string[];
}

export interface CourseItem {
  id: CourseId;
  code: string;
  title: string;
  level: string;
  subjects: ('Biology' | 'Chemistry')[];
  targetAudience: string;
  shortDescription: string;
  detailedOverview: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  curriculum: CourseModule[];
  scheduleSummary: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  institution: string;
  description: string;
}

export interface TeachingStrength {
  title: string;
  description: string;
  icon: 'layers' | 'compass' | 'sparkles' | 'clipboard' | 'award';
}

export interface InstructorProfile {
  brandName: string;
  instructorName: string;
  roleTitle: string;
  photo: string;
  photoAlt: string;
  experiencePhoto: string;
  experiencePhotoAlt: string;
  shortBio: string;
  academicBackground: string;
  university: string;
  experienceYears: string;
  expertiseAreas: string[];
  stats: {
    value: string;
    label: string;
  }[];
  strengths: TeachingStrength[];
  timeline: TimelineItem[];
}

export interface Testimonial {
  id: string;
  name: string;
  academicInfo: string;
  academicLevel: string;
  hscGpa: string;
  sscGpa: string;
  email?: string;
  quote: string;
  rating: number;
  avatarUrl?: string;
}

export interface ContactInfo {
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string; // Digits only with country code, e.g. 8801XXXXXXXXX
  email: string;
  linkedinUrl?: string;
  linkedinHandle?: string;
  facebookUrl?: string;
  facebookHandle?: string;
  location: string;
  responseHours: string;
}

export interface EnrollmentFormData {
  studentName: string;
  program: CourseId;
  subjectInterest: 'Both Biology & Chemistry' | 'Biology' | 'Chemistry';
  phone: string;
  email: string;
  message: string;
}

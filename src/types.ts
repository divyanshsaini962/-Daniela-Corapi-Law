export type ActivePage = 'home' | 'about' | 'practice-areas' | 'mediation-adr' | 'contact';

export interface PracticeArea {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string; // we will map these to lucide icons
  frequentCases: string[];
  faqs: { question: string; answer: string }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export interface CredentialTimeline {
  year: string;
  title: string;
  institution: string;
  description: string;
}

export interface RateItem {
  id: string;
  title: string;
  duration: string;
  rate: string;
  details: string;
  partiesSupported: string;
}

export interface ConsultationRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  practiceArea: string;
  description: string;
  submittedAt: string;
  status: 'pending' | 'reviewed';
}

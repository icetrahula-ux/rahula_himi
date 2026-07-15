export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export interface ProjectBrief {
  projectType: 'landing' | 'fullstack' | 'ecommerce' | 'custom_api';
  features: string[];
  description: string;
  timelineWeeks: number;
  architecture?: string;
  estimatedCost?: string;
  recommendedFeatures?: string[];
  summary?: string;
}

export interface Inquiry {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone?: string;
  projectBrief: ProjectBrief;
  status: 'Received' | 'Planning' | 'In Progress' | 'Quality Assurance' | 'Completed';
  submittedAt: string;
  notes?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  badge: string;
  pricing: string;
  techs: string[];
}

export interface ModuleItem {
  id: string;
  title: string;
  requirement: string;
  topics?: string[];
}

export interface CertificationLevel {
  level: string;
  title: string;
  duration: string;
  institute: string;
  desc: string;
  modules: ModuleItem[];
}

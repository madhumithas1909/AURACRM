export type LeadStage = 'New' | 'Contacted' | 'Qualified' | 'Proposal Sent' | 'Negotiation' | 'Won' | 'Lost';

export type DealStage = 'New' | 'Qualified' | 'Meeting' | 'Proposal' | 'Negotiation' | 'Won';

export type UserRole = 'Admin' | 'Manager' | 'Sales' | 'Member' | 'Read Only';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  title: string;
  status: 'active' | 'away' | 'offline';
}

export interface Note {
  id: string;
  content: string;
  createdAt: string;
  author: string;
  aiGenerated?: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  size: string;
  uploadedAt: string;
  type: string;
  url: string;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  stage: LeadStage;
  value: number;
  ownerId: string;
  ownerName: string;
  score: number; // 0 - 100 AI score
  scoreFactors?: string[];
  lastContacted: string;
  createdAt: string;
  source: string;
  notes: Note[];
  attachments: Attachment[];
  avatar?: string;
}

export interface Contact {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  address: string;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
  };
  notes: string;
  relatedDealIds: string[];
  relatedMeetingIds: string[];
  avatar?: string;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  revenue: string;
  website: string;
  location: string;
  contactsCount: number;
  dealsCount: number;
  overview: string;
  logo?: string;
}

export interface Deal {
  id: string;
  title: string;
  company: string;
  value: number;
  stage: DealStage;
  expectedClose: string;
  owner: string;
  probability: number;
  contactName: string;
  lastActivity: string;
}

export interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
  assignee: string;
  leadId?: string;
  leadName?: string;
  reminder?: string;
  category: 'Call' | 'Follow-up' | 'Email' | 'Meeting' | 'Review';
}

export interface CalendarEvent {
  id: string;
  title: string;
  type: 'meeting' | 'call' | 'deadline' | 'followup' | 'task';
  date: string;
  time: string;
  client: string;
  attendees: string[];
  locationOrLink?: string;
}

export interface Activity {
  id: string;
  type: 'lead_created' | 'deal_stage_changed' | 'email_sent' | 'meeting_scheduled' | 'file_uploaded' | 'ai_action';
  description: string;
  timestamp: string;
  user: string;
  target?: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  type: 'contract' | 'quotation' | 'proposal' | 'invoice' | 'image' | 'pdf';
  size: string;
  uploadedAt: string;
  url: string;
  dealName?: string;
}

export interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  action: string;
  active: boolean;
  runsCount: number;
}

export interface IntegrationItem {
  id: string;
  name: string;
  iconName: string;
  description: string;
  connected: boolean;
  category: 'Communication' | 'Calendar' | 'Storage' | 'Payment' | 'Dev';
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  type: 'reminder' | 'ai' | 'activity' | 'team';
}

export type ViewTab = 
  | 'dashboard'
  | 'leads'
  | 'contacts'
  | 'companies'
  | 'pipeline'
  | 'tasks'
  | 'calendar'
  | 'documents'
  | 'timeline'
  | 'analytics'
  | 'copilot'
  | 'team'
  | 'automations'
  | 'integrations'
  | 'profile';

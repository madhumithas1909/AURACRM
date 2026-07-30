import { 
  User, Lead, Contact, Company, Deal, Task, CalendarEvent, 
  Activity, DocumentItem, AutomationRule, IntegrationItem, NotificationItem 
} from '../types';

export const initialUsers: User[] = [
  {
    id: 'usr-1',
    name: 'Alex Morgan',
    email: 'alex.morgan@auracrm.io',
    role: 'Admin',
    title: 'Head of Sales Operations',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'usr-2',
    name: 'Sarah Jenkins',
    email: 'sarah.j@auracrm.io',
    role: 'Manager',
    title: 'Senior Account Executive',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'usr-3',
    name: 'David Chen',
    email: 'david.c@auracrm.io',
    role: 'Sales',
    title: 'Growth Specialist',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'usr-4',
    name: 'Elena Rostova',
    email: 'elena.r@auracrm.io',
    role: 'Member',
    title: 'Client Success Manager',
    status: 'away',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
  },
];

export const initialLeads: Lead[] = [
  {
    id: 'lead-1',
    name: 'Apex Digital Solutions',
    company: 'Apex Digital Corp',
    email: 'contact@apexdigital.io',
    phone: '+1 (555) 234-5678',
    stage: 'Negotiation',
    value: 42000,
    ownerId: 'usr-1',
    ownerName: 'Alex Morgan',
    score: 92,
    scoreFactors: ['High budget match', 'Opened proposal 4 times', 'CTO involved in calls'],
    lastContacted: '2026-07-24T14:30:00Z',
    createdAt: '2026-07-10',
    source: 'Website Form',
    notes: [
      {
        id: 'n-1',
        content: 'Client confirmed $42k budget. Reviewing security compliance SLA.',
        createdAt: '2026-07-23T10:15:00Z',
        author: 'Alex Morgan',
      }
    ],
    attachments: [
      {
        id: 'att-1',
        name: 'Apex_SLA_Draft_v2.pdf',
        size: '2.4 MB',
        uploadedAt: '2026-07-23',
        type: 'pdf',
        url: '#'
      }
    ]
  },
  {
    id: 'lead-2',
    name: 'Nova Health Technologies',
    company: 'Nova Health',
    email: 'sales@novahealth.tech',
    phone: '+1 (555) 987-6543',
    stage: 'Proposal Sent',
    value: 28000,
    ownerId: 'usr-2',
    ownerName: 'Sarah Jenkins',
    score: 88,
    scoreFactors: ['Inbound lead', 'Immediate Q3 deadline', 'Decision maker approval'],
    lastContacted: '2026-07-22T16:00:00Z',
    createdAt: '2026-07-12',
    source: 'LinkedIn Ad',
    notes: [
      {
        id: 'n-2',
        content: 'Sent detailed custom workflow proposal. Awaiting board sign-off.',
        createdAt: '2026-07-22T16:05:00Z',
        author: 'Sarah Jenkins',
      }
    ],
    attachments: []
  },
  {
    id: 'lead-3',
    name: 'Horizon Logistics',
    company: 'Horizon Global',
    email: 'ops@horizonlogistics.com',
    phone: '+1 (555) 345-6789',
    stage: 'Contacted',
    value: 15000,
    ownerId: 'usr-3',
    ownerName: 'David Chen',
    score: 84,
    scoreFactors: ['Fast email response', 'Growing team size (+15%)'],
    lastContacted: '2026-07-24T11:00:00Z',
    createdAt: '2026-07-18',
    source: 'Referral',
    notes: [],
    attachments: []
  },
  {
    id: 'lead-4',
    name: 'Pulse Media Studio',
    company: 'Pulse Media LLC',
    email: 'hello@pulsemedia.co',
    phone: '+1 (555) 876-5432',
    stage: 'Qualified',
    value: 18000,
    ownerId: 'usr-1',
    ownerName: 'Alex Morgan',
    score: 65,
    scoreFactors: ['No activity for 10 days', 'Secondary stakeholder lead'],
    lastContacted: '2026-07-14T09:00:00Z',
    createdAt: '2026-07-05',
    source: 'Cold Email',
    notes: [],
    attachments: []
  },
  {
    id: 'lead-5',
    name: 'ByteCloud Advisory',
    company: 'ByteCloud Inc',
    email: 'info@bytecloud.io',
    phone: '+1 (555) 432-1098',
    stage: 'New',
    value: 12500,
    ownerId: 'usr-2',
    ownerName: 'Sarah Jenkins',
    score: 72,
    scoreFactors: ['Downloaded whitepaper', 'Visited pricing page 3x'],
    lastContacted: '2026-07-24T08:20:00Z',
    createdAt: '2026-07-24',
    source: 'Website Organic',
    notes: [],
    attachments: []
  },
  {
    id: 'lead-6',
    name: 'Vanguard SaaS Platforms',
    company: 'Vanguard Systems',
    email: 'partners@vanguard.io',
    phone: '+1 (555) 678-9012',
    stage: 'Won',
    value: 55000,
    ownerId: 'usr-1',
    ownerName: 'Alex Morgan',
    score: 98,
    scoreFactors: ['Contract signed', 'Payment processed'],
    lastContacted: '2026-07-20T15:00:00Z',
    createdAt: '2026-06-28',
    source: 'Partner Channel',
    notes: [],
    attachments: []
  }
];

export const initialContacts: Contact[] = [
  {
    id: 'cnt-1',
    name: 'Marcus Vance',
    title: 'CTO & Co-Founder',
    company: 'Apex Digital Corp',
    email: 'm.vance@apexdigital.io',
    phone: '+1 (555) 234-5678',
    address: '450 Tech Avenue, San Francisco, CA 94107',
    socialLinks: { linkedin: 'https://linkedin.com/in/marcusvance', twitter: '@mvance_tech' },
    notes: 'Key decision maker for security and technical infrastructure.',
    relatedDealIds: ['deal-1'],
    relatedMeetingIds: ['evt-1'],
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'cnt-2',
    name: 'Dr. Evelyn Reed',
    title: 'VP of Digital Operations',
    company: 'Nova Health',
    email: 'e.reed@novahealth.tech',
    phone: '+1 (555) 987-6543',
    address: '100 Innovation Way, Boston, MA 02110',
    socialLinks: { linkedin: 'https://linkedin.com/in/evelynreed' },
    notes: 'Enthusiastic about AI-assisted lead response workflows.',
    relatedDealIds: ['deal-2'],
    relatedMeetingIds: ['evt-2'],
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'cnt-3',
    name: 'Liam O\'Connor',
    title: 'Head of Global Supply Chain',
    company: 'Horizon Global',
    email: 'liam@horizonlogistics.com',
    phone: '+1 (555) 345-6789',
    address: '88 Harbour Street, Chicago, IL 60601',
    socialLinks: { linkedin: 'https://linkedin.com/in/liamoconnor' },
    notes: 'Wants integration with existing ERP system.',
    relatedDealIds: ['deal-3'],
    relatedMeetingIds: [],
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
  }
];

export const initialCompanies: Company[] = [
  {
    id: 'comp-1',
    name: 'Apex Digital Corp',
    industry: 'Software & Technology',
    revenue: '$10M - $25M',
    website: 'https://apexdigital.io',
    location: 'San Francisco, CA',
    contactsCount: 4,
    dealsCount: 2,
    overview: 'Full-service digital transformation agency specializing in enterprise web scale and cloud infrastructure.',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
  },
  {
    id: 'comp-2',
    name: 'Nova Health',
    industry: 'Healthcare Technology',
    revenue: '$5M - $10M',
    website: 'https://novahealth.tech',
    location: 'Boston, MA',
    contactsCount: 3,
    dealsCount: 1,
    overview: 'Pioneering AI telehealth platform for clinic management and patient monitoring.',
    logo: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=100&auto=format&fit=crop&q=80',
  },
  {
    id: 'comp-3',
    name: 'Horizon Global',
    industry: 'Logistics & Freight',
    revenue: '$25M - $50M',
    website: 'https://horizonlogistics.com',
    location: 'Chicago, IL',
    contactsCount: 5,
    dealsCount: 2,
    overview: 'International freight forwarding and supply chain optimization network.',
    logo: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=100&auto=format&fit=crop&q=80',
  }
];

export const initialDeals: Deal[] = [
  {
    id: 'deal-1',
    title: 'Enterprise CRM Migration & AI Suite',
    company: 'Apex Digital Corp',
    value: 42000,
    stage: 'Negotiation',
    expectedClose: '2026-08-05',
    owner: 'Alex Morgan',
    probability: 85,
    contactName: 'Marcus Vance',
    lastActivity: 'SLA draft revised'
  },
  {
    id: 'deal-2',
    title: 'Custom Workflow & Telehealth Automation',
    company: 'Nova Health',
    value: 28000,
    stage: 'Proposal',
    expectedClose: '2026-08-15',
    owner: 'Sarah Jenkins',
    probability: 70,
    contactName: 'Dr. Evelyn Reed',
    lastActivity: 'Proposal opened 4x'
  },
  {
    id: 'deal-3',
    title: 'Supply Chain Tracker Integration',
    company: 'Horizon Global',
    value: 15000,
    stage: 'Qualified',
    expectedClose: '2026-08-30',
    owner: 'David Chen',
    probability: 50,
    contactName: 'Liam O\'Connor',
    lastActivity: 'Initial discovery call held'
  },
  {
    id: 'deal-4',
    title: 'Website Redesign & Lead Funnel',
    company: 'Pulse Media LLC',
    value: 18000,
    stage: 'Meeting',
    expectedClose: '2026-09-01',
    owner: 'Alex Morgan',
    probability: 40,
    contactName: 'Sophia Turner',
    lastActivity: 'Meeting link sent'
  },
  {
    id: 'deal-5',
    title: 'Cloud Analytics Dashboard',
    company: 'Vanguard Systems',
    value: 55000,
    stage: 'Won',
    expectedClose: '2026-07-20',
    owner: 'Alex Morgan',
    probability: 100,
    contactName: 'Jason Bourne',
    lastActivity: 'Contract finalized and paid'
  }
];

export const initialTasks: Task[] = [
  {
    id: 'tsk-1',
    title: 'Follow up with Marcus Vance regarding Apex SLA revision',
    dueDate: '2026-07-25',
    priority: 'High',
    completed: false,
    assignee: 'Alex Morgan',
    leadId: 'lead-1',
    leadName: 'Apex Digital Solutions',
    reminder: '09:00 AM',
    category: 'Follow-up'
  },
  {
    id: 'tsk-2',
    title: 'Send customized pricing sheet to Dr. Evelyn Reed',
    dueDate: '2026-07-25',
    priority: 'High',
    completed: false,
    assignee: 'Sarah Jenkins',
    leadId: 'lead-2',
    leadName: 'Nova Health Technologies',
    reminder: '11:30 AM',
    category: 'Email'
  },
  {
    id: 'tsk-3',
    title: 'Review Q3 pipeline analytics with sales team',
    dueDate: '2026-07-28',
    priority: 'Medium',
    completed: false,
    assignee: 'Alex Morgan',
    category: 'Review'
  },
  {
    id: 'tsk-4',
    title: 'Call Horizon Logistics CTO to confirm API scope',
    dueDate: '2026-07-24',
    priority: 'High',
    completed: true,
    assignee: 'David Chen',
    leadId: 'lead-3',
    leadName: 'Horizon Logistics',
    category: 'Call'
  }
];

export const initialCalendarEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Apex SLA & Contract Finalization Call',
    type: 'meeting',
    date: '2026-07-25',
    time: '14:00 - 15:00',
    client: 'Apex Digital Corp',
    attendees: ['Alex Morgan', 'Marcus Vance (Apex)'],
    locationOrLink: 'https://meet.google.com/abc-defg-hij'
  },
  {
    id: 'evt-2',
    title: 'Nova Health Custom AI Demo',
    type: 'meeting',
    date: '2026-07-26',
    time: '11:00 - 11:45',
    client: 'Nova Health',
    attendees: ['Sarah Jenkins', 'Dr. Evelyn Reed (Nova)'],
    locationOrLink: 'https://meet.google.com/xyz-1234-567'
  },
  {
    id: 'evt-3',
    title: 'Horizon Logistics Scope Review',
    type: 'call',
    date: '2026-07-27',
    time: '15:30 - 16:00',
    client: 'Horizon Global',
    attendees: ['David Chen', 'Liam O\'Connor'],
    locationOrLink: '+1 (555) 345-6789'
  }
];

export const initialActivities: Activity[] = [
  {
    id: 'act-1',
    type: 'ai_action',
    description: 'AI Copilot auto-scored Apex Digital Solutions (92/100) based on SLA engagement.',
    timestamp: '10 mins ago',
    user: 'Aura AI',
    target: 'Apex Digital'
  },
  {
    id: 'act-2',
    type: 'deal_stage_changed',
    description: 'Moved deal "Enterprise CRM Migration" from Proposal to Negotiation stage.',
    timestamp: '2 hours ago',
    user: 'Alex Morgan',
    target: '$42,000 Deal'
  },
  {
    id: 'act-3',
    type: 'email_sent',
    description: 'Generated & sent follow-up email to Dr. Evelyn Reed at Nova Health.',
    timestamp: 'Yesterday at 4:15 PM',
    user: 'Sarah Jenkins',
    target: 'Nova Health'
  },
  {
    id: 'act-4',
    type: 'file_uploaded',
    description: 'Uploaded Apex_SLA_Draft_v2.pdf into Document Repository.',
    timestamp: 'Yesterday at 2:00 PM',
    user: 'Alex Morgan',
    target: 'Apex_SLA_Draft_v2.pdf'
  }
];

export const initialDocuments: DocumentItem[] = [
  {
    id: 'doc-1',
    name: 'Apex_Digital_Master_Service_Agreement_Draft.pdf',
    type: 'contract',
    size: '3.1 MB',
    uploadedAt: '2026-07-23',
    url: '#',
    dealName: 'Enterprise CRM Migration'
  },
  {
    id: 'doc-2',
    name: 'Nova_Health_Custom_Proposal_Q3.pdf',
    type: 'proposal',
    size: '1.8 MB',
    uploadedAt: '2026-07-22',
    url: '#',
    dealName: 'Custom Workflow & Telehealth'
  },
  {
    id: 'doc-3',
    name: 'Horizon_Scope_Estimate_Quotation.pdf',
    type: 'quotation',
    size: '890 KB',
    uploadedAt: '2026-07-18',
    url: '#',
    dealName: 'Supply Chain Tracker'
  },
  {
    id: 'doc-4',
    name: 'Vanguard_Paid_Invoice_0942.pdf',
    type: 'invoice',
    size: '420 KB',
    uploadedAt: '2026-07-20',
    url: '#',
    dealName: 'Cloud Analytics Dashboard'
  }
];

export const initialAutomations: AutomationRule[] = [
  {
    id: 'aut-1',
    name: 'High Score Lead Immediate Alert',
    trigger: 'When Lead AI Score exceeds 85',
    action: 'Assign to Admin & Create high-priority follow-up task',
    active: true,
    runsCount: 14,
  },
  {
    id: 'aut-2',
    name: 'Stale Deal 7-Day Re-engagement',
    trigger: 'When Deal is in "Proposal" for > 7 days without activity',
    action: 'Generate AI email draft & send Slack reminder to owner',
    active: true,
    runsCount: 8,
  },
  {
    id: 'aut-3',
    name: 'New Form Lead Welcome Sequence',
    trigger: 'When new lead submitted via Website Form',
    action: 'Send automated personalized welcome email & auto-score',
    active: true,
    runsCount: 32,
  },
  {
    id: 'aut-4',
    name: 'Deal Won Team Celebration & Invoice Draft',
    trigger: 'When Deal stage updated to "Won"',
    action: 'Draft invoice in Documents and log activity in timeline',
    active: true,
    runsCount: 5,
  }
];

export const initialIntegrations: IntegrationItem[] = [
  {
    id: 'int-1',
    name: 'Google Workspace & Gmail',
    iconName: 'Mail',
    description: 'Sync customer emails, auto-detect thread updates, and log activity directly to lead records.',
    connected: true,
    category: 'Communication'
  },
  {
    id: 'int-2',
    name: 'Google Calendar & Zoom',
    iconName: 'Calendar',
    description: 'Auto-sync meetings, generate call links, and attach meeting notes to deals.',
    connected: true,
    category: 'Calendar'
  },
  {
    id: 'int-3',
    name: 'Slack Workspace',
    iconName: 'MessageSquare',
    description: 'Receive real-time channel notifications for high-priority leads, won deals, and AI alerts.',
    connected: true,
    category: 'Communication'
  },
  {
    id: 'int-4',
    name: 'Stripe Payments',
    iconName: 'CreditCard',
    description: 'Sync deal invoices, auto-update deal stages upon payment, and track lifetime customer value.',
    connected: true,
    category: 'Payment'
  },
  {
    id: 'int-5',
    name: 'Notion & Google Drive',
    iconName: 'FileText',
    description: 'Store proposals, contracts, and design briefs synced directly with company records.',
    connected: false,
    category: 'Storage'
  },
  {
    id: 'int-6',
    name: 'GitHub Repository Sync',
    iconName: 'Code',
    description: 'Link technical project milestones and issue tracking directly to client company accounts.',
    connected: false,
    category: 'Dev'
  }
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'High-Score Lead Alert',
    description: 'Apex Digital Solutions score increased to 92/100 following SLA draft download.',
    timestamp: '15m ago',
    read: false,
    type: 'ai'
  },
  {
    id: 'notif-2',
    title: 'Upcoming Task Due',
    description: 'Follow up with Dr. Evelyn Reed is scheduled for today at 11:30 AM.',
    timestamp: '1h ago',
    read: false,
    type: 'reminder'
  },
  {
    id: 'notif-3',
    title: 'Deal Stage Updated',
    description: 'Alex Morgan moved Enterprise CRM Migration to Negotiation stage.',
    timestamp: '2h ago',
    read: true,
    type: 'activity'
  }
];

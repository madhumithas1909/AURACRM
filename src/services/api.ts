import { 
  User, Lead, Contact, Company, Deal, Task, 
  CalendarEvent, Activity, DocumentItem, AutomationRule, IntegrationItem 
} from '../types';

/**
 * NexusCRM Unified API Client Service
 * Encapsulates all RESTful API communication for pages & AI features.
 */

const API_BASE = '/api';

async function fetchJSON<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `API request failed with status ${res.status}`);
  }

  return res.json();
}

export const crmApi = {
  // ==========================================
  // 1. AUTHENTICATION & USER PROFILE APIs
  // ==========================================
  auth: {
    login: (email: string, password?: string) => 
      fetchJSON<{ user: User; token: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }),

    register: (userData: Partial<User>) => 
      fetchJSON<{ user: User; token: string }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      }),

    getProfile: () => 
      fetchJSON<{ user: User }>('/auth/me'),

    updateProfile: (updates: Partial<User>) => 
      fetchJSON<{ user: User }>('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(updates),
      }),

    logout: () => 
      fetchJSON<{ success: boolean }>('/auth/logout', { method: 'POST' }),
  },

  // ==========================================
  // 2. DASHBOARD VIEW APIs
  // ==========================================
  dashboard: {
    getOverviewStats: (dateRange?: string) => 
      fetchJSON<{
        totalRevenue: number;
        revenueGrowthPercent: number;
        totalPipeline: number;
        activeLeadsCount: number;
        conversionRatePercent: number;
        recentActivities: Activity[];
        urgentTasks: Task[];
      }>(`/dashboard/stats?range=${encodeURIComponent(dateRange || 'This Month')}`),

    getSalesPerformanceTrend: (dateRange?: string) => 
      fetchJSON<Array<{ day: string; actual: number; forecast: number }>>(`/dashboard/sales-trend?range=${encodeURIComponent(dateRange || 'This Month')}`),

    getPipelineByCategory: () => 
      fetchJSON<Array<{ name: string; value: number; color: string }>>('/dashboard/category-breakdown'),

    getStageFunnelStats: () => 
      fetchJSON<Array<{ stage: string; count: number; value: number }>>('/dashboard/stage-funnel'),
  },

  // ==========================================
  // 3. LEADS MANAGEMENT VIEW APIs
  // ==========================================
  leads: {
    getAll: (params?: { search?: string; status?: string; scoreMin?: number }) => {
      const query = new URLSearchParams(params as any).toString();
      return fetchJSON<Lead[]>(`/leads?${query}`);
    },

    getById: (id: string) => 
      fetchJSON<Lead>(`/leads/${id}`),

    create: (lead: Omit<Lead, 'id' | 'createdAt'>) => 
      fetchJSON<Lead>('/leads', {
        method: 'POST',
        body: JSON.stringify(lead),
      }),

    update: (id: string, updates: Partial<Lead>) => 
      fetchJSON<Lead>(`/leads/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      }),

    delete: (id: string) => 
      fetchJSON<{ success: boolean }>(`/leads/${id}`, { method: 'DELETE' }),

    addNote: (leadId: string, noteText: string) => 
      fetchJSON<Lead>(`/leads/${leadId}/notes`, {
        method: 'POST',
        body: JSON.stringify({ note: noteText }),
      }),
  },

  // ==========================================
  // 4. DEALS & PIPELINE KANBAN APIs
  // ==========================================
  deals: {
    getAll: (params?: { stage?: string; assignee?: string }) => {
      const query = new URLSearchParams(params as any).toString();
      return fetchJSON<Deal[]>(`/deals?${query}`);
    },

    getById: (id: string) => 
      fetchJSON<Deal>(`/deals/${id}`),

    create: (deal: Omit<Deal, 'id' | 'lastUpdated'>) => 
      fetchJSON<Deal>('/deals', {
        method: 'POST',
        body: JSON.stringify(deal),
      }),

    updateStage: (id: string, stage: Deal['stage'], probability?: number) => 
      fetchJSON<Deal>(`/deals/${id}/stage`, {
        method: 'PATCH',
        body: JSON.stringify({ stage, probability }),
      }),

    update: (id: string, updates: Partial<Deal>) => 
      fetchJSON<Deal>(`/deals/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      }),

    delete: (id: string) => 
      fetchJSON<{ success: boolean }>(`/deals/${id}`, { method: 'DELETE' }),
  },

  // ==========================================
  // 5. CONTACTS & DIRECTORY APIs
  // ==========================================
  contacts: {
    getAll: (search?: string) => 
      fetchJSON<Contact[]>(`/contacts${search ? `?q=${encodeURIComponent(search)}` : ''}`),

    create: (contact: Omit<Contact, 'id'>) => 
      fetchJSON<Contact>('/contacts', {
        method: 'POST',
        body: JSON.stringify(contact),
      }),

    update: (id: string, updates: Partial<Contact>) => 
      fetchJSON<Contact>(`/contacts/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      }),

    delete: (id: string) => 
      fetchJSON<{ success: boolean }>(`/contacts/${id}`, { method: 'DELETE' }),
  },

  // ==========================================
  // 6. COMPANIES & ACCOUNTS APIs
  // ==========================================
  companies: {
    getAll: () => fetchJSON<Company[]>('/companies'),

    create: (company: Omit<Company, 'id'>) => 
      fetchJSON<Company>('/companies', {
        method: 'POST',
        body: JSON.stringify(company),
      }),

    update: (id: string, updates: Partial<Company>) => 
      fetchJSON<Company>(`/companies/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      }),

    delete: (id: string) => 
      fetchJSON<{ success: boolean }>(`/companies/${id}`, { method: 'DELETE' }),
  },

  // ==========================================
  // 7. TASKS & TO-DO APIs
  // ==========================================
  tasks: {
    getAll: (params?: { priority?: string; status?: string }) => {
      const query = new URLSearchParams(params as any).toString();
      return fetchJSON<Task[]>(`/tasks?${query}`);
    },

    create: (task: Omit<Task, 'id'>) => 
      fetchJSON<Task>('/tasks', {
        method: 'POST',
        body: JSON.stringify(task),
      }),

    toggleStatus: (id: string) => 
      fetchJSON<Task>(`/tasks/${id}/toggle`, { method: 'POST' }),

    update: (id: string, updates: Partial<Task>) => 
      fetchJSON<Task>(`/tasks/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      }),

    delete: (id: string) => 
      fetchJSON<{ success: boolean }>(`/tasks/${id}`, { method: 'DELETE' }),
  },

  // ==========================================
  // 8. CALENDAR & SCHEDULE APIs
  // ==========================================
  calendar: {
    getEvents: (startDate?: string, endDate?: string) => 
      fetchJSON<CalendarEvent[]>(`/calendar/events?start=${startDate || ''}&end=${endDate || ''}`),

    createEvent: (event: Omit<CalendarEvent, 'id'>) => 
      fetchJSON<CalendarEvent>('/calendar/events', {
        method: 'POST',
        body: JSON.stringify(event),
      }),

    deleteEvent: (id: string) => 
      fetchJSON<{ success: boolean }>(`/calendar/events/${id}`, { method: 'DELETE' }),
  },

  // ==========================================
  // 9. ANALYTICS & REPORTS APIs
  // ==========================================
  analytics: {
    getMetrics: (timeframe: string) => 
      fetchJSON<{
        totalRevenue: number;
        targetGoal: number;
        winRate: number;
        avgDealCycleDays: number;
        revenueTrend: Array<{ month: string; revenue: number; target: number }>;
        leadSourcesBreakdown: Array<{ source: string; percentage: number }>;
      }>(`/analytics/metrics?timeframe=${encodeURIComponent(timeframe)}`),
  },

  // ==========================================
  // 10. AI COPILOT & INTELLIGENCE APIs
  // ==========================================
  ai: {
    askCopilot: (prompt: string, context?: any) => 
      fetchJSON<{ text: string }>('/ai/copilot', {
        method: 'POST',
        body: JSON.stringify({ prompt, context }),
      }),

    generateEmail: (data: { recipientName: string; companyName: string; tone: string; topic: string; keyPoints?: string }) => 
      fetchJSON<{ subject: string; body: string }>('/ai/email', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    generateProposal: (data: { clientName: string; budget: number; services: string; timeline: string }) => 
      fetchJSON<{
        title: string;
        executiveSummary: string;
        scopeOfWork: string[];
        deliverables: string[];
        timelineMilestones: Array<{ phase: string; duration: string; detail: string }>;
        pricingBreakdown: Array<{ item: string; cost: string }>;
        terms: string;
      }>('/ai/proposal', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    summarizeMeeting: (transcript: string) => 
      fetchJSON<{
        summary: string;
        keyDecisions: string[];
        actionItems: Array<{ task: string; assignee: string; dueDate: string }>;
        sentiment: 'positive' | 'neutral' | 'concerning';
        recommendedFollowUp: string;
      }>('/ai/meeting-summary', {
        method: 'POST',
        body: JSON.stringify({ transcript }),
      }),

    parseSmartNote: (rawNote: string) => 
      fetchJSON<{
        cleanNote: string;
        detectedTasks: Array<{ title: string; priority: 'High' | 'Medium' | 'Low'; dueDate: string }>;
        suggestedDealStage: string;
        sentimentScore: number;
      }>('/ai/smart-notes', {
        method: 'POST',
        body: JSON.stringify({ rawNote }),
      }),
  },
};

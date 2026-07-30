import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../supabase';
import { 
  User, Lead, Contact, Company, Deal, Task, CalendarEvent, 
  Activity, DocumentItem, AutomationRule, IntegrationItem, NotificationItem, ViewTab, LeadStage, DealStage 
} from '../types';
import { 
  initialUsers, initialLeads, initialContacts, initialCompanies, 
  initialDeals, initialTasks, initialCalendarEvents, initialActivities, 
  initialDocuments, initialAutomations, initialIntegrations, initialNotifications 
} from '../data/mockData';

interface CRMContextType {
  // Auth & State
  isAuthenticated: boolean;
  currentUser: User;
  users: User[];
  leads: Lead[];
  contacts: Contact[];
  companies: Company[];
  deals: Deal[];
  tasks: Task[];
  calendarEvents: CalendarEvent[];
  activities: Activity[];
  documents: DocumentItem[];
  automations: AutomationRule[];
  integrations: IntegrationItem[];
  notifications: NotificationItem[];
  activeTab: ViewTab;
  darkMode: boolean;
  searchQuery: string;
  isAiDrawerOpen: boolean;
  isMobileMenuOpen: boolean;

  // Setters & Actions
  login: (email: string, password?: string) => boolean;
  logout: () => void;
  updateUserProfile: (updates: Partial<User>) => void;
  setActiveTab: (tab: ViewTab) => void;
  setDarkMode: (dark: boolean) => void;
  setSearchQuery: (q: string) => void;
  setIsAiDrawerOpen: (open: boolean) => void;
  setIsMobileMenuOpen: (open: boolean) => void;
  setCurrentUser: (user: User) => void;
  addUser: (user: Omit<User, 'id'>) => User;

  // Leads CRUD
  addLead: (lead: Omit<Lead, 'id' | 'createdAt' | 'score' | 'notes' | 'attachments'>) => Lead;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  addLeadNote: (leadId: string, content: string) => void;

  // Contacts CRUD
  addContact: (contact: Omit<Contact, 'id'>) => void;
  updateContact: (id: string, updates: Partial<Contact>) => void;
  deleteContact: (id: string) => void;

  // Companies CRUD
  addCompany: (company: Omit<Company, 'id' | 'contactsCount' | 'dealsCount'>) => void;
  updateCompany: (id: string, updates: Partial<Company>) => void;
  deleteCompany: (id: string) => void;

  // Deals CRUD
  addDeal: (deal: Omit<Deal, 'id' | 'lastActivity'>) => void;
  updateDealStage: (id: string, newStage: DealStage) => void;
  updateDeal: (id: string, updates: Partial<Deal>) => void;
  deleteDeal: (id: string) => void;

  // Tasks CRUD
  addTask: (task: Omit<Task, 'id' | 'completed'>) => void;
  toggleTaskComplete: (id: string) => void;
  deleteTask: (id: string) => void;

  // Calendar
  addCalendarEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  deleteCalendarEvent: (id: string) => void;

  // Documents
  addDocument: (doc: Omit<DocumentItem, 'id' | 'uploadedAt'>) => void;
  deleteDocument: (id: string) => void;

  // Activities & Logs
  logActivity: (type: Activity['type'], description: string, target?: string) => void;

  // Automations
  toggleAutomation: (id: string) => void;
  addAutomation: (rule: Omit<AutomationRule, 'id' | 'runsCount'>) => void;

  // Integrations
  toggleIntegration: (id: string) => void;

  // Notifications
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;

  // Reset Demo
  resetToDefaultData: () => void;
}

const CRMContext = createContext<CRMContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'auracrm_state_v1';

export const CRMProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [stateLoaded, setStateLoaded] = useState(false);
  
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [currentUser, setCurrentUser] = useState<User>(initialUsers[0]);
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [companies, setCompanies] = useState<Company[]>(initialCompanies);
  const [deals, setDeals] = useState<Deal[]>(initialDeals);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(initialCalendarEvents);
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [documents, setDocuments] = useState<DocumentItem[]>(initialDocuments);
  const [automations, setAutomations] = useState<AutomationRule[]>(initialAutomations);
  const [integrations, setIntegrations] = useState<IntegrationItem[]>(initialIntegrations);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);

  const [activeTab, setActiveTab] = useState<ViewTab>('dashboard');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // 1. Initial Load from Supabase + LocalStorage Fallback
  useEffect(() => {
    const fetchSupabaseData = async () => {
      try {
        const { data: dbDeals } = await supabase.from('deals').select('*');
        if (dbDeals && dbDeals.length > 0) {
          setDeals(dbDeals.map(d => ({
            id: d.id,
            title: d.title || 'Untitled Deal',
            value: Number(d.value) || 0,
            stage: d.stage || 'New',
            company: d.company || 'Client',
            probability: d.probability || 50,
            lastActivity: 'Loaded from Supabase'
          })));
        }

        const { data: dbContacts } = await supabase.from('contacts').select('*');
        if (dbContacts && dbContacts.length > 0) {
          setContacts(dbContacts.map(c => ({
            id: c.id,
            name: `${c.first_name || ''} ${c.last_name || ''}`.trim() || 'Contact',
            email: c.email || '',
            phone: c.phone || '',
            title: c.role || 'Client',
            company: c.company || '',
            status: c.status || 'lead'
          })));
        }

        const { data: dbTasks } = await supabase.from('tasks').select('*');
        if (dbTasks && dbTasks.length > 0) {
          setTasks(dbTasks.map(t => ({
            id: t.id,
            title: t.title || 'Task',
            completed: Boolean(t.completed || t.status === 'completed'),
            priority: t.priority || 'medium',
            assignee: 'You',
            dueDate: t.due_date ? String(t.due_date) : 'Today'
          })));
        }
      } catch (err) {
        console.warn("Could not sync initial data from Supabase", err);
      }
    };

    // Hydrate from LocalStorage first
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.leads) setLeads(parsed.leads);
        if (parsed.contacts) setContacts(parsed.contacts);
        if (parsed.companies) setCompanies(parsed.companies);
        if (parsed.deals) setDeals(parsed.deals);
        if (parsed.tasks) setTasks(parsed.tasks);
        if (parsed.calendarEvents) setCalendarEvents(parsed.calendarEvents);
        if (parsed.activities) setActivities(parsed.activities);
        if (parsed.documents) setDocuments(parsed.documents);
        if (parsed.automations) setAutomations(parsed.automations);
        if (parsed.integrations) setIntegrations(parsed.integrations);
        if (parsed.notifications) setNotifications(parsed.notifications);
        if (parsed.users) setUsers(parsed.users);
        if (parsed.currentUser) setCurrentUser(parsed.currentUser);
        if (typeof parsed.darkMode === 'boolean') setDarkMode(parsed.darkMode);
        if (typeof parsed.isAuthenticated === 'boolean') setIsAuthenticated(parsed.isAuthenticated);
      }
    } catch (e) {
      console.error("Failed to load CRM state from local storage", e);
    }

    fetchSupabaseData();
    setStateLoaded(true);
  }, []);

  // Sync dark class on body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Persist state to local storage
  useEffect(() => {
    if (!stateLoaded) return;
    try {
      const payload = {
        users, currentUser, leads, contacts, companies, deals,
        tasks, calendarEvents, activities, documents, automations,
        integrations, notifications, darkMode, isAuthenticated
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.error("Failed to save state to LocalStorage", e);
    }
  }, [
    stateLoaded, users, currentUser, leads, contacts, companies, deals,
    tasks, calendarEvents, activities, documents, automations,
    integrations, notifications, darkMode, isAuthenticated
  ]);

  // Auth functions
  const login = (email: string, _password?: string): boolean => {
    const matched = users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
    if (matched) {
      setCurrentUser(matched);
    } else {
      const nameFromEmail = email.split('@')[0].replace('.', ' ');
      const formattedName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
      const newUser: User = {
        id: `usr-${Date.now()}`,
        name: formattedName || 'Workspace User',
        title: 'Sales Representative',
        email: email.trim(),
Role: 'Sales',
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formattedName)}&background=2563eb&color=fff`,
        status: 'active'
      };
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
    }
    setIsAuthenticated(true);
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const updateUserProfile = (updates: Partial<User>) => {
    setCurrentUser(prev => {
      const updated = { ...prev, ...updates };
      setUsers(all => all.map(u => u.id === updated.id ? updated : u));
      return updated;
    });
  };

  // Helper Activity Logger
  const logActivity = (type: Activity['type'], description: string, target?: string) => {
    const newAct: Activity = {
      id: `act-${Date.now()}`,
      type,
      description,
      timestamp: 'Just now',
      user: currentUser.name,
      target
    };
    setActivities(prev => [newAct, ...prev]);
  };

  const addUser = (userData: Omit<User, 'id'>): User => {
    const newUser: User = {
      ...userData,
      id: `usr-${Date.now()}`
    };
    setUsers(prev => [...prev, newUser]);
    logActivity('ai_action', `Added new team member "${newUser.name}" (${newUser.role})`);
    return newUser;
  };

  // Leads CRUD
  const addLead = (leadData: Omit<Lead, 'id' | 'createdAt' | 'score' | 'notes' | 'attachments'>): Lead => {
    const calculatedScore = Math.floor(Math.random() * 30) + 65;
    const newLead: Lead = {
      ...leadData,
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      score: calculatedScore,
      scoreFactors: ['New inbound lead', 'Budget specified'],
      notes: [],
      attachments: []
    };
    setLeads(prev => [newLead, ...prev]);
    logActivity('lead_created', `Created new lead "${newLead.name}" ($${newLead.value.toLocaleString()})`, newLead.company);
    return newLead;
  };

  const updateLead = (id: string, updates: Partial<Lead>) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, ...updates } : l));
    logActivity('lead_created', `Updated lead details for ID ${id}`);
  };

  const deleteLead = (id: string) => {
    setLeads(prev => prev.filter(l => l.id !== id));
  };

  const addLeadNote = (leadId: string, content: string) => {
    const noteObj = {
      id: `note-${Date.now()}`,
      content,
      createdAt: new Date().toISOString(),
      author: currentUser.name
    };
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, notes: [noteObj, ...l.notes] } : l));
  };

  // Contacts CRUD + Supabase Sync
  const addContact = (contactData: Omit<Contact, 'id'>) => {
    const newContact: Contact = {
      ...contactData,
      id: `cnt-${Date.now()}`
    };
    setContacts(prev => [newContact, ...prev]);
    logActivity('lead_created', `Added new contact "${newContact.name}" (${newContact.title})`, newContact.company);

    // Save to Supabase
    supabase.from('contacts').upsert([{
      id: newContact.id,
      first_name: newContact.name ? newContact.name.split(' ')[0] : 'Contact',
      last_name: newContact.name ? newContact.name.split(' ').slice(1).join(' ') : '',
      email: newContact.email,
      phone: newContact.phone,
      role: newContact.title,
      company: newContact.company,
      status: newContact.status || 'lead'
    }]).then(({ error }) => {
      if (error) console.error("Supabase Contact Insert Error:", error);
    });
  };

  const updateContact = (id: string, updates: Partial<Contact>) => {
    setContacts(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
    supabase.from('contacts').update(updates).eq('id', id).then(({ error }) => {
      if (error) console.error("Supabase Contact Update Error:", error);
    });
  };

  const deleteContact = (id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id));
    supabase.from('contacts').delete().eq('id', id).then(({ error }) => {
      if (error) console.error("Supabase Contact Delete Error:", error);
    });
  };

  // Companies CRUD
  const addCompany = (companyData: Omit<Company, 'id' | 'contactsCount' | 'dealsCount'>) => {
    const newCompany: Company = {
      ...companyData,
      id: `comp-${Date.now()}`,
      contactsCount: 1,
      dealsCount: 1
    };
    setCompanies(prev => [newCompany, ...prev]);
    logActivity('lead_created', `Created company account "${newCompany.name}"`, newCompany.name);

    supabase.from('companies').upsert([{
      id: newCompany.id,
      name: newCompany.name,
      industry: newCompany.industry,
      website: newCompany.website
    }]).then(({ error }) => {
      if (error) console.error("Supabase Company Insert Error:", error);
    });
  };

  const updateCompany = (id: string, updates: Partial<Company>) => {
    setCompanies(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const deleteCompany = (id: string) => {
    setCompanies(prev => prev.filter(c => c.id !== id));
  };

  // Deals CRUD + Supabase Sync
  const addDeal = (dealData: Omit<Deal, 'id' | 'lastActivity'>) => {
    const newDeal: Deal = {
      ...dealData,
      id: `deal-${Date.now()}`,
      lastActivity: 'Deal created'
    };
    setDeals(prev => [newDeal, ...prev]);
    logActivity('deal_stage_changed', `Created deal "${newDeal.title}" worth $${newDeal.value.toLocaleString()}`, newDeal.company);

    // Sync to Supabase
    supabase.from('deals').upsert([{
      id: newDeal.id,
      title: newDeal.title,
      value: newDeal.value,
      stage: newDeal.stage,
      probability: newDeal.probability || 50
    }]).then(({ error }) => {
      if (error) console.error("Supabase Deal Insert Error:", error);
    });
  };

  const updateDealStage = (id: string, newStage: DealStage) => {
    const probabilityMap: Record<DealStage, number> = {
      'New': 20,
      'Qualified': 40,
      'Meeting': 60,
      'Proposal': 75,
      'Negotiation': 90,
      'Won': 100
    };

    setDeals(prev => prev.map(d => {
      if (d.id === id) {
        logActivity('deal_stage_changed', `Updated deal "${d.title}" stage to ${newStage}`, `$${d.value.toLocaleString()}`);
        return {
          ...d,
          stage: newStage,
          probability: probabilityMap[newStage] || d.probability,
          lastActivity: `Moved to ${newStage} stage`
        };
      }
      return d;
    }));

    // Sync Stage Update to Supabase Database!
    supabase.from('deals').upsert([{
      id: id,
      stage: newStage,
      probability: probabilityMap[newStage] || 50
    }]).then(({ error }) => {
      if (error) console.error("Supabase Deal Stage Update Error:", error);
    });
  };

  const updateDeal = (id: string, updates: Partial<Deal>) => {
    setDeals(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
    supabase.from('deals').update(updates).eq('id', id).then(({ error }) => {
      if (error) console.error("Supabase Deal Update Error:", error);
    });
  };

  const deleteDeal = (id: string) => {
    setDeals(prev => prev.filter(d => d.id !== id));
    supabase.from('deals').delete().eq('id', id).then(({ error }) => {
      if (error) console.error("Supabase Deal Delete Error:", error);
    });
  };

  // Tasks CRUD + Supabase Sync
  const addTask = (taskData: Omit<Task, 'id' | 'completed'>) => {
    const newTask: Task = {
      ...taskData,
      id: `tsk-${Date.now()}`,
      completed: false
    };
    setTasks(prev => [newTask, ...prev]);
    logActivity('lead_created', `Added task "${newTask.title}" for ${newTask.assignee}`);

    supabase.from('tasks').upsert([{
      id: newTask.id,
      title: newTask.title,
      priority: newTask.priority,
      status: 'pending'
    }]).then(({ error }) => {
      if (error) console.error("Supabase Task Insert Error:", error);
    });
  };

  const toggleTaskComplete = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const nextState = !t.completed;
        if (nextState) {
          logActivity('lead_created', `Completed task "${t.title}"`);
        }
        supabase.from('tasks').update({ 
          completed: nextState, 
          status: nextState ? 'completed' : 'pending' 
        }).eq('id', id).then(({ error }) => {
          if (error) console.error("Supabase Task Toggle Error:", error);
        });
        return { ...t, completed: nextState };
      }
      return t;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    supabase.from('tasks').delete().eq('id', id).then(({ error }) => {
      if (error) console.error("Supabase Task Delete Error:", error);
    });
  };

  // Calendar
  const addCalendarEvent = (evtData: Omit<CalendarEvent, 'id'>) => {
    const newEvt: CalendarEvent = {
      ...evtData,
      id: `evt-${Date.now()}`
    };
    setCalendarEvents(prev => [newEvt, ...prev]);
    logActivity('meeting_scheduled', `Scheduled ${newEvt.type}: "${newEvt.title}" with ${newEvt.client}`);
  };

  const deleteCalendarEvent = (id: string) => {
    setCalendarEvents(prev => prev.filter(e => e.id !== id));
  };

  // Documents
  const addDocument = (docData: Omit<DocumentItem, 'id' | 'uploadedAt'>) => {
    const newDoc: DocumentItem = {
      ...docData,
      id: `doc-${Date.now()}`,
      uploadedAt: new Date().toISOString().split('T')[0]
    };
    setDocuments(prev => [newDoc, ...prev]);
    logActivity('file_uploaded', `Uploaded document "${newDoc.name}" (${newDoc.size})`);
  };

  const deleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  // Automations
  const toggleAutomation = (id: string) => {
    setAutomations(prev => prev.map(a => a.id === id ? { ...a, active: !a.active } : a));
  };

  const addAutomation = (ruleData: Omit<AutomationRule, 'id' | 'runsCount'>) => {
    const newRule: AutomationRule = {
      ...ruleData,
      id: `aut-${Date.now()}`,
      runsCount: 0
    };
    setAutomations(prev => [newRule, ...prev]);
    logActivity('ai_action', `Created automation rule "${newRule.name}"`);
  };

  // Integrations
  const toggleIntegration = (id: string) => {
    setIntegrations(prev => prev.map(i => {
      if (i.id === id) {
        const next = !i.connected;
        logActivity('ai_action', `${next ? 'Connected' : 'Disconnected'} ${i.name} integration`);
        return { ...i, connected: next };
      }
      return i;
    }));
  };

  // Notifications
  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Reset Demo Data
  const resetToDefaultData = () => {
    setUsers(initialUsers);
    setCurrentUser(initialUsers[0]);
    setLeads(initialLeads);
    setContacts(initialContacts);
    setCompanies(initialCompanies);
    setDeals(initialDeals);
    setTasks(initialTasks);
    setCalendarEvents(initialCalendarEvents);
    setActivities(initialActivities);
    setDocuments(initialDocuments);
    setAutomations(initialAutomations);
    setIntegrations(initialIntegrations);
    setNotifications(initialNotifications);
    setDarkMode(false);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    logActivity('ai_action', 'Reset CRM workspace demo dataset to default.');
  };

  return (
    <CRMContext.Provider value={{
      isAuthenticated, currentUser, users, leads, contacts, companies, deals, tasks,
      calendarEvents, activities, documents, automations, integrations,
      notifications, activeTab, darkMode, searchQuery, isAiDrawerOpen, isMobileMenuOpen,
      login, logout, updateUserProfile,
      setActiveTab, setDarkMode, setSearchQuery, setIsAiDrawerOpen, setIsMobileMenuOpen, setCurrentUser, addUser,
      addLead, updateLead, deleteLead, addLeadNote,
      addContact, updateContact, deleteContact,
      addCompany, updateCompany, deleteCompany,
      addDeal, updateDealStage, updateDeal, deleteDeal,
      addTask, toggleTaskComplete, deleteTask,
      addCalendarEvent, deleteCalendarEvent,
      addDocument, deleteDocument,
      logActivity, toggleAutomation, addAutomation,
      toggleIntegration, markNotificationRead, clearAllNotifications,
      resetToDefaultData
    }}>
      {children}
    </CRMContext.Provider>
  );
};

export const useCRM = () => {
  const context = useContext(CRMContext);
  if (!context) {
    throw new Error('useCRM must be used within a CRMProvider');
  }
  return context;
};
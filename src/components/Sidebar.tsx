import React from 'react';
import { useCRM } from '../context/CRMContext';
import { ViewTab } from '../types';
import { 
  LayoutDashboard, Users, Building2, UserCheck, DollarSign, 
  CheckSquare, Calendar, FolderCheck, BarChart3, 
  Bot, Settings, Sparkles, ChevronRight, X
} from 'lucide-react';

interface NavItem {
  id: ViewTab;
  label: string;
  icon: React.ElementType;
  badge?: string | number;
}

export const Sidebar: React.FC = () => {
  const { 
    activeTab, setActiveTab, setIsAiDrawerOpen, leads, tasks, currentUser,
    isMobileMenuOpen, setIsMobileMenuOpen 
  } = useCRM();

  const pendingTasksCount = tasks.filter(t => !t.completed).length;
  const highPriorityLeadsCount = leads.filter(l => l.score >= 85).length;

  const overviewItems: NavItem[] = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'leads', label: 'Leads', icon: UserCheck, badge: highPriorityLeadsCount > 0 ? highPriorityLeadsCount : undefined },
    { id: 'pipeline', label: 'Deals', icon: DollarSign },
  ];

  const salesItems: NavItem[] = [
    { id: 'contacts', label: 'Contacts', icon: Users },
    { id: 'companies', label: 'Companies', icon: Building2 },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare, badge: pendingTasksCount > 0 ? pendingTasksCount : undefined },
    { id: 'documents', label: 'Documents', icon: FolderCheck },
  ];

  const aiItems: NavItem[] = [
    { id: 'analytics', label: 'Reports', icon: BarChart3 },
    { id: 'copilot', label: 'AI Copilot', icon: Bot },
    { id: 'profile', label: 'Settings', icon: Settings },
  ];

  const handleSelectTab = (id: ViewTab) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
  };

  const renderNavGroup = (title: string, items: NavItem[]) => (
    <div className="space-y-1 mb-6">
      <p className="px-3 text-[11px] font-bold text-[#A1A1AA] uppercase tracking-wider mb-2">
        {title}
      </p>
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        const isAi = item.id === 'copilot';

        return (
          <button
            key={item.id}
            onClick={() => handleSelectTab(item.id)}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              isActive
                ? 'bg-[#27272A] text-white shadow-xs'
                : 'text-[#A1A1AA] hover:bg-[#27272A]/50 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Icon 
                className={`w-4 h-4 stroke-[2] ${
                  isActive 
                    ? 'text-white' 
                    : isAi 
                      ? 'text-[#A855F7]' 
                      : 'text-[#A1A1AA]'
                }`} 
              />
              <span>{item.label}</span>
            </div>

            {item.badge !== undefined && (
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                isActive ? 'bg-white text-[#18181B]' : 'bg-[#27272A] text-[#A1A1AA]'
              }`}>
                {item.badge}
              </span>
            )}

            {isAi && !isActive && (
              <span className="px-1.5 py-0.5 rounded-full text-[9px] bg-[#A855F7]/20 text-[#C084FC] font-bold border border-[#A855F7]/30">
                AI
              </span>
            )}
          </button>
        );
      })}
    </div>
  );

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#18181B] text-white select-none border-r border-[#27272A]">
      {/* Brand Header */}
      <div className="h-[72px] px-6 flex items-center justify-between border-b border-[#27272A] shrink-0">
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => handleSelectTab('dashboard')}>
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#18181B] font-extrabold text-sm shadow-xs">
            @
          </div>
          <div>
            <h1 className="font-extrabold text-white text-base tracking-tight leading-none">AuraCRM</h1>
            <span className="text-[10px] text-[#A1A1AA] font-semibold tracking-wide">Enterprise Sales OS</span>
          </div>
        </div>

        {/* Mobile Close Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(false)}
          className="lg:hidden p-2 text-[#A1A1AA] hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-2">
        {renderNavGroup('Overview', overviewItems)}
        {renderNavGroup('Sales & CRM', salesItems)}
        {renderNavGroup('AI & Analytics', aiItems)}

        {/* AI Copilot Dark Card */}
        <div className="mt-4 p-4 rounded-2xl bg-[#27272A]/60 border border-[#3F3F46] text-xs">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-5 h-5 rounded-md bg-[#A855F7] flex items-center justify-center text-white">
              <Sparkles className="w-3 h-3" />
            </div>
            <h4 className="font-bold text-white text-xs">Aura AI Copilot</h4>
          </div>
          <p className="text-[11px] text-[#A1A1AA] leading-relaxed mb-3">
            Ask Gemini AI to draft emails, summarize calls, and score leads.
          </p>
          <button
            onClick={() => { setIsAiDrawerOpen(true); setIsMobileMenuOpen(false); }}
            className="w-full h-8 rounded-xl bg-white text-[#18181B] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-zinc-200 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
            <span>Launch Copilot</span>
          </button>
        </div>
      </div>

      {/* Workspace Footer Profile */}
      <div className="p-4 border-t border-[#27272A] shrink-0">
        <button
          onClick={() => handleSelectTab('profile')}
          className="w-full p-2 rounded-xl hover:bg-[#27272A] flex items-center justify-between text-left transition-colors"
        >
          <div className="flex items-center gap-2.5 truncate">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="w-8 h-8 rounded-full object-cover border border-[#3F3F46]"
            />
            <div className="truncate">
              <p className="text-xs font-bold text-white truncate leading-tight">{currentUser.name}</p>
              <p className="text-[10px] text-[#A1A1AA] truncate">{currentUser.title}</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#71717A] shrink-0" />
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="w-[260px] hidden lg:block h-screen sticky top-0 z-30 shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
            onClick={() => setIsMobileMenuOpen(false)} 
          />
          <div className="relative w-[280px] max-w-[80vw] h-full z-10 shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};


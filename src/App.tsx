import React, { useState } from 'react';
import { CRMProvider, useCRM } from './context/CRMContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';
import { QuickCreateModal } from './components/modals/QuickCreateModal';

import { DashboardView } from './components/views/DashboardView';
import { LeadsView } from './components/views/LeadsView';
import { ContactsView } from './components/views/ContactsView';
import { CompaniesView } from './components/views/CompaniesView';
import { DealsKanbanView } from './components/views/DealsKanbanView';
import { TasksView } from './components/views/TasksView';
import { CalendarView } from './components/views/CalendarView';
import { DocumentsView } from './components/views/DocumentsView';
import { ActivityTimelineView } from './components/views/ActivityTimelineView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { TeamView } from './components/views/TeamView';
import { AutomationsView } from './components/views/AutomationsView';
import { IntegrationsView } from './components/views/IntegrationsView';
import { ProfileView } from './components/views/ProfileView';
import { AICopilotView } from './components/views/AICopilotView';
import { LoginView } from './components/views/LoginView';

const MainLayout: React.FC = () => {
  const { activeTab, isAuthenticated } = useCRM();
  const [quickCreateType, setQuickCreateType] = useState<'lead' | 'deal' | 'task' | 'contact' | 'company' | null>(null);

  if (!isAuthenticated) {
    return <LoginView />;
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView onOpenQuickCreate={(type) => setQuickCreateType(type)} />;
      case 'leads':
        return <LeadsView onOpenCreateModal={() => setQuickCreateType('lead')} />;
      case 'contacts':
        return <ContactsView onOpenCreateModal={() => setQuickCreateType('contact')} />;
      case 'companies':
        return <CompaniesView onOpenCreateModal={() => setQuickCreateType('company')} />;
      case 'pipeline':
        return <DealsKanbanView onOpenCreateModal={() => setQuickCreateType('deal')} />;
      case 'tasks':
        return <TasksView onOpenCreateModal={() => setQuickCreateType('task')} />;
      case 'calendar':
        return <CalendarView onOpenCreateModal={() => setQuickCreateType('task')} />;
      case 'documents':
        return <DocumentsView onOpenCreateModal={() => setQuickCreateType('lead')} />;
      case 'timeline':
        return <ActivityTimelineView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'team':
        return <TeamView />;
      case 'automations':
        return <AutomationsView />;
      case 'integrations':
        return <IntegrationsView />;
      case 'profile':
        return <ProfileView />;
      case 'copilot':
        return <AICopilotView />;
      default:
        return <DashboardView onOpenQuickCreate={(type) => setQuickCreateType(type)} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#18181B] flex font-sans antialiased">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header onOpenQuickCreate={(type) => setQuickCreateType(type)} />

        <main className="flex-1 overflow-y-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="max-w-[1600px] mx-auto">
            {renderActiveView()}
          </div>
        </main>
      </div>

      {/* AI Assistant Drawer */}
      <AiAssistantDrawer />

      {/* Quick Create Modal */}
      <QuickCreateModal
        type={quickCreateType}
        onClose={() => setQuickCreateType(null)}
      />
    </div>
  );
};

export default function App() {
  return (
    <CRMProvider>
      <MainLayout />
    </CRMProvider>
  );
}

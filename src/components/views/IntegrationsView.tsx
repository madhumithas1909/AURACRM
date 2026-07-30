import React from 'react';
import { useCRM } from '../../context/CRMContext';
import { Mail, Calendar, MessageSquare, CreditCard, FileText, Code, Check } from 'lucide-react';

export const IntegrationsView: React.FC = () => {
  const { integrations, toggleIntegration } = useCRM();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Mail': return <Mail className="w-5 h-5 text-[#2563EB]" />;
      case 'Calendar': return <Calendar className="w-5 h-5 text-[#2563EB]" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5 text-[#22C55E]" />;
      case 'CreditCard': return <CreditCard className="w-5 h-5 text-[#2563EB]" />;
      case 'FileText': return <FileText className="w-5 h-5 text-[#F59E0B]" />;
      default: return <Code className="w-5 h-5 text-[#2563EB]" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#111827]">Integrations & Apps</h1>
        <p className="text-sm text-[#6B7280]">Connect Google Workspace, Slack, Stripe, Zoom, Notion & GitHub.</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map(item => (
          <div 
            key={item.id}
            className="card-base flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] flex items-center justify-center">
                  {getIcon(item.iconName)}
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8FAFC] border border-[#E5E7EB] text-[#6B7280] uppercase">
                  {item.category}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-base text-[#111827]">{item.name}</h3>
                <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">{item.description}</p>
              </div>
            </div>

            <button
              onClick={() => toggleIntegration(item.id)}
              className={`w-full h-10 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                item.connected
                  ? 'bg-emerald-50 border border-emerald-200 text-[#22C55E]'
                  : 'btn-primary'
              }`}
            >
              {item.connected ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Connected</span>
                </>
              ) : (
                <span>Connect App</span>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { Zap, Plus } from 'lucide-react';

export const AutomationsView: React.FC = () => {
  const { automations, toggleAutomation, addAutomation } = useCRM();
  const [showModal, setShowModal] = useState(false);
  const [ruleName, setRuleName] = useState('');
  const [trigger, setTrigger] = useState('When Lead AI Score exceeds 80');
  const [action, setAction] = useState('Create high-priority task & send email');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">Workflow Automations</h1>
          <p className="text-sm text-[#6B7280]">Triggered actions, lead scoring notifications, and follow-up sequences.</p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="btn-primary"
        >
          <Plus className="w-4 h-4" />
          <span>+ New Rule</span>
        </button>
      </div>

      {/* Automations List */}
      <div className="space-y-4">
        {automations.map(rule => (
          <div 
            key={rule.id}
            className="card-base flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${rule.active ? 'bg-[#EFF6FF] text-[#2563EB]' : 'bg-[#F8FAFC] text-[#9CA3AF]'}`}>
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-[#111827]">{rule.name}</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#374151] pt-2">
                <p><strong className="text-[#6B7280]">Trigger:</strong> {rule.trigger}</p>
                <p><strong className="text-[#6B7280]">Action:</strong> {rule.action}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs text-[#6B7280] font-medium">{rule.runsCount} runs</span>

              <button
                onClick={() => toggleAutomation(rule.id)}
                className={`px-3.5 py-1.5 rounded-full font-semibold text-xs transition-all ${
                  rule.active 
                    ? 'bg-emerald-50 text-[#22C55E]' 
                    : 'bg-[#F8FAFC] text-[#9CA3AF] border border-[#E5E7EB]'
                }`}
              >
                {rule.active ? 'Active' : 'Paused'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* New Rule Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-[#E5E7EB] shadow-2xl space-y-4 text-xs">
            <h3 className="font-bold text-base text-[#111827]">Create Automation Rule</h3>

            <div className="space-y-3">
              <div>
                <label className="block text-[#374151] font-semibold mb-1">Rule Name</label>
                <input
                  type="text"
                  value={ruleName}
                  onChange={(e) => setRuleName(e.target.value)}
                  placeholder="e.g. Auto Task on Proposal Sent"
                  className="input-base w-full"
                />
              </div>

              <div>
                <label className="block text-[#374151] font-semibold mb-1">Trigger Condition</label>
                <input
                  type="text"
                  value={trigger}
                  onChange={(e) => setTrigger(e.target.value)}
                  className="input-base w-full"
                />
              </div>

              <div>
                <label className="block text-[#374151] font-semibold mb-1">Action to Perform</label>
                <input
                  type="text"
                  value={action}
                  onChange={(e) => setAction(e.target.value)}
                  className="input-base w-full"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="btn-secondary flex-1">Cancel</button>
              <button
                onClick={() => {
                  if (ruleName) {
                    addAutomation({ name: ruleName, trigger, action, active: true });
                    setShowModal(false);
                  }
                }}
                className="btn-primary flex-1"
              >
                Save Rule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

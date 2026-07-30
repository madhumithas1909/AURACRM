import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { X, UserPlus, DollarSign, CheckSquare, Building, User } from 'lucide-react';

interface QuickCreateModalProps {
  type: 'lead' | 'deal' | 'task' | 'contact' | 'company' | null;
  onClose: () => void;
}

export const QuickCreateModal: React.FC<QuickCreateModalProps> = ({ type, onClose }) => {
  const { addLead, addDeal, addTask, addContact, addCompany, users } = useCRM();

  // Lead Form
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadCompany, setLeadCompany] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadValue, setLeadValue] = useState(25000);
  const [leadAvatar, setLeadAvatar] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100');

  // Deal Form
  const [dealTitle, setDealTitle] = useState('');
  const [dealCompany, setDealCompany] = useState('');
  const [dealValue, setDealValue] = useState(35000);

  // Task Form
  const [taskTitle, setTaskTitle] = useState('');
  const [taskAssignee, setTaskAssignee] = useState(users[0]?.name || 'Alex Morgan');
  const [taskDueDate, setTaskDueDate] = useState('2026-08-01');
  const [taskPriority, setTaskPriority] = useState<'High' | 'Medium' | 'Low'>('High');

  // Contact Form
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactCompany, setContactCompany] = useState('');
  const [contactTitle, setContactTitle] = useState('');
  const [contactAvatar, setContactAvatar] = useState('https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100');

  // Company Form
  const [compName, setCompName] = useState('');
  const [compIndustry, setCompIndustry] = useState('SaaS & Software');
  const [compLocation, setCompLocation] = useState('San Francisco, CA');
  const [compLogo, setCompLogo] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100');

  if (!type) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (type === 'lead') {
      if (!leadName || !leadCompany) return;
      addLead({
        name: leadName,
        email: leadEmail || 'contact@client.com',
        company: leadCompany,
        phone: leadPhone || '+1 (555) 019-2831',
        value: Number(leadValue),
        stage: 'New',
        score: Math.floor(Math.random() * 25) + 70, // auto score between 70-95
        scoreFactors: ['High budget fit', 'Active email response', 'Decision maker level'],
        lastContacted: new Date().toISOString(),
        ownerName: 'Alex Morgan',
        notes: [],
        avatar: leadAvatar
      });
    } else if (type === 'deal') {
      if (!dealTitle || !dealCompany) return;
      addDeal({
        title: dealTitle,
        company: dealCompany,
        value: Number(dealValue),
        stage: 'New',
        probability: 30,
        expectedClose: '2026-08-30',
        owner: 'Alex Morgan'
      });
    } else if (type === 'task') {
      if (!taskTitle) return;
      addTask({
        title: taskTitle,
        dueDate: taskDueDate,
        assignee: taskAssignee,
        priority: taskPriority,
        completed: false
      });
    } else if (type === 'contact') {
      if (!contactName || !contactCompany) return;
      addContact({
        name: contactName,
        email: contactEmail || 'user@company.com',
        phone: '+1 (555) 012-3456',
        company: contactCompany,
        title: contactTitle || 'Director',
        address: 'New York, NY',
        avatar: contactAvatar
      });
    } else if (type === 'company') {
      if (!compName) return;
      addCompany({
        name: compName,
        industry: compIndustry,
        location: compLocation,
        overview: 'Client account managed inside AuraCRM.',
        revenue: '$1M - $5M',
        contactsCount: 1,
        dealsCount: 1,
        website: 'https://example.com',
        logo: compLogo
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 text-xs">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
          <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 capitalize">
            Add New {type}
          </h3>
          <button onClick={onClose} className="p-1 rounded text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {type === 'lead' && (
            <>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Lead Contact Name</label>
                <input
                  type="text"
                  required
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="e.g. Rachel Vance"
                  className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Company Name</label>
                <input
                  type="text"
                  required
                  value={leadCompany}
                  onChange={(e) => setLeadCompany(e.target.value)}
                  placeholder="e.g. Zenith Tech"
                  className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Email</label>
                  <input
                    type="email"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="rachel@zenith.com"
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Estimated Value ($)</label>
                  <input
                    type="number"
                    value={leadValue}
                    onChange={(e) => setLeadValue(Number(e.target.value))}
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Profile Picture / Avatar URL</label>
                <div className="flex items-center gap-2">
                  <img src={leadAvatar} alt="Lead Avatar" className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0" />
                  <input
                    type="url"
                    value={leadAvatar}
                    onChange={(e) => setLeadAvatar(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs"
                  />
                </div>
              </div>
            </>
          )}

          {type === 'deal' && (
            <>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Deal Title</label>
                <input
                  type="text"
                  required
                  value={dealTitle}
                  onChange={(e) => setDealTitle(e.target.value)}
                  placeholder="e.g. Enterprise Cloud Retainer"
                  className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Company</label>
                <input
                  type="text"
                  required
                  value={dealCompany}
                  onChange={(e) => setDealCompany(e.target.value)}
                  placeholder="e.g. Horizon Global"
                  className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Deal Value ($)</label>
                <input
                  type="number"
                  value={dealValue}
                  onChange={(e) => setDealValue(Number(e.target.value))}
                  className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
            </>
          )}

          {type === 'task' && (
            <>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="e.g. Send finalized SLA agreement"
                  className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Assignee</label>
                  <select
                    value={taskAssignee}
                    onChange={(e) => setTaskAssignee(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {users.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Priority</label>
                  <select
                    value={taskPriority}
                    onChange={(e) => setTaskPriority(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {type === 'contact' && (
            <>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Contact Name</label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g. Marcus Vance"
                  className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Company</label>
                <input
                  type="text"
                  required
                  value={contactCompany}
                  onChange={(e) => setContactCompany(e.target.value)}
                  placeholder="e.g. Apex Corp"
                  className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Profile Picture / Avatar URL</label>
                <div className="flex items-center gap-2">
                  <img src={contactAvatar} alt="Contact Avatar" className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0" />
                  <input
                    type="url"
                    value={contactAvatar}
                    onChange={(e) => setContactAvatar(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs"
                  />
                </div>
              </div>
            </>
          )}

          {type === 'company' && (
            <>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Company Name</label>
                <input
                  type="text"
                  required
                  value={compName}
                  onChange={(e) => setCompName(e.target.value)}
                  placeholder="e.g. Nebula Cloud Solutions"
                  className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">Company Logo / Image URL</label>
                <div className="flex items-center gap-2">
                  <img src={compLogo} alt="Company Logo" className="w-8 h-8 rounded-lg object-cover border border-slate-200 shrink-0" />
                  <input
                    type="url"
                    value={compLogo}
                    onChange={(e) => setCompLogo(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs"
                  />
                </div>
              </div>
            </>
          )}

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold shadow-md"
            >
              Save {type}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { Lead, LeadStage } from '../../types';
import { 
  UserPlus, Sparkles, Trash2, FileText, Building, X, CheckCircle 
} from 'lucide-react';

interface LeadsViewProps {
  onOpenCreateModal: () => void;
}

export const LeadsView: React.FC<LeadsViewProps> = ({ onOpenCreateModal }) => {
  const { leads, searchQuery, deleteLead, addLeadNote, updateLead, addLead, users } = useCRM();

  const [stageFilter, setStageFilter] = useState<string>('All');
  const [minScoreFilter, setMinScoreFilter] = useState<number>(0);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [newNoteContent, setNewNoteContent] = useState('');

  // Add Lead Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadTitle, setLeadTitle] = useState('');
  const [leadCompany, setLeadCompany] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadValue, setLeadValue] = useState<number>(25000);
  const [leadStage, setLeadStage] = useState<LeadStage>('New');
  const [leadOwner, setLeadOwner] = useState('Alex Morgan');
  const [leadAvatar, setLeadAvatar] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const stages: LeadStage[] = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Won', 'Lost'];

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStage = stageFilter === 'All' || lead.stage === stageFilter;
    const matchesScore = lead.score >= minScoreFilter;

    return matchesSearch && matchesStage && matchesScore;
  });

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !newNoteContent.trim()) return;
    addLeadNote(selectedLead.id, newNoteContent);
    setNewNoteContent('');
    const updated = leads.find(l => l.id === selectedLead.id);
    if (updated) setSelectedLead(updated);
  };

  const handleCreateLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadCompany.trim()) return;

    addLead({
      name: leadName.trim(),
      title: leadTitle.trim() || 'Decision Maker',
      company: leadCompany.trim(),
      email: leadEmail.trim() || `${leadName.toLowerCase().replace(/\s+/g, '.')}@${leadCompany.toLowerCase().replace(/\s+/g, '')}.com`,
      phone: leadPhone.trim() || '+1 (555) 019-2831',
      value: Number(leadValue) || 15000,
      stage: leadStage,
      ownerId: users[0]?.id || 'usr-1',
      ownerName: leadOwner,
      lastContacted: new Date().toISOString(),
      avatar: leadAvatar
    });

    // Reset Form & Close
    setLeadName('');
    setLeadTitle('');
    setLeadCompany('');
    setLeadEmail('');
    setLeadPhone('');
    setLeadValue(25000);
    setLeadStage('New');
    setIsAddModalOpen(false);

    setToastMessage(`✓ New lead "${leadName}" created successfully!`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-8">
      {toastMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">Leads Management</h1>
          <p className="text-sm text-[#6B7280]">Score, track, and convert prospective customers.</p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="btn-primary"
        >
          <UserPlus className="w-4 h-4" />
          <span>+ Add Lead</span>
        </button>
      </div>

      {/* Inline Create Lead Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#E5E7EB] space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center font-bold">
                  <UserPlus className="w-4 h-4" />
                </div>
                <h3 className="font-extrabold text-lg text-[#111827]">Add New Prospective Lead</h3>
              </div>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[#F3F4F6] text-[#6B7280]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateLeadSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#374151] mb-1">Contact Name *</label>
                  <input
                    type="text"
                    required
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="e.g. Sarah Connor"
                    className="w-full p-2.5 rounded-xl border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#374151] mb-1">Job Title</label>
                  <input
                    type="text"
                    value={leadTitle}
                    onChange={(e) => setLeadTitle(e.target.value)}
                    placeholder="e.g. VP of Operations"
                    className="w-full p-2.5 rounded-xl border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#374151] mb-1">Company Name *</label>
                  <input
                    type="text"
                    required
                    value={leadCompany}
                    onChange={(e) => setLeadCompany(e.target.value)}
                    placeholder="e.g. Cyberdyne Systems"
                    className="w-full p-2.5 rounded-xl border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#374151] mb-1">Estimated Budget ($)</label>
                  <input
                    type="number"
                    value={leadValue}
                    onChange={(e) => setLeadValue(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#374151] mb-1">Email Address</label>
                  <input
                    type="email"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="s.connor@cyberdyne.com"
                    className="w-full p-2.5 rounded-xl border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#374151] mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    placeholder="+1 (555) 234-5678"
                    className="w-full p-2.5 rounded-xl border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#374151] mb-1">Pipeline Stage</label>
                  <select
                    value={leadStage}
                    onChange={(e) => setLeadStage(e.target.value as LeadStage)}
                    className="w-full p-2.5 rounded-xl border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#2563EB]"
                  >
                    {stages.map(stg => <option key={stg} value={stg}>{stg}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#374151] mb-1">Assigned Representative</label>
                  <select
                    value={leadOwner}
                    onChange={(e) => setLeadOwner(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#2563EB]"
                  >
                    {users.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#374151] mb-1">Profile Picture / Avatar URL</label>
                <div className="flex items-center gap-2">
                  <img
                    src={leadAvatar}
                    alt="Lead Avatar"
                    className="w-9 h-9 rounded-full object-cover border border-[#E5E7EB] shrink-0"
                  />
                  <input
                    type="url"
                    value={leadAvatar}
                    onChange={(e) => setLeadAvatar(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full p-2.5 rounded-xl border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-[#E5E7EB]">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-[#F3F4F6] text-[#374151] font-semibold hover:bg-[#E5E7EB]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[#2563EB] text-white font-bold hover:bg-[#1D4ED8] shadow-md"
                >
                  Save Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Filters Bar */}
      <div className="card-base p-4 flex flex-wrap items-center justify-between gap-4 text-sm">
        {/* Stages pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setStageFilter('All')}
            className={`px-3 py-1.5 rounded-full font-medium text-xs transition-all ${
              stageFilter === 'All'
                ? 'bg-[#2563EB] text-white'
                : 'bg-[#F8FAFC] text-[#374151] hover:bg-[#F3F4F6]'
            }`}
          >
            All ({leads.length})
          </button>
          {stages.map(stg => {
            const count = leads.filter(l => l.stage === stg).length;
            return (
              <button
                key={stg}
                onClick={() => setStageFilter(stg)}
                className={`px-3 py-1.5 rounded-full font-medium text-xs transition-all ${
                  stageFilter === stg
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-[#F8FAFC] text-[#374151] hover:bg-[#F3F4F6]'
                }`}
              >
                {stg} ({count})
              </button>
            );
          })}
        </div>

        {/* Min AI Score Filter */}
        <div className="flex items-center gap-2 text-xs text-[#6B7280]">
          <span className="font-semibold text-[#111827]">Min AI Score:</span>
          <select
            value={minScoreFilter}
            onChange={(e) => setMinScoreFilter(Number(e.target.value))}
            className="input-base !h-9 text-xs"
          >
            <option value={0}>All Scores</option>
            <option value={70}>70+ Score</option>
            <option value={85}>85+ High Match</option>
          </select>
        </div>
      </div>

      {/* Leads Table */}
      <div className="card-base p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280] uppercase tracking-wider font-semibold">
                <th className="py-3 px-4">Lead & Company</th>
                <th className="py-3 px-4">Stage</th>
                <th className="py-3 px-4">Est. Value</th>
                <th className="py-3 px-4">AI Score</th>
                <th className="py-3 px-4">Owner</th>
                <th className="py-3 px-4">Last Contact</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-[#6B7280]">
                    No leads match your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredLeads.map(lead => (
                  <tr 
                    key={lead.id} 
                    className="hover:bg-[#F3F4F6] transition-colors cursor-pointer"
                    onClick={() => setSelectedLead(lead)}
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={lead.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(lead.name)}&background=2563eb&color=fff`}
                          alt={lead.name}
                          className="w-9 h-9 rounded-full object-cover border border-[#E5E7EB] shrink-0"
                        />
                        <div>
                          <div className="font-bold text-[#111827] text-sm">{lead.name}</div>
                          <div className="text-xs text-[#6B7280] flex items-center gap-1 mt-0.5">
                            <Building className="w-3 h-3 text-[#9CA3AF]" />
                            <span>{lead.company}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB]">
                        {lead.stage}
                      </span>
                    </td>

                    <td className="py-3 px-4 font-bold text-[#111827] text-sm">
                      ${lead.value.toLocaleString()}
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-[#E5E7EB] h-2 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${lead.score >= 85 ? 'bg-[#22C55E]' : lead.score >= 70 ? 'bg-[#2563EB]' : 'bg-[#F59E0B]'}`} 
                            style={{ width: `${lead.score}%` }}
                          />
                        </div>
                        <span className="font-bold text-[#111827]">{lead.score}/100</span>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-[#374151]">
                      {lead.ownerName}
                    </td>

                    <td className="py-3 px-4 text-[#6B7280]">
                      {new Date(lead.lastContacted).toLocaleDateString()}
                    </td>

                    <td className="py-3 px-4 text-right space-x-2" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => setSelectedLead(lead)}
                        className="p-1.5 rounded-lg hover:bg-[#E5E7EB] text-[#374151]"
                        title="View Details"
                      >
                        <FileText className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteLead(lead.id)}
                        className="p-1.5 rounded-lg hover:bg-rose-50 text-[#EF4444]"
                        title="Delete Lead"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lead Detail Drawer Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-lg bg-white h-full border-l border-[#E5E7EB] shadow-2xl flex flex-col p-6 space-y-6 overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
              <div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB]">
                  {selectedLead.stage}
                </span>
                <h3 className="text-lg font-bold text-[#111827] mt-2">{selectedLead.name}</h3>
                <p className="text-xs text-[#6B7280]">{selectedLead.company}</p>
              </div>
              <button 
                onClick={() => setSelectedLead(null)}
                className="p-1.5 rounded-lg hover:bg-[#F3F4F6] text-[#6B7280]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* AI Score Breakdown Card */}
            <div className="card-ai space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[#7C3AED] font-bold text-xs">
                  <Sparkles className="w-4 h-4" />
                  <span>AI Conversion Insight</span>
                </div>
                <span className="text-lg font-extrabold text-[#7C3AED]">{selectedLead.score} / 100</span>
              </div>
              <p className="text-xs text-[#374151]">Key qualification factors:</p>
              <ul className="list-disc pl-4 space-y-1 text-xs text-[#6B7280]">
                {selectedLead.scoreFactors?.map((sf, idx) => <li key={idx}>{sf}</li>)}
              </ul>
            </div>

            {/* Stage Selector */}
            <div className="space-y-1 text-xs">
              <label className="font-bold text-[#111827]">Lead Stage</label>
              <select
                value={selectedLead.stage}
                onChange={(e) => {
                  const newStg = e.target.value as LeadStage;
                  updateLead(selectedLead.id, { stage: newStg });
                  setSelectedLead({ ...selectedLead, stage: newStg });
                }}
                className="input-base w-full"
              >
                {stages.map(stg => <option key={stg} value={stg}>{stg}</option>)}
              </select>
            </div>

            {/* Notes Section */}
            <div className="space-y-3 flex-1 flex flex-col">
              <h4 className="font-bold text-xs text-[#111827]">Activity Notes ({selectedLead.notes.length})</h4>

              <form onSubmit={handleAddNote} className="space-y-2">
                <textarea
                  rows={3}
                  value={newNoteContent}
                  onChange={(e) => setNewNoteContent(e.target.value)}
                  placeholder="Log a call summary or next step..."
                  className="w-full p-3 text-xs rounded-xl border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#2563EB]"
                />
                <button
                  type="submit"
                  disabled={!newNoteContent.trim()}
                  className="btn-primary w-full text-xs h-10 disabled:opacity-50"
                >
                  Add Activity Note
                </button>
              </form>

              <div className="space-y-2 overflow-y-auto max-h-48">
                {selectedLead.notes.length === 0 ? (
                  <p className="text-xs text-[#6B7280] italic">No activity notes yet.</p>
                ) : (
                  selectedLead.notes.map(note => (
                    <div key={note.id} className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] text-xs">
                      <div className="flex justify-between text-[10px] text-[#6B7280] mb-1">
                        <span className="font-bold text-[#2563EB]">{note.author}</span>
                        <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                      </div>
                      <p className="text-[#374151]">{note.content}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


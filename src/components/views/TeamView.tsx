import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { UserRole } from '../../types';
import { 
  UserPlus, Mail, Shield, LayoutGrid, Table, Check, 
  X, CheckCircle, Award, Sparkles, UserCheck
} from 'lucide-react';

export const TeamView: React.FC = () => {
  const { users, currentUser, setCurrentUser, addUser } = useCRM();
  const [viewMode, setViewMode] = useState<'grid' | 'table' | 'matrix'>('grid');
  const [showInviteModal, setShowInviteModal] = useState(false);
  
  // New member form
  const [inviteName, setInviteName] = useState('');
  const [inviteTitle, setInviteTitle] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<UserRole>('Sales');
  const [inviteAvatar, setInviteAvatar] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const presetAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120',
  ];

  const handleAddMemberSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;

    addUser({
      name: inviteName.trim(),
      title: inviteTitle.trim() || `${inviteRole} Representative`,
      email: inviteEmail.trim(),
      role: inviteRole,
      avatar: inviteAvatar,
      status: 'active'
    });

    setToastMessage(`✓ Added ${inviteName} to the workspace!`);
    setTimeout(() => setToastMessage(null), 3000);

    setInviteName('');
    setInviteTitle('');
    setInviteEmail('');
    setShowInviteModal(false);
  };

  return (
    <div className="space-y-6">
      {toastMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">Team & Workspace Members</h1>
          <p className="text-sm text-[#6B7280]">Manage team directory, workspace roles, and access scopes.</p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Switcher */}
          <div className="flex items-center p-1 bg-[#F3F4F6] rounded-xl border border-[#E5E7EB]">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'grid'
                  ? 'bg-white text-[#2563EB] shadow-xs'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid View</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'table'
                  ? 'bg-white text-[#2563EB] shadow-xs'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>Table View</span>
            </button>
            <button
              onClick={() => setViewMode('matrix')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'matrix'
                  ? 'bg-white text-[#2563EB] shadow-xs'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Roles & Scope</span>
            </button>
          </div>

          <button
            onClick={() => setShowInviteModal(true)}
            className="btn-primary"
          >
            <UserPlus className="w-4 h-4" />
            <span>+ Add Member</span>
          </button>
        </div>
      </div>

      {/* Role Switcher Banner */}
      <div className="card-base p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs bg-[#F8FAFC]">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#2563EB]" />
          <span className="font-semibold text-[#111827]">Active Role Context:</span>
          <span className="text-[#374151]">Logged in as <strong>{currentUser.name}</strong> ({currentUser.role})</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[#6B7280]">Switch Active User:</span>
          <select
            value={currentUser.id}
            onChange={(e) => {
              const selected = users.find(u => u.id === e.target.value);
              if (selected) setCurrentUser(selected);
            }}
            className="input-base !h-9 text-xs"
          >
            {users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.role})</option>)}
          </select>
        </div>
      </div>

      {/* VIEW 1: GRID VIEW */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map(user => (
            <div 
              key={user.id}
              className="card-base space-y-4 hover:border-[#2563EB]/40 transition-all shadow-xs hover:shadow-md"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#2563EB] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base text-[#111827] truncate">{user.name}</h3>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Active
                    </span>
                  </div>
                  <p className="text-xs text-[#6B7280] truncate">{user.title}</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#374151] pt-3 border-t border-[#E5E7EB]">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span className="truncate">{user.email}</span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[#6B7280]">Role:</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB] uppercase">
                    {user.role}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E5E7EB]">
                <a 
                  href={`mailto:${user.email}`} 
                  className="btn-secondary h-9 w-full justify-center text-xs"
                >
                  <Mail className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Send Direct Email</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 2: TABLE VIEW */}
      {viewMode === 'table' && (
        <div className="card-base p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280] uppercase tracking-wider font-semibold">
                  <th className="py-3.5 px-4">Member Name</th>
                  <th className="py-3.5 px-4">Job Title</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-9 h-9 rounded-full object-cover border border-[#2563EB]"
                        />
                        <span className="font-bold text-[#111827]">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-[#374151] font-medium">{user.title}</td>
                    <td className="py-3 px-4 text-[#6B7280]">{user.email}</td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB]">
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Active
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <a 
                        href={`mailto:${user.email}`} 
                        className="btn-secondary h-8 px-2.5 text-xs inline-flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>Email</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 3: ROLES & PERMISSIONS MATRIX */}
      {viewMode === 'matrix' && (
        <div className="card-base space-y-6">
          <div>
            <h3 className="text-lg font-bold text-[#111827]">Role Permissions & Access Matrix</h3>
            <p className="text-xs text-[#6B7280]">Workspace granular permission configuration by role tier.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-[#111827] font-bold">
                  <th className="py-3 px-4">Permission Scope</th>
                  <th className="py-3 px-4 text-center">Admin</th>
                  <th className="py-3 px-4 text-center">Manager</th>
                  <th className="py-3 px-4 text-center">Sales</th>
                  <th className="py-3 px-4 text-center">Member</th>
                  <th className="py-3 px-4 text-center">Read Only</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {[
                  { name: 'View CRM Deals & Pipeline', admin: true, manager: true, sales: true, member: true, readonly: true },
                  { name: 'Create / Edit Leads & Contacts', admin: true, manager: true, sales: true, member: true, readonly: false },
                  { name: 'Delete Deals & Records', admin: true, manager: true, sales: false, member: false, readonly: false },
                  { name: 'Invite Workspace Team Members', admin: true, manager: true, sales: false, member: false, readonly: false },
                  { name: 'Configure Automations & AI Rules', admin: true, manager: false, sales: false, member: false, readonly: false },
                  { name: 'Export Workspace Financial Reports', admin: true, manager: true, sales: false, member: false, readonly: false },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#F8FAFC]">
                    <td className="py-3 px-4 font-semibold text-[#111827]">{row.name}</td>
                    <td className="py-3 px-4 text-center">{row.admin ? <Check className="w-4 h-4 text-[#22C55E] mx-auto" /> : <X className="w-4 h-4 text-[#9CA3AF] mx-auto" />}</td>
                    <td className="py-3 px-4 text-center">{row.manager ? <Check className="w-4 h-4 text-[#22C55E] mx-auto" /> : <X className="w-4 h-4 text-[#9CA3AF] mx-auto" />}</td>
                    <td className="py-3 px-4 text-center">{row.sales ? <Check className="w-4 h-4 text-[#22C55E] mx-auto" /> : <X className="w-4 h-4 text-[#9CA3AF] mx-auto" />}</td>
                    <td className="py-3 px-4 text-center">{row.member ? <Check className="w-4 h-4 text-[#22C55E] mx-auto" /> : <X className="w-4 h-4 text-[#9CA3AF] mx-auto" />}</td>
                    <td className="py-3 px-4 text-center">{row.readonly ? <Check className="w-4 h-4 text-[#22C55E] mx-auto" /> : <X className="w-4 h-4 text-[#9CA3AF] mx-auto" />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Invite Member Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-[#E5E7EB] shadow-2xl space-y-4 text-xs animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
              <h3 className="font-bold text-base text-[#111827]">Add Workspace Member</h3>
              <button onClick={() => setShowInviteModal(false)} className="p-1 rounded text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddMemberSubmit} className="space-y-3">
              <div>
                <label className="block text-[#374151] font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="e.g. Jordan Lee"
                  className="input-base w-full"
                />
              </div>

              <div>
                <label className="block text-[#374151] font-semibold mb-1">Job Title</label>
                <input
                  type="text"
                  value={inviteTitle}
                  onChange={(e) => setInviteTitle(e.target.value)}
                  placeholder="e.g. Senior Account Executive"
                  className="input-base w-full"
                />
              </div>

              <div>
                <label className="block text-[#374151] font-semibold mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="jordan@company.com"
                  className="input-base w-full"
                />
              </div>

              <div>
                <label className="block text-[#374151] font-semibold mb-1">Workspace Role</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as UserRole)}
                  className="input-base w-full"
                >
                  {['Admin', 'Manager', 'Sales', 'Member', 'Read Only'].map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              {/* Profile Picture Field */}
              <div>
                <label className="block text-[#374151] font-semibold mb-1">Profile Picture / Avatar</label>
                
                {/* Preset Avatars Selection */}
                <div className="flex items-center gap-2 mb-2">
                  {presetAvatars.map((url, i) => (
                    <img
                      key={i}
                      src={url}
                      alt="Preset avatar"
                      onClick={() => setInviteAvatar(url)}
                      className={`w-9 h-9 rounded-full object-cover cursor-pointer border-2 transition-all ${
                        inviteAvatar === url ? 'border-[#2563EB] scale-110 shadow-xs' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <img
                    src={inviteAvatar}
                    alt="Preview"
                    className="w-9 h-9 rounded-full object-cover border border-[#E5E7EB] shrink-0"
                  />
                  <input
                    type="url"
                    value={inviteAvatar}
                    onChange={(e) => setInviteAvatar(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="input-base w-full !h-9 text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-[#E5E7EB]">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary flex-1"
                >
                  Add Team Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

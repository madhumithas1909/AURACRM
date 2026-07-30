import React, { useState, useEffect } from 'react';
import { useCRM } from '../../context/CRMContext';
import { Contact } from '../../types';
import { 
  UserPlus, Mail, Phone, Building2, 
  Trash2, X, ExternalLink, MapPin, Pencil, Save, User, Briefcase
} from 'lucide-react';

interface ContactsViewProps {
  onOpenCreateModal: () => void;
}

export const ContactsView: React.FC<ContactsViewProps> = ({ onOpenCreateModal }) => {
  const { contacts, searchQuery, updateContact, deleteContact } = useCRM();
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  // Edit form state
  const [editFormData, setEditFormData] = useState({
    name: '',
    title: '',
    company: '',
    email: '',
    phone: '',
    address: '',
    notes: '',
    avatar: ''
  });

  const [saveSuccess, setSaveSuccess] = useState(false);

  // When editingContact changes, populate form
  useEffect(() => {
    if (editingContact) {
      setEditFormData({
        name: editingContact.name || '',
        title: editingContact.title || '',
        company: editingContact.company || '',
        email: editingContact.email || '',
        phone: editingContact.phone || '',
        address: editingContact.address || '',
        notes: editingContact.notes || '',
        avatar: editingContact.avatar || ''
      });
    }
  }, [editingContact]);

  const handleOpenEditModal = (contact: Contact, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setEditingContact(contact);
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingContact) return;

    if (!editFormData.name.trim() || !editFormData.company.trim()) {
      return;
    }

    const updatedData: Partial<Contact> = {
      name: editFormData.name.trim(),
      title: editFormData.title.trim(),
      company: editFormData.company.trim(),
      email: editFormData.email.trim(),
      phone: editFormData.phone.trim(),
      address: editFormData.address.trim(),
      notes: editFormData.notes.trim(),
      avatar: editFormData.avatar.trim()
    };

    updateContact(editingContact.id, updatedData);

    // If selectedContact is open and matches editingContact, update it
    if (selectedContact && selectedContact.id === editingContact.id) {
      setSelectedContact({ ...selectedContact, ...updatedData });
    }

    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      setEditingContact(null);
    }, 400);
  };

  const filteredContacts = contacts.filter(cnt => 
    cnt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cnt.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cnt.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Top Bar Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">Contact Directory</h1>
          <p className="text-sm text-[#6B7280]">Key customer stakeholders, roles, and company affiliations.</p>
        </div>

        <button
          onClick={onOpenCreateModal}
          className="btn-primary"
        >
          <UserPlus className="w-4 h-4" />
          <span>+ Add Contact</span>
        </button>
      </div>

      {/* Grid of Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContacts.length === 0 ? (
          <div className="col-span-full card-base text-center py-12 text-[#6B7280]">
            No contacts match your filter query.
          </div>
        ) : (
          filteredContacts.map(contact => (
            <div 
              key={contact.id}
              onClick={() => setSelectedContact(contact)}
              className="card-base flex flex-col justify-between space-y-5 relative group cursor-pointer hover:border-[#2563EB]/40 transition-all shadow-xs hover:shadow-md"
            >
              {/* Header with Avatar & Details */}
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={contact.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(contact.name)}&background=2563eb&color=fff`}
                      alt={contact.name}
                      className="w-12 h-12 rounded-full object-cover border border-[#E5E7EB]"
                    />
                    <div>
                      <h3 className="font-bold text-base text-[#111827] group-hover:text-[#2563EB] transition-colors">{contact.name}</h3>
                      <p className="text-sm text-[#6B7280]">{contact.title}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={(e) => handleOpenEditModal(contact, e)}
                      className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#2563EB] hover:bg-[#EFF6FF] transition-colors"
                      title="Edit Contact"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Are you sure you want to delete ${contact.name}?`)) {
                          deleteContact(contact.id);
                          if (selectedContact?.id === contact.id) setSelectedContact(null);
                        }
                      }}
                      className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#F3F4F6] transition-colors"
                      title="Delete Contact"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Company & Tag Pills */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-[#374151]">
                    <Building2 className="w-4 h-4 text-[#2563EB]" />
                    <span className="font-semibold">{contact.company}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB]">
                      Decision Maker
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-[#374151]">
                      Active
                    </span>
                  </div>
                </div>

                {/* Notes Snippet */}
                {contact.notes && (
                  <p className="text-xs text-[#6B7280] bg-[#F8FAFC] p-3 rounded-xl border border-[#E5E7EB] line-clamp-2">
                    "{contact.notes}"
                  </p>
                )}
              </div>

              {/* Action Buttons (Call & Email) */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E5E7EB]" onClick={(e) => e.stopPropagation()}>
                <a 
                  href={`tel:${contact.phone}`}
                  className="btn-secondary h-10 text-xs w-full justify-center"
                >
                  <Phone className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Call</span>
                </a>
                <a 
                  href={`mailto:${contact.email}`}
                  className="btn-secondary h-10 text-xs w-full justify-center"
                >
                  <Mail className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Detail Modal Side Drawer */}
      {selectedContact && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-md bg-white h-full border-l border-[#E5E7EB] shadow-2xl flex flex-col p-6 space-y-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
              <div className="flex items-center gap-3">
                <img
                  src={selectedContact.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedContact.name)}&background=2563eb&color=fff`}
                  alt={selectedContact.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#2563EB]"
                />
                <div>
                  <h3 className="text-base font-bold text-[#111827]">{selectedContact.name}</h3>
                  <p className="text-xs text-[#2563EB] font-semibold">{selectedContact.title}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEditModal(selectedContact)}
                  className="btn-secondary h-8 px-2.5 text-xs text-[#2563EB] border-[#2563EB]/20 bg-[#EFF6FF] hover:bg-[#DBEAFE]"
                  title="Edit Contact Details"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button 
                  onClick={() => setSelectedContact(null)}
                  className="p-1.5 rounded-lg hover:bg-[#F3F4F6] text-[#6B7280]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-bold text-[#111827] mb-2">Company & Location</h4>
                <div className="space-y-1.5 p-3 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB]">
                  <p className="font-semibold text-[#111827]">{selectedContact.company}</p>
                  {selectedContact.address && (
                    <p className="text-[#6B7280] flex items-center gap-1.5 text-xs">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{selectedContact.address}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-[#111827] mb-2">Contact Details</h4>
                <div className="space-y-2">
                  <a href={`mailto:${selectedContact.email}`} className="flex items-center justify-between p-3 rounded-xl border border-[#E5E7EB] hover:bg-[#F8FAFC] text-[#111827] font-medium text-xs">
                    <span className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#2563EB]" /> {selectedContact.email}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#9CA3AF]" />
                  </a>
                  <a href={`tel:${selectedContact.phone}`} className="flex items-center justify-between p-3 rounded-xl border border-[#E5E7EB] hover:bg-[#F8FAFC] text-[#111827] font-medium text-xs">
                    <span className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#22C55E]" /> {selectedContact.phone}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#9CA3AF]" />
                  </a>
                </div>
              </div>

              {selectedContact.notes && (
                <div>
                  <h4 className="font-bold text-[#111827] mb-1">Notes</h4>
                  <p className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] text-[#374151] text-xs leading-relaxed">
                    {selectedContact.notes}
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
                <button
                  onClick={() => handleOpenEditModal(selectedContact)}
                  className="btn-primary w-full justify-center h-10 text-xs"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit Full Contact</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Contact Modal */}
      {editingContact && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl border border-[#E5E7EB] shadow-2xl p-6 space-y-6 relative animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                  <Pencil className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#111827]">Edit Contact</h3>
                  <p className="text-xs text-[#6B7280]">Update details for {editingContact.name}</p>
                </div>
              </div>

              <button
                onClick={() => setEditingContact(null)}
                className="p-1.5 rounded-lg hover:bg-[#F3F4F6] text-[#6B7280]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveContact} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                    <input
                      type="text"
                      required
                      value={editFormData.name}
                      onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full h-10 pl-9 pr-3 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>

                {/* Job Title */}
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    Job Title
                  </label>
                  <div className="relative">
                    <Briefcase className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                    <input
                      type="text"
                      value={editFormData.title}
                      onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
                      placeholder="e.g. VP of Operations"
                      className="w-full h-10 pl-9 pr-3 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Company */}
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    Company *
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                    <input
                      type="text"
                      required
                      value={editFormData.company}
                      onChange={(e) => setEditFormData({ ...editFormData, company: e.target.value })}
                      placeholder="e.g. Apex Digital"
                      className="w-full h-10 pl-9 pr-3 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                    <input
                      type="email"
                      value={editFormData.email}
                      onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                      placeholder="sarah@company.com"
                      className="w-full h-10 pl-9 pr-3 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone Number */}
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                    <input
                      type="text"
                      value={editFormData.phone}
                      onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                      placeholder="+1 (555) 012-3456"
                      className="w-full h-10 pl-9 pr-3 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>

                {/* Address / Location */}
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    Address / Location
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                    <input
                      type="text"
                      value={editFormData.address}
                      onChange={(e) => setEditFormData({ ...editFormData, address: e.target.value })}
                      placeholder="San Francisco, CA"
                      className="w-full h-10 pl-9 pr-3 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1">
                  Notes
                </label>
                <textarea
                  rows={3}
                  value={editFormData.notes}
                  onChange={(e) => setEditFormData({ ...editFormData, notes: e.target.value })}
                  placeholder="Key stakeholder preferences, background notes..."
                  className="w-full p-3 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#2563EB] resize-none"
                />
              </div>

              {/* Profile Picture / Avatar */}
              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1">
                  Profile Picture / Avatar URL
                </label>
                <div className="flex items-center gap-2">
                  <img
                    src={editFormData.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(editFormData.name || 'Contact')}&background=2563eb&color=fff`}
                    alt="Contact Preview"
                    className="w-9 h-9 rounded-full object-cover border border-[#E5E7EB] shrink-0"
                  />
                  <input
                    type="url"
                    value={editFormData.avatar}
                    onChange={(e) => setEditFormData({ ...editFormData, avatar: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full h-10 px-3 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E5E7EB]">
                <button
                  type="button"
                  onClick={() => setEditingContact(null)}
                  className="btn-secondary h-10 text-xs px-4"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary h-10 text-xs px-5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saveSuccess ? 'Saved!' : 'Save Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};


import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { DocumentItem } from '../../types';
import { 
  FileText, Download, Trash2, Upload, Eye, X, 
  LayoutGrid, Table, Plus, CheckCircle, Image as ImageIcon
} from 'lucide-react';

interface DocumentsViewProps {
  onOpenCreateModal: () => void;
}

export const DocumentsView: React.FC<DocumentsViewProps> = ({ onOpenCreateModal }) => {
  const { documents, addDocument, deleteDocument, searchQuery, deals, contacts } = useCRM();
  const [docTypeFilter, setDocTypeFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [previewDoc, setPreviewDoc] = useState<DocumentItem | null>(null);
  
  // Add Document Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [docName, setDocName] = useState('');
  const [docType, setDocType] = useState<DocumentItem['type']>('contract');
  const [dealName, setDealName] = useState('');
  const [signatoryPic, setSignatoryPic] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredDocs = documents.filter(doc => {
    const matchesQuery = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (doc.dealName && doc.dealName.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = docTypeFilter === 'All' || doc.type === docTypeFilter;
    return matchesQuery && matchesType;
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    addDocument({
      name: file.name,
      type: file.type.includes('pdf') ? 'pdf' : file.type.includes('image') ? 'image' : 'contract',
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      url: '#',
      dealName: 'General Repository'
    });
    setToastMessage(`✓ File "${file.name}" uploaded to vault!`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddDocSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim()) return;

    addDocument({
      name: docName.trim(),
      type: docType,
      size: '1.4 MB',
      url: signatoryPic || '#',
      dealName: dealName.trim() || 'Enterprise Account'
    });

    setToastMessage(`✓ Created document "${docName}"!`);
    setTimeout(() => setToastMessage(null), 3000);
    setDocName('');
    setShowAddModal(false);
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
          <h1 className="text-2xl font-bold text-[#111827]">Document & Contract Vault</h1>
          <p className="text-sm text-[#6B7280]">Proposals, signed contracts, quotations, and invoice attachments.</p>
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
              <span>Grid</span>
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
              <span>Table</span>
            </button>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary text-xs"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Document</span>
          </button>

          <label className="btn-secondary text-xs cursor-pointer">
            <Upload className="w-4 h-4 text-[#2563EB]" />
            <span>Upload File</span>
            <input type="file" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>
      </div>

      {/* Type Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs">
        {['All', 'contract', 'proposal', 'quotation', 'invoice', 'pdf'].map(type => (
          <button
            key={type}
            onClick={() => setDocTypeFilter(type)}
            className={`px-3.5 py-1.5 rounded-full font-medium capitalize transition-all ${
              docTypeFilter === type 
                ? 'bg-[#2563EB] text-white' 
                : 'bg-white border border-[#E5E7EB] text-[#374151] hover:bg-[#F3F4F6]'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* VIEW 1: GRID VIEW */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocs.length === 0 ? (
            <div className="col-span-full card-base text-center py-12 text-[#6B7280]">
              No documents found matching current filter.
            </div>
          ) : (
            filteredDocs.map(doc => (
              <div 
                key={doc.id}
                className="card-base flex flex-col justify-between space-y-4 hover:border-[#2563EB]/40 transition-all shadow-xs hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                      <FileText className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8FAFC] border border-[#E5E7EB] text-[#6B7280] uppercase">
                      {doc.type}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-[#111827] line-clamp-2 leading-snug">{doc.name}</h4>
                  <p className="text-xs text-[#6B7280]">Associated Account: <strong className="text-[#111827]">{doc.dealName || 'General'}</strong></p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E5E7EB] text-xs text-[#6B7280]">
                  <span>{doc.size} • {doc.uploadedAt}</span>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setPreviewDoc(doc)}
                      className="p-1.5 rounded-lg hover:bg-[#F3F4F6] text-[#6B7280]"
                      title="Preview Document"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => alert(`Downloading ${doc.name}`)}
                      className="p-1.5 rounded-lg hover:bg-[#F3F4F6] text-[#6B7280]"
                      title="Download"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteDocument(doc.id)}
                      className="p-1.5 rounded-lg hover:bg-rose-50 text-[#EF4444]"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* VIEW 2: TABLE VIEW */}
      {viewMode === 'table' && (
        <div className="card-base p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280] uppercase tracking-wider font-semibold">
                  <th className="py-3.5 px-4">Document Title</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Deal / Client</th>
                  <th className="py-3.5 px-4">Size</th>
                  <th className="py-3.5 px-4">Date Added</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {filteredDocs.map(doc => (
                  <tr key={doc.id} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="py-3 px-4 font-bold text-[#111827]">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[#2563EB]" />
                        <span>{doc.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB] uppercase">
                        {doc.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-[#374151] font-medium">{doc.dealName || 'General'}</td>
                    <td className="py-3 px-4 text-[#6B7280]">{doc.size}</td>
                    <td className="py-3 px-4 text-[#6B7280]">{doc.uploadedAt}</td>
                    <td className="py-3 px-4 text-right space-x-1">
                      <button
                        onClick={() => setPreviewDoc(doc)}
                        className="p-1.5 rounded-lg hover:bg-[#F3F4F6] text-[#6B7280]"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteDocument(doc.id)}
                        className="p-1.5 rounded-lg hover:bg-rose-50 text-[#EF4444]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Document Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-[#E5E7EB] shadow-2xl space-y-4 text-xs animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
              <h3 className="font-bold text-base text-[#111827]">Add Document / Contract Record</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 rounded text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddDocSubmit} className="space-y-3">
              <div>
                <label className="block text-[#374151] font-semibold mb-1">Document Title *</label>
                <input
                  type="text"
                  required
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  placeholder="e.g. Master Service Agreement 2026.pdf"
                  className="input-base w-full"
                />
              </div>

              <div>
                <label className="block text-[#374151] font-semibold mb-1">Category Type</label>
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value as any)}
                  className="input-base w-full"
                >
                  <option value="contract">Contract</option>
                  <option value="proposal">Proposal</option>
                  <option value="quotation">Quotation</option>
                  <option value="invoice">Invoice</option>
                  <option value="pdf">PDF Document</option>
                </select>
              </div>

              <div>
                <label className="block text-[#374151] font-semibold mb-1">Associated Deal / Client</label>
                <input
                  type="text"
                  value={dealName}
                  onChange={(e) => setDealName(e.target.value)}
                  placeholder="e.g. Acme SaaS Subscription"
                  className="input-base w-full"
                />
              </div>

              <div>
                <label className="block text-[#374151] font-semibold mb-1">Signatory / Contact Profile Picture</label>
                <div className="flex items-center gap-2">
                  <img
                    src={signatoryPic}
                    alt="Signatory preview"
                    className="w-9 h-9 rounded-full object-cover border border-[#E5E7EB] shrink-0"
                  />
                  <input
                    type="url"
                    value={signatoryPic}
                    onChange={(e) => setSignatoryPic(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="input-base w-full !h-9 text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-[#E5E7EB]">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary flex-1"
                >
                  Create Document
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-[#E5E7EB] shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
              <h3 className="font-bold text-sm text-[#111827]">{previewDoc.name}</h3>
              <button onClick={() => setPreviewDoc(null)} className="p-1 rounded text-[#9CA3AF] hover:text-[#374151]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8 bg-[#F8FAFC] rounded-xl text-center space-y-2 border border-[#E5E7EB]">
              <FileText className="w-12 h-12 mx-auto text-[#2563EB]" />
              <p className="text-xs font-semibold text-[#111827]">Secure Document Vault Viewer</p>
              <p className="text-xs text-[#6B7280]">Type: {previewDoc.type.toUpperCase()} | Size: {previewDoc.size}</p>
            </div>

            <button
              onClick={() => setPreviewDoc(null)}
              className="btn-primary w-full text-xs"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { useCRM } from '../../context/CRMContext';
import { 
  Building2, MapPin, DollarSign, 
  Trash2, ExternalLink 
} from 'lucide-react';

interface CompaniesViewProps {
  onOpenCreateModal: () => void;
}

export const CompaniesView: React.FC<CompaniesViewProps> = ({ onOpenCreateModal }) => {
  const { companies, searchQuery, deleteCompany } = useCRM();

  const filteredCompanies = companies.filter(comp =>
    comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    comp.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
    comp.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">Company Accounts</h1>
          <p className="text-sm text-[#6B7280]">Organizations, industry verticals, and deal totals.</p>
        </div>

        <button
          onClick={onOpenCreateModal}
          className="btn-primary"
        >
          <Building2 className="w-4 h-4" />
          <span>+ Add Company</span>
        </button>
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCompanies.length === 0 ? (
          <div className="col-span-full card-base text-center py-12 text-[#6B7280]">
            No companies found matching your query.
          </div>
        ) : (
          filteredCompanies.map(comp => (
            <div 
              key={comp.id}
              className="card-base space-y-4 relative group"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={comp.logo || `https://ui-avatars.com/api/?name=${encodeURIComponent(comp.name)}&background=2563eb&color=fff`}
                    alt={comp.name}
                    className="w-12 h-12 rounded-xl object-cover border border-[#E5E7EB]"
                  />
                  <div>
                    <h3 className="font-bold text-base text-[#111827]">{comp.name}</h3>
                    <p className="text-xs text-[#2563EB] font-semibold">{comp.industry}</p>
                  </div>
                </div>

                <button
                  onClick={() => deleteCompany(comp.id)}
                  className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#F3F4F6] transition-colors"
                  title="Delete Company"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-[#374151] line-clamp-2 leading-relaxed">
                {comp.overview}
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs pt-3 border-t border-[#E5E7EB] text-[#6B7280]">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#9CA3AF]" />
                  <span className="truncate">{comp.location}</span>
                </div>
                <div className="flex items-center gap-1.5 font-semibold text-[#111827]">
                  <DollarSign className="w-3.5 h-3.5 text-[#22C55E]" />
                  <span>{comp.revenue}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#E5E7EB] text-xs">
                <span className="text-[#6B7280]">
                  <strong className="text-[#111827]">{comp.contactsCount}</strong> Contacts • <strong className="text-[#111827]">{comp.dealsCount}</strong> Deals
                </span>

                <a 
                  href={comp.website} 
                  target="_blank" 
                  rel="noreferrer"
                  className="btn-secondary h-9 text-xs px-3"
                >
                  <span>Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

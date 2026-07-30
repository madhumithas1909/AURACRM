import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { DealStage, Deal } from '../../types';
import { 
  Plus, ChevronRight, ChevronLeft, Trash2, GripVertical, Edit3, DollarSign, X, Check
} from 'lucide-react';

interface DealsKanbanViewProps {
  onOpenCreateModal: () => void;
}

export const DealsKanbanView: React.FC<DealsKanbanViewProps> = ({ onOpenCreateModal }) => {
  const { deals, updateDealStage, updateDeal, deleteDeal, searchQuery } = useCRM();

  const stages: DealStage[] = ['New', 'Qualified', 'Meeting', 'Proposal', 'Negotiation', 'Won'];

  const [draggedDealId, setDraggedDealId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<DealStage | null>(null);

  // Edit deal amount modal/state
  const [editingDeal, setEditingDeal] = useState<Deal | null>(null);
  const [editValue, setEditValue] = useState<number>(0);
  const [editTitle, setEditTitle] = useState<string>('');

  const filteredDeals = deals.filter(d => 
    d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.owner.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPipelineValue = filteredDeals.reduce((sum, d) => sum + d.value, 0);

  const handleDragStart = (e: React.DragEvent, dealId: string) => {
    e.dataTransfer.setData('text/plain', dealId);
    e.dataTransfer.effectAllowed = 'move';
    setDraggedDealId(dealId);
  };

  const handleDragEnd = () => {
    setDraggedDealId(null);
    setDragOverStage(null);
  };

  const handleDragOver = (e: React.DragEvent, stage: DealStage) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverStage !== stage) {
      setDragOverStage(stage);
    }
  };

  const handleDragLeave = (e: React.DragEvent, stage: DealStage) => {
    const relatedTarget = e.relatedTarget as HTMLElement | null;
    if (!relatedTarget || !e.currentTarget.contains(relatedTarget)) {
      if (dragOverStage === stage) {
        setDragOverStage(null);
      }
    }
  };

  const handleDrop = (e: React.DragEvent, stage: DealStage) => {
    e.preventDefault();
    const dealId = e.dataTransfer.getData('text/plain') || draggedDealId;
    if (dealId) {
      updateDealStage(dealId, stage);
    }
    setDraggedDealId(null);
    setDragOverStage(null);
  };

  const handleStartEditDeal = (deal: Deal) => {
    setEditingDeal(deal);
    setEditValue(deal.value);
    setEditTitle(deal.title);
  };

  const handleSaveEditDeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDeal) return;

    updateDeal(editingDeal.id, {
      title: editTitle.trim() || editingDeal.title,
      value: Number(editValue) || 0
    });

    setEditingDeal(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">Sales Deals Pipeline</h1>
          <p className="text-sm text-[#6B7280]">
            Total Pipeline Volume: <strong className="text-[#2563EB]">${totalPipelineValue.toLocaleString()}</strong> across {filteredDeals.length} deals.
          </p>
        </div>

        <button
          onClick={onOpenCreateModal}
          className="btn-primary"
        >
          <Plus className="w-4 h-4" />
          <span>+ New Deal</span>
        </button>
      </div>

      {/* Edit Deal Modal */}
      {editingDeal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 border border-[#E5E7EB] shadow-2xl space-y-4 text-xs animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-[#2563EB]" />
                <h3 className="font-bold text-base text-[#111827]">Edit Deal Amount & Title</h3>
              </div>
              <button onClick={() => setEditingDeal(null)} className="p-1 rounded text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditDeal} className="space-y-3">
              <div>
                <label className="block text-[#374151] font-semibold mb-1">Deal Title</label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="input-base w-full"
                />
              </div>

              <div>
                <label className="block text-[#374151] font-semibold mb-1">Deal Amount ($ USD)</label>
                <input
                  type="number"
                  required
                  min={0}
                  value={editValue}
                  onChange={(e) => setEditValue(Number(e.target.value))}
                  className="input-base w-full font-bold text-sm text-[#111827]"
                />
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-[#E5E7EB]">
                <button
                  type="button"
                  onClick={() => setEditingDeal(null)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary flex-1"
                >
                  Save Amount
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Kanban Columns */}
      <div className="flex gap-6 overflow-x-auto pb-6 min-h-[580px]">
        {stages.map((stg, stgIdx) => {
          const columnDeals = filteredDeals.filter(d => d.stage === stg);
          const columnTotal = columnDeals.reduce((sum, d) => sum + d.value, 0);
          const isTarget = dragOverStage === stg;

          return (
            <div 
              key={stg} 
              onDragOver={(e) => handleDragOver(e, stg)}
              onDragLeave={(e) => handleDragLeave(e, stg)}
              onDrop={(e) => handleDrop(e, stg)}
              className={`w-80 shrink-0 flex flex-col rounded-2xl border p-4 space-y-4 transition-all duration-200 ${
                isTarget 
                  ? 'bg-[#EFF6FF] border-[#2563EB] ring-2 ring-[#2563EB]/20 shadow-md scale-[1.01]' 
                  : 'bg-[#F8FAFC] border-[#E5E7EB]'
              }`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    stg === 'Won' ? 'bg-[#22C55E]' : stg === 'Negotiation' ? 'bg-[#7C3AED]' : 'bg-[#2563EB]'
                  }`} />
                  <h3 className="font-bold text-sm text-[#111827]">{stg}</h3>
                  <span className="px-2 py-0.5 rounded-full bg-white text-xs font-bold text-[#6B7280] border border-[#E5E7EB]">
                    {columnDeals.length}
                  </span>
                </div>
                <span className="text-xs font-bold text-[#2563EB] bg-white px-2 py-1 rounded-lg border border-[#E5E7EB]">
                  ${columnTotal.toLocaleString()}
                </span>
              </div>

              {/* Cards List */}
              <div className="flex-1 space-y-3 overflow-y-auto max-h-[650px] pr-1">
                {columnDeals.length === 0 ? (
                  <div className={`p-8 text-center text-xs italic border border-dashed rounded-2xl transition-colors ${
                    isTarget ? 'border-[#2563EB] text-[#2563EB] font-medium bg-white/60' : 'border-[#E5E7EB] text-[#9CA3AF]'
                  }`}>
                    {isTarget ? 'Drop deal here' : `No active deals in ${stg}`}
                  </div>
                ) : (
                  columnDeals.map(deal => {
                    const isBeingDragged = draggedDealId === deal.id;

                    return (
                      <div 
                        key={deal.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, deal.id)}
                        onDragEnd={handleDragEnd}
                        className={`card-base p-4 space-y-3 relative group cursor-grab active:cursor-grabbing select-none transition-all duration-150 hover:border-[#2563EB]/40 shadow-xs hover:shadow-md ${
                          isBeingDragged ? 'opacity-40 scale-95 border-dashed border-[#2563EB]' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-1.5 min-w-0">
                            <GripVertical className="w-4 h-4 text-[#9CA3AF] shrink-0 mt-0.5 opacity-40 group-hover:opacity-100 transition-opacity" />
                            <div className="min-w-0">
                              <h4 className="font-bold text-sm text-[#111827] leading-snug truncate">{deal.title}</h4>
                              <p className="text-xs text-[#6B7280] font-medium mt-0.5 truncate">{deal.company}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                            <button
                              onClick={() => handleStartEditDeal(deal)}
                              className="p-1 text-[#6B7280] hover:text-[#2563EB]"
                              title="Edit Deal Amount"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => deleteDeal(deal.id)}
                              className="p-1 text-[#9CA3AF] hover:text-[#EF4444]"
                              title="Delete Deal"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Deal Amount Badge */}
                        <div className="flex items-center justify-between text-xs pt-1 bg-[#F8FAFC] p-2 rounded-xl border border-[#E5E7EB]">
                          <div>
                            <span className="text-[10px] text-[#6B7280] block font-semibold">Deal Amount:</span>
                            <span className="text-base font-extrabold text-[#111827]">
                              ${deal.value.toLocaleString()}
                            </span>
                          </div>
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB]">
                            {deal.probability}% Win
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs text-[#6B7280] pt-1">
                          <span>Owner: {deal.owner}</span>
                          <span>Est: {deal.expectedClose}</span>
                        </div>

                        {/* Move Controls */}
                        <div className="flex items-center justify-between pt-2 border-t border-[#E5E7EB]">
                          <button
                            disabled={stgIdx === 0}
                            onClick={() => updateDealStage(deal.id, stages[stgIdx - 1])}
                            className="btn-secondary h-8 px-2.5 text-xs disabled:opacity-30"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                            <span>Back</span>
                          </button>

                          <button
                            disabled={stgIdx === stages.length - 1}
                            onClick={() => updateDealStage(deal.id, stages[stgIdx + 1])}
                            className="btn-primary h-8 px-2.5 text-xs disabled:opacity-30"
                          >
                            <span>Next</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

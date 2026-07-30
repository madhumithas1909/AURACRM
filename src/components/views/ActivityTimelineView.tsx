import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';

export const ActivityTimelineView: React.FC = () => {
  const { activities } = useCRM();
  const [filterType, setFilterType] = useState<string>('All');

  const filteredActivities = activities.filter(act => 
    filterType === 'All' || act.type === filterType
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">Activity Timeline</h1>
          <p className="text-sm text-[#6B7280]">Audit trail of lead events, deal updates, and AI actions.</p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          {['All', 'ai_action', 'deal_stage_changed', 'email_sent', 'meeting_scheduled'].map(t => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded-full font-medium transition-all ${
                filterType === t 
                  ? 'bg-[#2563EB] text-white' 
                  : 'bg-white border border-[#E5E7EB] text-[#374151] hover:bg-[#F3F4F6]'
              }`}
            >
              {t.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Card Container */}
      <div className="card-base p-8">
        <div className="relative border-l-2 border-[#E5E7EB] ml-4 space-y-8">
          {filteredActivities.length === 0 ? (
            <p className="text-xs text-[#6B7280] pl-6">No activities match your current filter.</p>
          ) : (
            filteredActivities.map(act => (
              <div key={act.id} className="relative pl-8">
                {/* Blue Circle Marker per Spec */}
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#2563EB] border-2 border-white shadow-xs" />

                <div className="card-base p-4 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#111827] text-sm">{act.user}</span>
                    <span className="text-xs text-[#6B7280]">{act.timestamp}</span>
                  </div>
                  <p className="text-sm font-medium text-[#111827] leading-relaxed">{act.description}</p>
                  {act.target && (
                    <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB]">
                      Target: {act.target}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

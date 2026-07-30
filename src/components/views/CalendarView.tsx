import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { 
  Calendar as CalendarIcon, Plus, Clock, Users, 
  Video, Trash2 
} from 'lucide-react';

interface CalendarViewProps {
  onOpenCreateModal: () => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ onOpenCreateModal }) => {
  const { calendarEvents, deleteCalendarEvent } = useCRM();
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">Calendar & Schedule</h1>
          <p className="text-sm text-[#6B7280]">Client demos, proposal reviews, and team strategy syncs.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-[#F8FAFC] p-1 rounded-xl border border-[#E5E7EB] flex items-center text-xs">
            {(['month', 'week', 'day'] as const).map(m => (
              <button
                key={m}
                onClick={() => setViewMode(m)}
                className={`px-3 py-1.5 rounded-lg font-semibold capitalize transition-all ${
                  viewMode === m ? 'bg-[#2563EB] text-white shadow-xs' : 'text-[#6B7280]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <button
            onClick={onOpenCreateModal}
            className="btn-primary"
          >
            <Plus className="w-4 h-4" />
            <span>+ Schedule Meeting</span>
          </button>
        </div>
      </div>

      {/* Calendar Grid & Sync */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scheduled Meetings Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-[#111827] flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-[#2563EB]" />
              <span>Upcoming Client Events ({calendarEvents.length})</span>
            </h3>
          </div>

          <div className="space-y-3">
            {calendarEvents.length === 0 ? (
              <div className="card-base text-center py-12 text-[#6B7280]">
                No meetings scheduled.
              </div>
            ) : (
              calendarEvents.map(evt => (
                <div 
                  key={evt.id}
                  className="card-base flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB]">
                        {evt.type}
                      </span>
                      <h4 className="font-bold text-sm text-[#111827]">{evt.title}</h4>
                    </div>

                    <p className="text-xs text-[#6B7280]">Client: <strong className="text-[#111827]">{evt.client}</strong></p>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B7280] pt-1">
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#2563EB]" /> {evt.date} ({evt.time})</span>
                      <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-[#6B7280]" /> {evt.attendees.join(', ')}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {evt.locationOrLink && (
                      <a
                        href={evt.locationOrLink}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary h-9 text-xs"
                      >
                        <Video className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>Join Call</span>
                      </a>
                    )}
                    <button
                      onClick={() => deleteCalendarEvent(evt.id)}
                      className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#F3F4F6]"
                      title="Cancel Event"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* AI Sync Banner */}
        <div className="card-ai space-y-4">
          <div className="flex items-center gap-2 text-[#7C3AED] font-bold text-sm">
            <Video className="w-4 h-4" />
            <span>Google Workspace Sync</span>
          </div>
          <p className="text-xs text-[#374151] leading-relaxed">
            Calendar is synchronized with Google Calendar and Zoom.
          </p>
          <div className="p-3 rounded-xl bg-white border border-[#7C3AED]/20 text-xs space-y-1">
            <p className="font-bold text-[#7C3AED]">🤖 AI Notes & Transcripts</p>
            <p className="text-[#6B7280]">Automatically parses action items and updates lead scores post-call.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { Plus, Trash2, Check, User, Calendar } from 'lucide-react';

interface TasksViewProps {
  onOpenCreateModal: () => void;
}

export const TasksView: React.FC<TasksViewProps> = ({ onOpenCreateModal }) => {
  const { tasks, toggleTaskComplete, deleteTask, searchQuery } = useCRM();
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'pending' | 'completed' | 'all'>('pending');

  const filteredTasks = tasks.filter(task => {
    const matchesQuery = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.assignee.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
    const matchesStatus = statusFilter === 'all' ? true : statusFilter === 'completed' ? task.completed : !task.completed;

    return matchesQuery && matchesPriority && matchesStatus;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">Tasks & Action Items</h1>
          <p className="text-sm text-[#6B7280]">Client call logs, follow-up reminders, and demo queues.</p>
        </div>

        <button
          onClick={onOpenCreateModal}
          className="btn-primary"
        >
          <Plus className="w-4 h-4" />
          <span>+ New Task</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="card-base p-4 flex flex-wrap items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStatusFilter('pending')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              statusFilter === 'pending' ? 'bg-[#2563EB] text-white' : 'bg-[#F8FAFC] text-[#374151] hover:bg-[#F3F4F6]'
            }`}
          >
            Pending ({tasks.filter(t => !t.completed).length})
          </button>
          <button
            onClick={() => setStatusFilter('completed')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              statusFilter === 'completed' ? 'bg-[#2563EB] text-white' : 'bg-[#F8FAFC] text-[#374151] hover:bg-[#F3F4F6]'
            }`}
          >
            Completed ({tasks.filter(t => t.completed).length})
          </button>
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              statusFilter === 'all' ? 'bg-[#2563EB] text-white' : 'bg-[#F8FAFC] text-[#374151] hover:bg-[#F3F4F6]'
            }`}
          >
            All Tasks
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#6B7280]">
          <span className="font-semibold text-[#111827]">Priority:</span>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="input-base !h-9 text-xs"
          >
            <option value="All">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="card-base text-center py-12 text-[#6B7280]">
            No tasks match your filter criteria.
          </div>
        ) : (
          filteredTasks.map(task => (
            <div 
              key={task.id}
              className={`card-base p-4 flex items-center justify-between gap-4 transition-all ${
                task.completed ? 'opacity-60 bg-[#F8FAFC]' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleTaskComplete(task.id)}
                  className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-colors ${
                    task.completed 
                      ? 'bg-[#22C55E] border-[#22C55E] text-white' 
                      : 'border-[#E5E7EB] bg-white hover:border-[#2563EB]'
                  }`}
                >
                  {task.completed && <Check className="w-4 h-4" />}
                </button>

                <div>
                  <h4 className={`font-semibold text-sm text-[#111827] ${task.completed ? 'line-through text-[#9CA3AF]' : ''}`}>
                    {task.title}
                  </h4>
                  <div className="flex items-center gap-4 text-xs text-[#6B7280] mt-1">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#9CA3AF]" /> Due: {task.dueDate}</span>
                    <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-[#9CA3AF]" /> Assignee: {task.assignee}</span>
                    {task.leadName && <span className="text-[#2563EB] font-medium">Lead: {task.leadName}</span>}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                  task.priority === 'High' ? 'bg-rose-50 text-[#EF4444]' : 'bg-[#EFF6FF] text-[#2563EB]'
                }`}>
                  {task.priority}
                </span>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#F3F4F6]"
                  title="Delete Task"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

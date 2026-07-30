import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { 
  Search, Bell, Sparkles, Plus, X, UserPlus, 
  DollarSign, CheckSquare, Building2, ChevronDown, Menu, LogOut, Camera
} from 'lucide-react';

interface HeaderProps {
  onOpenQuickCreate: (type: 'lead' | 'deal' | 'task' | 'contact' | 'company') => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenQuickCreate }) => {
  const { 
    searchQuery, setSearchQuery, notifications, markNotificationRead, 
    clearAllNotifications, setIsAiDrawerOpen, activeTab, currentUser,
    setActiveTab, isMobileMenuOpen, setIsMobileMenuOpen, logout
  } = useCRM();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showQuickMenu, setShowQuickMenu] = useState(false);
  const [showWorkspaceMenu, setShowWorkspaceMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="bg-[#F4F5F7] px-4 sm:px-8 py-3.5 shrink-0 sticky top-0 z-20 border-b border-[#E4E4E7]/60">
      <div className="max-w-[1600px] mx-auto w-full flex items-center justify-between gap-3">
        {/* Left: Hamburger button + Title & Greeting Header */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 -ml-1 rounded-xl bg-white border border-[#E4E4E7] text-[#18181B] hover:bg-[#F4F4F5] transition-colors shrink-0 shadow-2xs"
            aria-label="Toggle navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex flex-col justify-center truncate">
            <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold text-[#18181B] tracking-tight leading-tight truncate">
              Welcome back, {currentUser.name.split(' ')[0]}
            </h2>
            <p className="text-[11px] sm:text-xs text-[#71717A] font-medium mt-0.5 hidden sm:block truncate">
              Here are today's stats and AI recommendations from your sales pipeline!
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Search Bar Pill */}
          <div className="relative w-[130px] sm:w-[220px] md:w-[260px]">
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="w-full h-9 sm:h-10 pl-8 sm:pl-9 pr-7 sm:pr-8 text-xs font-medium rounded-full border border-[#E4E4E7] bg-white text-[#18181B] placeholder-[#A1A1AA] focus:outline-none focus:border-[#18181B] transition-all shadow-2xs"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-[#18181B]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* AI Assistant Button */}
          <button
            onClick={() => setIsAiDrawerOpen(true)}
            className="btn-ai !h-9 sm:!h-10 text-xs px-2.5 sm:px-3.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Copilot</span>
          </button>

          {/* Primary Action Button: Quick Add */}
          <div className="relative">
            <button
              onClick={() => setShowQuickMenu(!showQuickMenu)}
              className="btn-primary !h-9 sm:!h-10 text-xs px-2.5 sm:px-3.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add Lead</span>
            </button>

            {showQuickMenu && (
              <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-[#E4E4E7] shadow-xl py-2 z-50 text-xs font-medium">
                <button
                  onClick={() => { onOpenQuickCreate('lead'); setShowQuickMenu(false); }}
                  className="w-full px-4 py-2.5 text-left hover:bg-[#F4F4F5] flex items-center gap-3 text-[#18181B]"
                >
                  <UserPlus className="w-4 h-4 text-[#2563EB]" />
                  <span>New Lead</span>
                </button>
                <button
                  onClick={() => { onOpenQuickCreate('deal'); setShowQuickMenu(false); }}
                  className="w-full px-4 py-2.5 text-left hover:bg-[#F4F4F5] flex items-center gap-3 text-[#18181B]"
                >
                  <DollarSign className="w-4 h-4 text-[#22C55E]" />
                  <span>New Deal</span>
                </button>
                <button
                  onClick={() => { onOpenQuickCreate('contact'); setShowQuickMenu(false); }}
                  className="w-full px-4 py-2.5 text-left hover:bg-[#F4F4F5] flex items-center gap-3 text-[#18181B]"
                >
                  <Building2 className="w-4 h-4 text-[#7C3AED]" />
                  <span>New Contact</span>
                </button>
                <button
                  onClick={() => { onOpenQuickCreate('task'); setShowQuickMenu(false); }}
                  className="w-full px-4 py-2.5 text-left hover:bg-[#F4F4F5] flex items-center gap-3 text-[#18181B]"
                >
                  <CheckSquare className="w-4 h-4 text-[#F59E0B]" />
                  <span>New Task</span>
                </button>
              </div>
            )}
          </div>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#E4E4E7] bg-white text-[#18181B] hover:bg-[#F4F4F5] flex items-center justify-center relative transition-colors shadow-2xs"
            >
              <Bell className="w-4 h-4 text-[#52525B]" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-[#EF4444] rounded-full" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white border border-[#E4E4E7] shadow-xl z-50 p-4">
                <div className="flex items-center justify-between pb-3 mb-2 border-b border-[#E4E4E7]">
                  <h4 className="text-xs font-bold text-[#18181B]">Notifications</h4>
                  <button
                    onClick={clearAllNotifications}
                    className="text-[11px] text-[#2563EB] hover:underline font-semibold"
                  >
                    Clear all
                  </button>
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-[#71717A] text-center py-4">No new notifications.</p>
                  ) : (
                    notifications.map(n => (
                      <div
                        key={n.id}
                        onClick={() => markNotificationRead(n.id)}
                        className={`p-3 rounded-xl text-xs cursor-pointer transition-colors ${
                          n.read 
                            ? 'bg-[#F4F4F5] text-[#71717A]' 
                            : 'bg-[#EFF6FF] text-[#18181B] border-l-2 border-[#2563EB]'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold text-xs mb-1">
                          <span>{n.title}</span>
                          <span className="text-[10px] text-[#A1A1AA]">{n.timestamp}</span>
                        </div>
                        <p className="text-[11px] text-[#52525B] leading-relaxed">{n.description}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Profile Avatar Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowWorkspaceMenu(!showWorkspaceMenu)}
              className="h-9 sm:h-10 px-2.5 sm:px-3 rounded-full border border-[#E4E4E7] bg-white hover:bg-[#F4F4F5] flex items-center gap-2 text-xs font-semibold text-[#18181B] transition-colors shadow-2xs"
            >
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name} 
                className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover"
              />
              <span className="hidden lg:inline">{currentUser.name}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#A1A1AA]" />
            </button>

            {showWorkspaceMenu && (
              <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-[#E4E4E7] shadow-xl py-2 z-50 text-xs">
                <div className="px-4 py-2 border-b border-[#E4E4E7]">
                  <p className="font-bold text-[#18181B]">{currentUser.name}</p>
                  <p className="text-[#71717A] text-[11px] truncate">{currentUser.email}</p>
                </div>
                <button
                  onClick={() => { setActiveTab('profile'); setShowWorkspaceMenu(false); }}
                  className="w-full px-4 py-2 text-left hover:bg-[#F4F4F5] text-[#18181B] font-medium flex items-center gap-2"
                >
                  <Camera className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Change Profile Picture</span>
                </button>
                <button
                  onClick={() => { setActiveTab('profile'); setShowWorkspaceMenu(false); }}
                  className="w-full px-4 py-2 text-left hover:bg-[#F4F4F5] text-[#18181B] font-medium"
                >
                  Profile Settings
                </button>
                <button
                  onClick={() => { setActiveTab('copilot'); setShowWorkspaceMenu(false); }}
                  className="w-full px-4 py-2 text-left hover:bg-[#F4F4F5] text-[#7C3AED] font-medium"
                >
                  AI Preferences
                </button>
                <div className="pt-1 mt-1 border-t border-[#E4E4E7]">
                  <button
                    onClick={() => { logout(); setShowWorkspaceMenu(false); }}
                    className="w-full px-4 py-2 text-left hover:bg-rose-50 text-rose-600 font-bold flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};


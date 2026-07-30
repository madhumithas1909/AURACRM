import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { 
  RotateCcw, Moon, Sun, CheckCircle, User, Shield, Bell, Save, 
  Upload, Camera, Image as ImageIcon, LogOut, Check
} from 'lucide-react';

export const ProfileView: React.FC = () => {
  const { 
    currentUser, updateUserProfile, darkMode, setDarkMode, 
    resetToDefaultData, logout 
  } = useCRM();

  const [name, setName] = useState(currentUser.name);
  const [title, setTitle] = useState(currentUser.title);
  const [email, setEmail] = useState(currentUser.email);
  const [avatar, setAvatar] = useState(currentUser.avatar);

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [dealAlerts, setDealAlerts] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const presetAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setAvatar(reader.result);
          setToastMessage("✓ Avatar uploaded! Click 'Save Changes' to apply.");
          setTimeout(() => setToastMessage(null), 3000);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name,
      title,
      email,
      avatar
    });
    setToastMessage("✓ Profile information and profile picture updated successfully!");
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      {/* Toast banner */}
      {toastMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#18181B] tracking-tight">User Profile & Account Settings</h1>
          <p className="text-xs text-[#71717A] font-medium mt-0.5">
            Manage your personal profile details, change profile picture, security controls, and logout.
          </p>
        </div>

        <button
          onClick={logout}
          className="px-4 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-bold text-xs flex items-center gap-2 hover:bg-rose-100 transition-colors shadow-2xs"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out / Logout</span>
        </button>
      </div>

      {/* User Overview & Profile Picture Card */}
      <div className="card-base space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-[#E4E4E7]">
          {/* Avatar Preview with Hover Overlay */}
          <div className="flex items-center gap-5">
            <div className="relative group">
              <img
                src={avatar}
                alt={currentUser.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-[#2563EB] shadow-md transition-all group-hover:brightness-90"
              />
              <label className="absolute inset-0 rounded-full bg-slate-900/40 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white cursor-pointer transition-opacity">
                <Camera className="w-5 h-5 mb-0.5" />
                <span className="text-[9px] font-bold">Change</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-[#18181B]">{name || currentUser.name}</h3>
              <p className="text-xs text-[#2563EB] font-bold">{title || currentUser.title}</p>
              <p className="text-xs text-[#71717A]">{email || currentUser.email}</p>
            </div>
          </div>

          <span className="px-3.5 py-1 rounded-full text-xs font-extrabold bg-[#18181B] text-white">
            {currentUser.role}
          </span>
        </div>

        {/* Change Profile Picture Section */}
        <div className="space-y-3 bg-[#F8FAFC] p-4 sm:p-5 rounded-2xl border border-[#E4E4E7]">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-bold text-[#18181B] flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4 text-[#2563EB]" />
              <span>Change Profile Picture / Avatar</span>
            </label>
            <span className="text-[11px] text-[#71717A]">Choose preset, paste URL, or upload photo</span>
          </div>

          {/* Preset Avatars Selection */}
          <div className="space-y-1.5">
            <p className="text-[11px] text-[#71717A] font-semibold">Select from preset portraits:</p>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {presetAvatars.map((url, i) => {
                const isSelected = avatar === url;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setAvatar(url)}
                    className={`relative shrink-0 rounded-full transition-all ${
                      isSelected ? 'ring-3 ring-[#2563EB] scale-105 shadow-sm' : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={url}
                      alt="Preset avatar"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    {isSelected && (
                      <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#2563EB] text-white rounded-full flex items-center justify-center text-[9px]">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Avatar URL & Local Upload Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2">
            <input
              type="url"
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
              placeholder="https://images.unsplash.com/photo-..."
              className="flex-1 h-10 px-3 text-xs rounded-xl border border-[#E4E4E7] bg-white text-[#18181B] focus:outline-none focus:border-[#2563EB]"
            />

            <label className="btn-secondary h-10 px-4 text-xs cursor-pointer flex items-center justify-center gap-2 shrink-0">
              <Upload className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Upload Photo File</span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>
        </div>

        {/* Profile Edit Form */}
        <form onSubmit={handleSaveProfile} className="space-y-4 text-xs pt-2">
          <div className="flex items-center gap-2 font-bold text-[#18181B] text-sm">
            <User className="w-4 h-4" />
            <span>Edit Profile Details</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-[#374151] mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E4E4E7] bg-white text-[#18181B] font-medium focus:outline-none focus:border-[#18181B]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#374151] mb-1">Job Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E4E4E7] bg-white text-[#18181B] font-medium focus:outline-none focus:border-[#18181B]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#374151] mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E4E4E7] bg-white text-[#18181B] font-medium focus:outline-none focus:border-[#18181B]"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#2563EB] text-white font-bold text-xs flex items-center gap-2 hover:bg-[#1D4ED8] transition-colors shadow-md"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>

      {/* Notifications & Preferences */}
      <div className="card-base space-y-4">
        <div className="flex items-center gap-2 font-bold text-[#18181B] text-sm pb-2 border-b border-[#E4E4E7]">
          <Bell className="w-4 h-4 text-[#18181B]" />
          <span>Notification Preferences</span>
        </div>

        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7]">
            <div>
              <p className="font-bold text-[#18181B]">Email Daily Digest</p>
              <p className="text-[#71717A]">Receive daily summary of pending tasks and deal updates</p>
            </div>
            <button
              type="button"
              onClick={() => setEmailNotifications(!emailNotifications)}
              className={`w-11 h-6 rounded-full transition-colors p-1 relative ${emailNotifications ? 'bg-[#18181B]' : 'bg-[#D4D4D8]'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${emailNotifications ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7]">
            <div>
              <p className="font-bold text-[#18181B]">Real-Time Deal Stage Alerts</p>
              <p className="text-[#71717A]">Get instant notifications when pipeline deals move stages</p>
            </div>
            <button
              type="button"
              onClick={() => setDealAlerts(!dealAlerts)}
              className={`w-11 h-6 rounded-full transition-colors p-1 relative ${dealAlerts ? 'bg-[#18181B]' : 'bg-[#D4D4D8]'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${dealAlerts ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Theme & Demo Controls */}
      <div className="card-base space-y-4">
        <div className="flex items-center gap-2 font-bold text-[#18181B] text-sm pb-2 border-b border-[#E4E4E7]">
          <Shield className="w-4 h-4 text-[#18181B]" />
          <span>System & Workspace Controls</span>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] text-xs">
          <div>
            <p className="font-bold text-[#18181B]">Interface Theme Mode</p>
            <p className="text-[#71717A]">Toggle clean light mode or high-contrast dark theme</p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 rounded-xl bg-[#18181B] text-white font-bold text-xs flex items-center gap-2 hover:bg-[#27272A] transition-colors shadow-2xs"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span>{darkMode ? 'Light Theme' : 'Dark Theme'}</span>
          </button>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs">
          <div>
            <p className="font-bold text-[#EF4444]">Reset Sample Data</p>
            <p className="text-[#EF4444]/80">Restore clean default leads, deals, tasks, and activities</p>
          </div>
          <button
            onClick={() => {
              if (confirm("Reset all CRM data to initial demo state?")) {
                resetToDefaultData();
                setToastMessage("✓ CRM data successfully restored to default state!");
                setTimeout(() => setToastMessage(null), 3000);
              }
            }}
            className="px-4 py-2 rounded-xl bg-[#EF4444] text-white font-bold flex items-center gap-2 hover:bg-rose-700 transition-colors shadow-2xs"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo</span>
          </button>
        </div>
      </div>
    </div>
  );
};

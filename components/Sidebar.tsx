
import React from 'react';
import { TranslationStrings, Theme } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  onLogout: () => void;
  t: TranslationStrings;
  theme: Theme;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout, t, theme }) => {
  const menuItems = [
    { id: 'dashboard', label: t.dashboard, icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M3 13h1v7c0 1.103.897 2 2 2h12c1.103 0 2-.897 2-2v-7h1a1 1 0 00.707-1.707l-9-9a.999.999 0 00-1.414 0l-9 9A1 1 0 003 13zm7 7v-5h4v5h-4zm2-15.586l6 6V15h-1v-7a1 1 0 00-1-1H6a1 1 0 00-1 1v7H4V10.414l6-6z"/></svg>
    )},
    { id: 'athletes', label: t.athletes, icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a5 5 0 105 5 5 5 0 00-5-5zm0 8a3 3 0 113-3 3 3 0 01-3 3zm9 11v-1a7 7 0 00-7-7h-4a7 7 0 00-7 7v1h2v-1a5 5 0 015-5h4a5 5 0 015 5v1z"/></svg>
    )},
    { id: 'sports', label: t.sports, icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm0 16H5V5h14v14zM7 10h2v7H7zm4-3h2v10h-2zm4 6h2v4h-2z"/></svg>
    )},
  ];

  return (
    <aside className="w-[280px] hidden md:flex flex-col bg-white dark:bg-[#111C44] border-r border-[#E0E5F2] dark:border-white/5 transition-colors duration-300">
      <div className="p-10 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#4318FF] rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-200 dark:shadow-none">P</div>
          <span className="text-2xl font-black text-[#1B254B] dark:text-white tracking-tight uppercase">ProSport</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="w-full flex items-center justify-between relative group rounded-2xl overflow-hidden"
            >
              <div className={`flex items-center gap-4 px-6 py-4 w-full transition-all duration-200 ${isActive ? 'bg-[#F4F7FE] dark:bg-[#1B254B]' : 'hover:bg-gray-50 dark:hover:bg-white/5'}`}>
                <span className={`transition-colors ${isActive ? 'text-[#4318FF]' : 'text-[#A3AED0] group-hover:text-[#1B254B] dark:group-hover:text-white'}`}>
                    {item.icon}
                </span>
                <span className={`text-base font-bold transition-colors ${isActive ? 'text-[#1B254B] dark:text-white' : 'text-[#A3AED0] group-hover:text-[#1B254B] dark:group-hover:text-white'}`}>
                    {item.label}
                </span>
              </div>
              {isActive && (
                <div className="w-1.5 h-8 bg-[#4318FF] rounded-l-full absolute right-0"></div>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-8">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
          {t.logout}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

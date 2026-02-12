
import React from 'react';
import { User, TranslationStrings, Theme, Language } from '../types';

interface HeaderProps {
  user: User;
  theme: Theme;
  toggleTheme: () => void;
  language: Language;
  toggleLanguage: () => void;
  t: TranslationStrings;
}

const Header: React.FC<HeaderProps> = ({ user, theme, toggleTheme, language, toggleLanguage, t }) => {
  return (
    <header className="px-8 pt-10 pb-6 flex items-center justify-between sticky top-0 z-10 bg-[#F4F7FE]/90 dark:bg-[#0B1437]/90 backdrop-blur-xl transition-colors duration-300">
      <div className="flex flex-col">
        <p className="text-sm font-bold text-[#707EAE] dark:text-[#A3AED0] tracking-wide">Pages / {t.dashboard}</p>
        <h2 className="text-3xl font-extrabold text-[#1B254B] dark:text-white mt-1">
          {t.welcome}, {user.username}
        </h2>
      </div>

      <div className="flex items-center gap-3 bg-white dark:bg-[#111C44] p-2.5 rounded-full shadow-main border border-transparent dark:border-white/5 transition-colors">
        <button 
          onClick={toggleLanguage}
          className="w-10 h-10 flex items-center justify-center text-xs font-black text-[#1B254B] dark:text-white hover:bg-[#F4F7FE] dark:hover:bg-[#1B254B] rounded-full transition-all"
        >
          {language.toUpperCase()}
        </button>
        
        <button 
          onClick={toggleTheme}
          title="Basculez le thème"
          className="w-10 h-10 flex items-center justify-center text-[#A3AED0] hover:text-[#4318FF] dark:hover:text-white transition-all bg-transparent rounded-full"
        >
          {theme === 'light' ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
          ) : (
            <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 7V3h2v4h-2zm0 14v-4h2v4h-2zm10-8h-4v-2h4v2zM7 13H3v-2h4v2zm12-4l-2.828-2.828 1.414-1.414L20.414 7.586 19 9zM7 21l-2.828-2.828 1.414-1.414L7 18.172 5.586 19.586 7 21z"/></svg>
          )}
        </button>

        <div className="w-[1px] h-6 bg-[#E0E5F2] dark:bg-white/10 mx-1"></div>

        <div className="flex items-center gap-3 pl-1 pr-1 group cursor-pointer">
          <div className="w-10 h-10 rounded-full border-2 border-transparent group-hover:border-[#4318FF] transition-all overflow-hidden bg-[#F4F7FE] dark:bg-[#1B254B]">
             <img 
               src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`} 
               alt="User" 
               className="w-full h-full object-cover"
             />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

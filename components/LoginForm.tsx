
import React, { useState } from 'react';
import { User, Language, Theme } from '../types';
import { INITIAL_USERS, TRANSLATIONS } from '../constants';

interface LoginFormProps {
  onLogin: (user: User) => void;
  theme: Theme;
  language: Language;
  toggleLanguage: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin, theme, language, toggleLanguage }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const t = TRANSLATIONS[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = INITIAL_USERS.find(u => u.username === username && u.password === password);
    if (user) {
      onLogin(user);
    } else {
      setError(t.invalidLogin);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full px-4 bg-[#F4F7FE] dark:bg-[#0B1437] transition-colors duration-300">
      <div className="w-full max-w-[480px] bg-white dark:bg-[#111C44] p-12 rounded-[40px] border border-[#E0E5F2] dark:border-white/10 shadow-main">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-[#4318FF] rounded-3xl flex items-center justify-center text-white text-3xl font-black mx-auto mb-8 shadow-2xl shadow-indigo-200 dark:shadow-none">P</div>
          <h1 className="text-4xl font-black text-[#1B254B] dark:text-white mb-3 tracking-tight">{t.login}</h1>
          <p className="text-[#A3AED0] font-bold">Bienvenue sur votre plateforme ProSport</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="text-xs font-black uppercase tracking-widest text-[#1B254B] dark:text-white ml-1 mb-3 block">{t.username}</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-6 py-5 rounded-[22px] border-2 border-[#E0E5F2] dark:border-white/5 bg-transparent dark:text-white focus:border-[#4318FF] focus:ring-4 focus:ring-indigo-100 dark:focus:ring-indigo-900/20 outline-none transition-all font-bold placeholder-[#A3AED0]"
              placeholder="Ex: John Doe"
              required
            />
          </div>
          <div>
            <label className="text-xs font-black uppercase tracking-widest text-[#1B254B] dark:text-white ml-1 mb-3 block">{t.password}</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-6 py-5 rounded-[22px] border-2 border-[#E0E5F2] dark:border-white/5 bg-transparent dark:text-white focus:border-[#4318FF] focus:ring-4 focus:ring-indigo-100 dark:focus:ring-indigo-900/20 outline-none transition-all font-bold placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 py-4 rounded-2xl border border-red-100 dark:border-red-900/30">
              <p className="text-red-500 text-sm font-black text-center uppercase tracking-wider">{error}</p>
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-[#4318FF] hover:bg-[#3311db] text-white font-black py-5 rounded-[22px] shadow-2xl shadow-indigo-100 dark:shadow-none transition-all transform active:scale-[0.98] text-lg"
          >
            Se connecter
          </button>
        </form>

        <div className="mt-10 pt-10 border-t border-[#E0E5F2] dark:border-white/5 flex flex-col items-center gap-6">
          <button onClick={toggleLanguage} className="text-sm font-black text-[#4318FF] hover:underline uppercase tracking-widest">
            {language === 'en' ? 'Passer au Français' : 'Switch to English'}
          </button>
          <div className="p-4 bg-[#F4F7FE] dark:bg-[#1B254B] rounded-2xl w-full">
            <p className="text-[10px] text-[#A3AED0] font-black text-center uppercase tracking-[0.2em] mb-2">Comptes démo</p>
            <p className="text-xs text-[#1B254B] dark:text-white font-bold text-center">
              John Doe / password123 (Admin)<br/>
              Jane Smith / password456 (User)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;

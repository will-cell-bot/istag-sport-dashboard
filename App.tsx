
import React, { useState, useEffect, useMemo } from 'react';
import { User, Athlete, Language, Theme, Sport, Speciality, Level } from './types';
import { INITIAL_USERS, INITIAL_ATHLETES, INITIAL_SPORTS, INITIAL_SPECIALITIES, INITIAL_LEVELS, TRANSLATIONS } from './constants';
import LoginForm from './components/LoginForm';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import AthleteList from './components/AthleteList';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [athletes, setAthletes] = useState<Athlete[]>(INITIAL_ATHLETES);
  const [sports] = useState<Sport[]>(INITIAL_SPORTS);
  const [specialities] = useState<Speciality[]>(INITIAL_SPECIALITIES);
  const [levels] = useState<Level[]>(INITIAL_LEVELS);
  const [theme, setTheme] = useState<Theme>('light');
  const [language, setLanguage] = useState<Language>('fr');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'athletes' | 'sports'>('dashboard');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.backgroundColor = '#0B1437';
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#F4F7FE';
    }
  }, [theme]);

  const t = useMemo(() => TRANSLATIONS[language], [language]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setTheme(user.defaultTheme as Theme);
    setLanguage(user.language.toLowerCase().includes('french') || user.language === 'French' ? 'fr' : 'en');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  const toggleLanguage = () => setLanguage(prev => prev === 'en' ? 'fr' : 'en');

  const deleteAthlete = (id: number) => setAthletes(prev => prev.filter(a => a.id !== id));
  const updateAthlete = (updated: Athlete) => setAthletes(prev => prev.map(a => a.id === updated.id ? updated : a));
  const addAthlete = (newAthlete: Omit<Athlete, 'id'>) => {
    const id = Math.max(...athletes.map(a => a.id), 0) + 1;
    setAthletes(prev => [...prev, { ...newAthlete, id }]);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#F4F7FE] dark:bg-[#0B1437] transition-colors duration-300">
        <LoginForm onLogin={handleLogin} theme={theme} language={language} toggleLanguage={toggleLanguage} />
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#F4F7FE] dark:bg-[#0B1437] transition-colors duration-300">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} t={t} theme={theme} />
      
      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        <Header user={currentUser} theme={theme} toggleTheme={toggleTheme} language={language} toggleLanguage={toggleLanguage} t={t} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-[1600px] mx-auto pb-10">
            {activeTab === 'dashboard' && (
              <DashboardView athletes={athletes} sports={sports} specialities={specialities} t={t} theme={theme} />
            )}
            {activeTab === 'athletes' && (
              <AthleteList athletes={athletes} sports={sports} specialities={specialities} levels={levels} onDelete={deleteAthlete} onUpdate={updateAthlete} onAdd={addAthlete} t={t} theme={theme} language={language} />
            )}
            {activeTab === 'sports' && (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
                  {sports.map(s => (
                    <div key={s.id} className="p-8 rounded-[30px] bg-white dark:bg-[#111C44] border border-[#E0E5F2] dark:border-white/10 shadow-main hover:border-[#4318FF] transition-all cursor-default">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-[#F4F7FE] dark:bg-[#1B254B] rounded-2xl flex items-center justify-center text-xl">⚽</div>
                        <h3 className="text-xl font-extrabold text-[#1B254B] dark:text-white">{s.name}</h3>
                      </div>
                      <p className="text-sm font-medium text-[#707EAE] dark:text-[#A3AED0] mb-6 leading-relaxed">{s.description}</p>
                      <div className="flex items-center justify-between">
                         <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${s.individual ? 'bg-purple-100 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400' : 'bg-[#4318FF]/10 text-[#4318FF] dark:bg-[#4318FF]/20 dark:text-[#4318FF]'}`}>
                          {s.individual ? 'Individuel' : 'Équipe'}
                        </span>
                        <svg className="w-6 h-6 text-[#A3AED0]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
                      </div>
                    </div>
                  ))}
               </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;

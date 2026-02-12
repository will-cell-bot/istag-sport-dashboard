
import React, { useState } from 'react';
import { Athlete, Sport, Speciality, Level, TranslationStrings, Theme, Language } from '../types';

interface AthleteListProps {
  athletes: Athlete[];
  sports: Sport[];
  specialities: Speciality[];
  levels: Level[];
  onDelete: (id: number) => void;
  onUpdate: (athlete: Athlete) => void;
  onAdd: (athlete: Omit<Athlete, 'id'>) => void;
  t: TranslationStrings;
  theme: Theme;
  language: Language;
}

const AthleteList: React.FC<AthleteListProps> = ({ athletes, sports, specialities, levels, onDelete, onUpdate, onAdd, t, theme, language }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAthlete, setEditingAthlete] = useState<Athlete | null>(null);

  const [formData, setFormData] = useState<Omit<Athlete, 'id'>>({
    name: '',
    gender: 'Male',
    age: 20,
    levelID: 1,
    specialityID: 1,
    enrolledsports: []
  });

  const filteredAthletes = athletes.filter(a => a.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleEdit = (a: Athlete) => {
    setEditingAthlete(a);
    setFormData({ ...a });
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    setEditingAthlete(null);
    setFormData({ name: '', gender: 'Male', age: 20, levelID: 1, specialityID: 1, enrolledsports: [] });
    setIsModalOpen(true);
  };

  const toggleSport = (sportId: number) => {
    setFormData(prev => {
      const isEnrolled = prev.enrolledsports.includes(sportId);
      if (isEnrolled) {
        return { ...prev, enrolledsports: prev.enrolledsports.filter(id => id !== sportId) };
      } else {
        return { ...prev, enrolledsports: [...prev.enrolledsports, sportId] };
      }
    });
  };

  const handleSave = () => {
    if (editingAthlete) onUpdate({ ...formData, id: editingAthlete.id });
    else onAdd(formData);
    setIsModalOpen(false);
  };

  const labelStyle = "text-[11px] font-black uppercase tracking-[0.15em] text-[#707EAE] dark:text-[#A3AED0] mb-3 block ml-1";
  const inputStyle = "w-full bg-[#F4F7FE] dark:bg-[#0B1437] border-2 border-transparent focus:border-[#4318FF] dark:focus:border-[#4318FF] rounded-2xl py-4 px-6 text-[#1B254B] dark:text-white font-bold outline-none transition-all placeholder-[#A3AED0] dark:placeholder-gray-600";

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row gap-5 items-center justify-between">
        <div className="relative w-full md:w-[450px] group">
          <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-[#4318FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
          <input
            type="text"
            placeholder={t.search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-16 pr-8 py-4 rounded-full bg-white dark:bg-[#111C44] border border-[#E0E5F2] dark:border-white/10 shadow-main focus:border-[#4318FF] outline-none text-[#1B254B] dark:text-white font-bold transition-all"
          />
        </div>
        <button 
          onClick={handleAddClick}
          className="w-full md:w-auto bg-[#4318FF] hover:bg-[#3311db] text-white px-10 py-4 rounded-2xl font-black shadow-lg shadow-indigo-100 dark:shadow-none transition-all active:scale-[0.96] flex items-center justify-center gap-3"
        >
          <span className="text-2xl leading-none font-light">+</span> {t.addAthlete}
        </button>
      </div>

      {/* Main Table Card */}
      <div className="bg-white dark:bg-[#111C44] rounded-[40px] shadow-main border border-[#E0E5F2] dark:border-white/10 overflow-hidden p-8 transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-3">
            <thead>
              <tr className="text-[11px] font-black uppercase tracking-[0.2em] text-[#A3AED0]">
                <th className="pb-4 pl-6">{t.name}</th>
                <th className="pb-4">{t.age}</th>
                <th className="pb-4">{t.gender}</th>
                <th className="pb-4">{t.specialities}</th>
                <th className="pb-4 text-right pr-6">{t.actions}</th>
              </tr>
            </thead>
            <tbody>
              {filteredAthletes.map(athlete => (
                <tr key={athlete.id} className="group bg-transparent hover:bg-[#F4F7FE] dark:hover:bg-[#1B254B] transition-all rounded-[24px]">
                  <td className="py-5 pl-6 first:rounded-l-[24px]">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-[#F4F7FE] dark:bg-[#0B1437] flex items-center justify-center font-black text-[#4318FF] text-lg">
                         {athlete.name.charAt(0)}
                      </div>
                      <span className="text-base font-extrabold text-[#1B254B] dark:text-white">{athlete.name}</span>
                    </div>
                  </td>
                  <td className="py-5 text-base font-bold text-[#707EAE] dark:text-gray-400">
                    {athlete.age} {language === 'fr' ? 'ans' : 'y.o'}
                  </td>
                  <td className="py-5">
                    <span className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${athlete.gender === 'Male' ? 'bg-[#E6FAF5] text-[#01B574] dark:bg-[#01B574]/10 dark:text-[#01B574]' : 'bg-[#FEEFEF] text-[#EE5D50] dark:bg-[#EE5D50]/10 dark:text-[#EE5D50]'}`}>
                      {athlete.gender === 'Male' ? t.male : t.female}
                    </span>
                  </td>
                  <td className="py-5 text-base font-bold text-[#707EAE] dark:text-[#A3AED0]">
                    {specialities.find(s => s.id === athlete.specialityID)?.name}
                  </td>
                  <td className="py-5 text-right pr-6 last:rounded-r-[24px]">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                      <button onClick={() => handleEdit(athlete)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-white dark:bg-[#111C44] border border-[#E0E5F2] dark:border-white/10 text-[#4318FF] hover:bg-[#4318FF] hover:text-white transition-all shadow-sm">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                      </button>
                      <button onClick={() => onDelete(athlete.id)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-white dark:bg-[#111C44] border border-[#E0E5F2] dark:border-white/10 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal - Pixel Perfect Dark Mode */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 dark:bg-[#0B1437]/90 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-[560px] bg-white dark:bg-[#111C44] rounded-[45px] p-12 shadow-2xl border border-transparent dark:border-white/10 transform scale-100 transition-all">
            <h3 className="text-4xl font-black text-[#1B254B] dark:text-white mb-10 tracking-tight">
              {editingAthlete ? 'Modifier l\'Athlète' : 'Nouvel Athlète'}
            </h3>
            
            <div className="space-y-8">
              <div>
                <label className={labelStyle}>{t.name}</label>
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  className={inputStyle}
                  placeholder="Jean Dupont"
                />
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className={labelStyle}>{t.age}</label>
                  <input 
                    type="number" 
                    value={formData.age} 
                    onChange={(e) => setFormData({...formData, age: parseInt(e.target.value)})} 
                    className={inputStyle}
                  />
                </div>
                <div>
                  <label className={labelStyle}>{t.gender}</label>
                  <div className="relative">
                    <select 
                      value={formData.gender} 
                      onChange={(e) => setFormData({...formData, gender: e.target.value as any})} 
                      className={inputStyle + " appearance-none cursor-pointer pr-12"}
                    >
                      <option value="Male" className="bg-white dark:bg-[#1B254B]">{t.male}</option>
                      <option value="Female" className="bg-white dark:bg-[#1B254B]">{t.female}</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[#A3AED0]">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"/></svg>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className={labelStyle}>{t.specialities}</label>
                <div className="relative">
                  <select 
                    value={formData.specialityID} 
                    onChange={(e) => setFormData({...formData, specialityID: parseInt(e.target.value)})} 
                    className={inputStyle + " appearance-none cursor-pointer pr-12"}
                  >
                    {specialities.map(s => (
                      <option key={s.id} value={s.id} className="bg-white dark:bg-[#1B254B]">{s.name}</option>
                    ))}
                  </select>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[#A3AED0]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"/></svg>
                  </div>
                </div>
              </div>

              <div>
                <label className={labelStyle}>{t.enrolledSports}</label>
                <div className="flex flex-wrap gap-3 mt-4">
                  {sports.map(s => {
                    const isSelected = formData.enrolledsports.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => toggleSport(s.id)}
                        className={`px-7 py-3 rounded-2xl text-[13px] font-black transition-all border-2 ${
                          isSelected 
                            ? 'bg-[#4318FF] text-white border-[#4318FF] shadow-lg shadow-indigo-300/30 dark:shadow-none' 
                            : 'bg-white dark:bg-transparent text-[#707EAE] dark:text-[#A3AED0] border-[#E0E5F2] dark:border-white/10 hover:border-[#4318FF]'
                        }`}
                      >
                        {s.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-14 flex gap-6">
              <button 
                onClick={handleSave} 
                className="flex-[1.5] bg-[#4318FF] text-white font-black py-5 rounded-[22px] shadow-2xl shadow-indigo-200 dark:shadow-none hover:bg-[#3311db] active:scale-[0.97] transition-all text-lg"
              >
                Enregistrer
              </button>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="flex-1 bg-white dark:bg-transparent text-[#707EAE] dark:text-white font-black py-5 rounded-[22px] border-2 border-[#E0E5F2] dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5 active:scale-[0.97] transition-all text-lg"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AthleteList;

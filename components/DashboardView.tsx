
import React from 'react';
import { Athlete, Sport, Speciality, TranslationStrings, Theme } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

interface DashboardViewProps {
  athletes: Athlete[];
  sports: Sport[];
  specialities: Speciality[];
  t: TranslationStrings;
  theme: Theme;
}

const DashboardView: React.FC<DashboardViewProps> = ({ athletes, sports, specialities, t, theme }) => {
  const sportCounts = sports.map(s => ({
    name: s.name,
    count: athletes.filter(a => a.enrolledsports.includes(s.id)).length
  }));

  const stats = [
    { label: t.totalAthletes, value: athletes.length, color: '#4318FF', bg: '#F4F7FE', icon: '👤' },
    { label: t.sports, value: sports.length, color: '#01B574', bg: '#E6FAF5', icon: '⚽' },
    { label: t.specialities, value: specialities.length, color: '#FFB547', bg: '#FFF9E9', icon: '🎓' },
    { label: 'Âge Moyen', value: athletes.length > 0 ? (athletes.reduce((acc, curr) => acc + curr.age, 0) / athletes.length).toFixed(1) : '0', color: '#EE5D50', bg: '#FEEFEF', icon: '📅' },
  ];

  const gridColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : '#E0E5F2';
  const textColor = theme === 'dark' ? '#A3AED0' : '#707EAE';

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, idx) => (
          <div key={idx} className="bg-white dark:bg-[#111C44] rounded-[30px] p-8 flex items-center gap-6 shadow-main border border-[#E0E5F2] dark:border-white/10 transition-all hover:translate-y-[-4px]">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-sm" style={{ backgroundColor: theme === 'dark' ? '#1B254B' : s.bg }}>
              {s.icon}
            </div>
            <div>
              <p className="text-[12px] font-extrabold text-[#A3AED0] uppercase tracking-widest mb-1">{s.label}</p>
              <p className="text-3xl font-black text-[#1B254B] dark:text-white leading-none">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Card */}
        <div className="lg:col-span-2 bg-white dark:bg-[#111C44] rounded-[30px] p-8 shadow-main border border-[#E0E5F2] dark:border-white/10 transition-colors">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-2xl font-black text-[#1B254B] dark:text-white tracking-tight">Inscription par Discipline</h3>
              <p className="text-sm font-bold text-[#A3AED0]">Répartition actuelle des athlètes</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-[#F4F7FE] dark:bg-[#1B254B] rounded-xl text-[#4318FF] text-xs font-black uppercase tracking-widest">
              <div className="w-2 h-2 rounded-full bg-[#4318FF] animate-pulse"></div>
              Live
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sportCounts}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: textColor, fontSize: 12, fontWeight: 800}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: textColor, fontSize: 12, fontWeight: 800}} />
                <Tooltip 
                   cursor={{fill: theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(67, 24, 255, 0.05)'}} 
                   contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', background: theme === 'dark' ? '#1B254B' : '#fff', color: theme === 'dark' ? '#fff' : '#1B254B', padding: '15px'}} 
                />
                <Bar dataKey="count" fill="#4318FF" radius={[12, 12, 12, 12]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Small Chart Card */}
        <div className="bg-white dark:bg-[#111C44] rounded-[30px] p-8 shadow-main border border-[#E0E5F2] dark:border-white/10 transition-colors">
          <h3 className="text-2xl font-black text-[#1B254B] dark:text-white mb-2 tracking-tight">Répartition</h3>
          <p className="text-sm font-bold text-[#A3AED0] mb-8">Part des sports majeurs</p>
          <div className="h-72 flex flex-col items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie data={sportCounts} innerRadius={85} outerRadius={110} paddingAngle={8} dataKey="count">
                        {sportCounts.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={['#4318FF', '#6AD2FF', '#EFF4FB', '#01B574'][index % 4]} stroke="none" />
                        ))}
                    </Pie>
                    <Tooltip contentStyle={{borderRadius: '16px', border: 'none'}} />
                </PieChart>
             </ResponsiveContainer>
             <div className="grid grid-cols-2 gap-x-10 gap-y-3 mt-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#4318FF]"></div>
                  <span className="text-[11px] font-black text-[#A3AED0] uppercase tracking-wider">Équipe</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#6AD2FF]"></div>
                  <span className="text-[11px] font-black text-[#A3AED0] uppercase tracking-wider">Indiv.</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;

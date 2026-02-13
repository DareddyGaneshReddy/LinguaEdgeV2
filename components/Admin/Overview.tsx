
import React from 'react';
import { Quiz, QuizResult } from '../../types';
import { 
  Users, 
  PlusCircle, 
  CheckCircle2, 
  Target, 
  TrendingUp,
  Clock
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  Cell
} from 'recharts';

interface OverviewProps {
  results: QuizResult[];
  quizzes: Quiz[];
  usersCount: number;
}

const Overview: React.FC<OverviewProps> = ({ results, quizzes, usersCount }) => {
  const stats = [
    { label: 'Registered Users', value: usersCount, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Quizzes Created', value: quizzes.length, icon: PlusCircle, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Submissions', value: results.length, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Avg. Score', value: results.length ? Math.round(results.reduce((a, b) => a + (b.score/b.totalPoints), 0) / results.length * 100) + '%' : '0%', icon: Target, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  const chartData = [
    { name: 'Mon', count: 12 },
    { name: 'Tue', count: 18 },
    { name: 'Wed', count: 25 },
    { name: 'Thu', count: 20 },
    { name: 'Fri', count: 35 },
    { name: 'Sat', count: 45 },
    { name: 'Sun', count: 30 },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black dark:text-white">Admin Dashboard</h1>
          <p className="text-slate-500">Insights into platform activity and user engagement.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold shadow-sm">Export Report</button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-100">Live View</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className={`w-12 h-12 rounded-2xl ${s.bg} flex items-center justify-center ${s.color} mb-4`}>
              <s.icon className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-500 mb-1">{s.label}</p>
            <p className="text-3xl font-black dark:text-white">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-8 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold dark:text-white">Participation Trend</h3>
            <div className="flex items-center gap-1 text-emerald-600 font-bold text-sm">
              <TrendingUp className="w-4 h-4" />
              +24%
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} 
                />
                <Line type="monotone" dataKey="count" stroke="#4f46e5" strokeWidth={4} dot={{r: 6, fill: '#4f46e5'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-8 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
           <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold dark:text-white">Scores by Quiz</h3>
            <span className="text-xs font-bold text-slate-400 px-3 py-1 bg-slate-50 dark:bg-slate-800 rounded-full">Top 5 Quizzes</span>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={quizzes.slice(0, 5).map(q => ({ name: q.title.substring(0, 10), score: Math.random() * 100 }))}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="score" fill="#818cf8" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;

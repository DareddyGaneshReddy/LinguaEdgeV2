
import React, { useMemo, useState } from 'react';
import { QuizResult, Quiz } from '../types';
import { Trophy, Medal, Timer, Award, User, X, Mail, School, Hash } from 'lucide-react';

interface LeaderboardProps {
  results: QuizResult[];
  quizzes: Quiz[];
  isAdmin: boolean;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ results, quizzes, isAdmin }) => {
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const sortedResults = useMemo(() => {
    return [...results].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.timeTaken - b.timeTaken;
    });
  }, [results]);

  // Mock student details for demo purposes
  const showDossier = (userName: string) => {
    if (!isAdmin) return;
    setSelectedUser({
      name: userName,
      email: userName.toLowerCase().replace(' ', '.') + '@college.edu',
      branch: 'B.Tech CS',
      year: '3rd Year',
      id: 'REG-2023-' + Math.floor(Math.random() * 9000),
      institution: 'Andhra University'
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-black dark:text-white mb-2">Fastest Fingers First</h1>
        <p className="text-slate-500">Competitive global rankings.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-800/50">
            <tr>
              <th className="px-8 py-4 text-xs font-black uppercase text-slate-500">Rank</th>
              <th className="px-8 py-4 text-xs font-black uppercase text-slate-500">Student</th>
              <th className="px-8 py-4 text-xs font-black uppercase text-slate-500 text-center">Score</th>
              <th className="px-8 py-4 text-xs font-black uppercase text-slate-500 text-center">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {sortedResults.length > 0 ? sortedResults.map((res, idx) => (
              <tr key={res.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <td className="px-8 py-5">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${
                    idx === 0 ? 'bg-amber-400 text-white' : 'text-slate-400'
                  }`}>{idx + 1}</span>
                </td>
                <td className="px-8 py-5">
                  <button onClick={() => showDossier(res.userName)} className={`flex items-center gap-3 text-left ${isAdmin ? 'hover:text-indigo-600' : ''}`}>
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">{res.userName.charAt(0)}</div>
                    <div>
                      <p className="font-bold dark:text-white leading-tight">{res.userName}</p>
                      <p className="text-xs text-slate-500">{isAdmin ? 'Click to view profile' : 'Student'}</p>
                    </div>
                  </button>
                </td>
                <td className="px-8 py-5 text-center font-black text-indigo-600">{res.score}</td>
                <td className="px-8 py-5 text-center">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-600">
                    <Timer className="w-3 h-3" /> {res.timeTaken}s
                  </div>
                </td>
              </tr>
            )) : (
              <tr><td colSpan={4} className="px-8 py-20 text-center text-slate-500">No results yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedUser && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-6 animate-in zoom-in">
          <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-10 max-w-lg w-full relative">
            <button onClick={() => setSelectedUser(null)} className="absolute top-6 right-6 p-2 text-slate-400 hover:text-rose-600"><X /></button>
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-24 h-24 rounded-full bg-indigo-600 flex items-center justify-center text-white text-4xl font-black mb-4">{selectedUser.name.charAt(0)}</div>
              <h2 className="text-3xl font-black dark:text-white">{selectedUser.name}</h2>
              <span className="px-4 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-black mt-2 uppercase tracking-widest">Active Participant</span>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <Mail className="text-indigo-500" /> <span className="dark:text-white font-medium">{selectedUser.email}</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <School className="text-indigo-500" /> <span className="dark:text-white font-medium">{selectedUser.institution}</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <Hash className="text-indigo-500" /> <span className="dark:text-white font-medium">{selectedUser.id}</span>
              </div>
            </div>
            <button onClick={() => setSelectedUser(null)} className="w-full mt-8 py-4 bg-slate-900 text-white rounded-2xl font-bold">Close Dossier</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;

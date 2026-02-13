
import React, { useState } from 'react';
import { QuizResult, Quiz, UserProfile } from '../../types';
import { 
  Brain, 
  X,
  FileText,
  ChevronDown,
  ChevronUp,
  User,
  Mail,
  School,
  Phone,
  Target
} from 'lucide-react';

interface AllResultsProps {
  results: QuizResult[];
  quizzes: Quiz[];
  users: UserProfile[];
}

const AllResults: React.FC<AllResultsProps> = ({ results, quizzes, users }) => {
  const [selectedResult, setSelectedResult] = useState<QuizResult | null>(null);
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [expandedQuizId, setExpandedQuizId] = useState<string | null>(null);

  const resultsByQuiz = quizzes.map(q => ({
    quiz: q,
    items: results.filter(r => r.quizId === q.id)
  }));

  const showUserDetails = (email: string) => {
    const userProfile = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (userProfile) setSelectedUser(userProfile);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-black dark:text-white">Submission Matrix</h1>
        <p className="text-slate-500">Grouped performance analytics and AI reviews.</p>
      </div>

      <div className="space-y-4">
        {resultsByQuiz.length > 0 ? resultsByQuiz.map(({ quiz, items }) => (
          <div key={quiz.id} className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 overflow-hidden">
            <button 
              onClick={() => setExpandedQuizId(expandedQuizId === quiz.id ? null : quiz.id)}
              className="w-full px-8 py-6 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-indigo-600 font-black">
                  {items.length}
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-black dark:text-white leading-tight">{quiz.title}</h3>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">{quiz.type} • {quiz.difficulty}</p>
                </div>
              </div>
              {expandedQuizId === quiz.id ? <ChevronUp /> : <ChevronDown />}
            </button>

            {expandedQuizId === quiz.id && (
              <div className="px-8 pb-8 animate-in slide-in-from-top-2">
                <table className="w-full text-left">
                  <thead className="border-b border-slate-100 dark:border-slate-800">
                    <tr>
                      <th className="py-4 text-xs font-black uppercase text-slate-400">Student</th>
                      <th className="py-4 text-xs font-black uppercase text-slate-400 text-center">Score</th>
                      <th className="py-4 text-xs font-black uppercase text-slate-400 text-right">Review</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.length > 0 ? items.map(res => (
                      <tr key={res.id} className="group border-b border-slate-50 dark:border-slate-800 last:border-0">
                        <td className="py-5">
                          <button onClick={() => showUserDetails(res.userEmail)} className="flex items-center gap-3 hover:text-indigo-600 text-left">
                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold">{res.userName.charAt(0)}</div>
                            <div>
                              <p className="text-sm font-bold dark:text-white leading-tight">{res.userName}</p>
                              <p className="text-[10px] text-slate-400">{res.userEmail}</p>
                            </div>
                          </button>
                        </td>
                        <td className="py-5 text-center font-black text-indigo-600">{res.score}/{res.totalPoints}</td>
                        <td className="py-5 text-right">
                          <button onClick={() => setSelectedResult(res)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-xl"><Brain className="w-4 h-4" /></button>
                        </td>
                      </tr>
                    )) : (
                      <tr><td colSpan={3} className="py-10 text-center text-slate-400 text-sm italic">No submissions for this quiz yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )) : (
          <div className="py-20 text-center bg-white dark:bg-slate-900 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-[3rem]">
            <FileText className="w-12 h-12 text-slate-200 mx-auto mb-4" />
            <p className="text-slate-400">No quizzes or results available.</p>
          </div>
        )}
      </div>

      {/* User Dossier Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-6 animate-in zoom-in">
          <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-10 max-w-lg w-full relative">
            <button onClick={() => setSelectedUser(null)} className="absolute top-6 right-6 p-2 text-slate-400 hover:text-rose-600 transition-colors"><X /></button>
            <div className="flex flex-col items-center mb-8">
              <div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center text-white text-3xl font-black mb-4">{selectedUser.fullName.charAt(0)}</div>
              <h2 className="text-2xl font-black dark:text-white">{selectedUser.fullName}</h2>
              <p className="text-indigo-600 text-sm font-bold tracking-widest uppercase mt-1">{selectedUser.role}</p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <Mail className="w-5 h-5 text-indigo-500" /> <span className="text-sm dark:text-slate-300">{selectedUser.email}</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <School className="w-5 h-5 text-indigo-500" /> <span className="text-sm dark:text-slate-300">{selectedUser.institution || 'N/A'}</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <Phone className="w-5 h-5 text-indigo-500" /> <span className="text-sm dark:text-slate-300">{selectedUser.phone || 'N/A'}</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <Target className="w-5 h-5 text-indigo-500" /> <span className="text-sm dark:text-slate-300">{selectedUser.branch} - Year {selectedUser.year}</span>
              </div>
            </div>
            <button onClick={() => setSelectedUser(null)} className="w-full mt-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold">Close Dossier</button>
          </div>
        </div>
      )}

      {/* AI Feedback Modal */}
      {selectedResult && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl p-8 lg:p-10 animate-in zoom-in">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black dark:text-white flex items-center gap-3"><Brain className="w-6 h-6 text-indigo-600" /> AI Feedback</h2>
              <button onClick={() => setSelectedResult(null)} className="p-2 text-slate-400 hover:text-rose-600"><X /></button>
            </div>
            <div className="space-y-6">
              <div className="p-6 bg-indigo-50 dark:bg-indigo-900/10 rounded-2xl">
                <h4 className="font-black text-indigo-600 mb-2 uppercase text-xs tracking-widest">Strengths</h4>
                <p className="text-sm dark:text-slate-300 leading-relaxed">{selectedResult.aiFeedback?.strengths}</p>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                <h4 className="font-black text-slate-500 mb-2 uppercase text-xs tracking-widest">Suggestions</h4>
                <p className="text-sm dark:text-slate-300 leading-relaxed">{selectedResult.aiFeedback?.suggestions}</p>
              </div>
            </div>
            <button onClick={() => setSelectedResult(null)} className="w-full mt-8 py-4 bg-slate-900 text-white rounded-2xl font-bold">Back to Matrix</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllResults;

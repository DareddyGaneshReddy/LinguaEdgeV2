
import React, { useState, useEffect } from 'react';
import { UserProfile, Quiz, Update, QuizType } from '../types';
import { getMotivationalQuote } from '../services/gemini';
import { 
  Quote, 
  Clock, 
  ArrowRight, 
  Type, 
  Image as ImageIcon, 
  Headphones, 
  Video,
  Calendar,
  Sparkles,
  Bell
} from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
  quizzes: Quiz[];
  updates: Update[];
  onStartQuiz: (id: string) => void;
  onNavigate: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, quizzes, updates, onStartQuiz, onNavigate }) => {
  const [quote, setQuote] = useState<string>("");

  useEffect(() => {
    getMotivationalQuote().then(setQuote);
  }, []);

  const getQuizIcon = (type: QuizType) => {
    switch (type) {
      case QuizType.TEXT: return <Type className="w-5 h-5" />;
      case QuizType.IMAGE: return <ImageIcon className="w-5 h-5" />;
      case QuizType.AUDIO: return <Headphones className="w-5 h-5" />;
      case QuizType.VIDEO: return <Video className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 p-8 rounded-[2.5rem] bg-indigo-600 text-white shadow-xl shadow-indigo-200 dark:shadow-none flex items-center justify-between overflow-hidden relative">
          <div className="relative z-10">
            <h1 className="text-3xl font-black mb-2">Welcome Back, {user.fullName}! 👋</h1>
            <p className="text-indigo-100 max-w-sm mb-6">Ready to learn something new? {quizzes.length > 0 ? `You have ${quizzes.length} active quizzes.` : 'No active quizzes today.'}</p>
            <div className="flex gap-3">
              <span className="px-4 py-2 rounded-2xl bg-indigo-500/50 text-sm font-bold backdrop-blur-md border border-indigo-400/30">
                🔥 {user.currentStreak} Day Streak
              </span>
            </div>
          </div>
          <Sparkles className="w-48 h-48 absolute -right-12 -bottom-12 text-indigo-500 opacity-30 rotate-12" />
        </div>

        <div className="w-full md:w-1/3 p-8 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-center shadow-sm">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm mb-4">
            <Quote className="w-4 h-4 fill-current" />
            Quote of the Day
          </div>
          {quote ? (
            <p className="text-lg font-medium text-slate-800 dark:text-slate-200 italic leading-relaxed animate-in fade-in slide-in-from-left-4">
              "{quote}"
            </p>
          ) : (
            <div className="h-6 bg-slate-100 dark:bg-slate-800 rounded-full w-full animate-pulse" />
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black dark:text-white">Active Quizzes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {quizzes.length > 0 ? quizzes.map((quiz) => (
              <div key={quiz.id} className="group p-6 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition-all shadow-sm hover:shadow-xl">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                    {getQuizIcon(quiz.type)}
                  </div>
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                    quiz.difficulty === 'Easy' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {quiz.difficulty}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{quiz.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 line-clamp-2">{quiz.description}</p>
                <div className="flex items-center gap-4 text-xs font-bold text-slate-400 mb-6">
                  <div className="flex items-center gap-1"><Clock className="w-3 h-3" /> {quiz.questions.length * 2} mins</div>
                  <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(quiz.deadline).toLocaleDateString()}</div>
                </div>
                <button 
                  onClick={() => onStartQuiz(quiz.id)}
                  className="w-full py-3 bg-slate-50 dark:bg-slate-800 group-hover:bg-indigo-600 text-slate-900 dark:text-white group-hover:text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
                >
                  Start Quiz <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )) : (
              <div className="col-span-full py-20 text-center bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
                <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-400">All caught up!</h3>
                <p className="text-slate-400">Check back later for new challenges.</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-black dark:text-white">Announcements</h2>
          <div className="space-y-4">
            {updates.length > 0 ? updates.map((u) => (
              <div 
                key={u.id} 
                onClick={() => onNavigate('updates')}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer hover:border-indigo-500 hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">{u.title}</h4>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">{u.content}</p>
                <span className="text-xs text-slate-400">{new Date(u.timestamp).toLocaleDateString()}</span>
              </div>
            )) : (
              <div className="p-8 text-center bg-white dark:bg-slate-900 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-[2rem]">
                <Bell className="w-8 h-8 text-slate-200 mx-auto mb-2" />
                <p className="text-sm text-slate-400">No new updates.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

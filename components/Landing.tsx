
import React, { useState } from 'react';
import { Sparkles, Zap, Trophy, PlayCircle, Layers, X, ArrowRight } from 'lucide-react';

const Landing: React.FC<{ onGetStarted: () => void }> = ({ onGetStarted }) => {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <div className="relative overflow-hidden bg-white dark:bg-slate-950">
      <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-300 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-96 h-96 bg-indigo-300 dark:bg-indigo-900 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      
      <nav className="container mx-auto px-6 py-8 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2.5 rounded-2xl shadow-lg shadow-indigo-100">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent tracking-tight">LinguaEdge</span>
        </div>
        <button onClick={onGetStarted} className="px-8 py-3 rounded-2xl bg-indigo-600 text-white font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 active:scale-95">Login Portal</button>
      </nav>

      <main className="container mx-auto px-6 pt-16 pb-24 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-sm font-black mb-10 tracking-widest uppercase">
            <Sparkles className="w-4 h-4" /> The Future of Digital Assessments
          </div>
          <h1 className="text-6xl lg:text-8xl font-black text-slate-900 dark:text-white leading-[1] mb-10 tracking-tight">
            Elevate Learning with <br />
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-rose-500 bg-clip-text text-transparent">LinguaEdge AI</span>
          </h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">Immerse yourself in high-definition multimedia quizzes. Powered by Gemini AI for real-time pedagogical insights and competitive gamification.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24">
            <button onClick={onGetStarted} className="group w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-3xl font-black text-xl flex items-center justify-center gap-3 shadow-2xl shadow-indigo-200 transition-all hover:translate-y--1">
              Start Learning Now
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => setShowDemo(true)} className="w-full sm:w-auto px-10 py-5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-2 border-slate-100 dark:border-slate-800 rounded-3xl font-black text-xl shadow-sm hover:border-indigo-600 transition-colors">Watch Demo</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              { icon: Sparkles, title: "Smart Feedback", desc: "Detailed analysis of your thinking patterns provided by native AI modalities." },
              { icon: Trophy, title: "Elite Rankings", desc: "Climb the F3 leaderboard. Speed and accuracy determine your legacy." },
              { icon: Layers, title: "Multimodal Quizzes", desc: "Interact with audio analysis, video observation, and high-res imagery." },
            ].map((f, i) => (
              <div key={i} className="p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none transition-transform hover:-translate-y-2">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600 mb-8 shadow-sm"><f.icon className="w-7 h-7" /></div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4 leading-tight">{f.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm font-medium">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {showDemo && (
        <div className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in">
          <div className="bg-slate-900 rounded-[3rem] overflow-hidden max-w-5xl w-full relative shadow-2xl border border-white/10">
            <button onClick={() => setShowDemo(false)} className="absolute top-8 right-8 p-3 bg-white/10 rounded-full text-white hover:bg-white/20 transition-all active:scale-90"><X /></button>
            <div className="aspect-video bg-black flex flex-col items-center justify-center relative">
               <div className="text-white text-center p-12 relative z-10">
                 <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-indigo-500 animate-pulse">
                   <PlayCircle className="w-12 h-12 text-white" />
                 </div>
                 <h2 className="text-4xl font-black mb-4 tracking-tight">LinguaEdge Experience</h2>
                 <p className="text-slate-400 max-w-md mx-auto text-lg">See how multimedia input and split-screen assessments transform student engagement.</p>
                 <button onClick={() => setShowDemo(false)} className="mt-10 px-12 py-4 bg-white text-slate-900 rounded-2xl font-black text-lg transition-all active:scale-95">Enter The Platform</button>
               </div>
               <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop')] bg-cover"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Landing;

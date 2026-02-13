
import React, { useState } from 'react';
import { UserRole } from '../types';
import { ShieldCheck, Mail, Lock, Globe, Zap } from 'lucide-react';

interface AuthProps {
  onLogin: (email: string, role?: UserRole) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [method, setMethod] = useState<'email' | 'google'>('email');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.STUDENT);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return alert("Please enter an email address");
    onLogin(email, role);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <div className="hidden lg:flex lg:w-1/2 bg-indigo-600 p-12 flex-col justify-between text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tight">LinguaEdge</span>
          </div>
          <h2 className="text-5xl font-black mb-6 leading-tight">Elevate Your Learning <br/>With AI-Driven Insights.</h2>
          <p className="text-xl text-indigo-100 max-w-md leading-relaxed font-medium">Experience the most advanced multimodal assessment platform for modern education.</p>
        </div>
        <div className="relative z-10 text-sm font-bold text-indigo-200 tracking-widest uppercase">
          Powered by Gemini AI • Real-time Analytics • F3 Competitive Ranking
        </div>
        {/* Background Decorative Blob */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl animate-pulse"></div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 bg-white dark:bg-slate-950">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">Access Portal</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Choose your role and enter your credentials.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex gap-2 p-1.5 bg-slate-100 dark:bg-slate-900 rounded-2xl">
              {(['email', 'google'] as const).map(m => (
                <button 
                  key={m} 
                  type="button" 
                  onClick={() => setMethod(m)} 
                  className={`flex-1 py-2.5 text-sm font-bold capitalize rounded-xl transition-all ${method === m ? 'bg-white dark:bg-slate-800 text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="flex gap-4 p-1.5 bg-slate-100 dark:bg-slate-900 rounded-2xl">
               <button 
                type="button" 
                onClick={() => setRole(UserRole.STUDENT)} 
                className={`flex-1 py-2.5 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${role === UserRole.STUDENT ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-500'}`}
               >
                 Student
               </button>
               <button 
                type="button" 
                onClick={() => setRole(UserRole.ADMIN)} 
                className={`flex-1 py-2.5 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${role === UserRole.ADMIN ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-500'}`}
               >
                 Admin
               </button>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="email" 
                  required 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  placeholder="name@institution.edu" 
                  className="w-full pl-12 pr-6 py-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 dark:text-white font-bold transition-all" 
                />
              </div>
            </div>

            {method === 'email' && (
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 ml-1">Secure Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full pl-12 pr-6 py-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 dark:text-white font-bold transition-all" 
                  />
                </div>
              </div>
            )}

            <button 
              type="submit" 
              className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] font-black text-xl hover:bg-indigo-700 active:scale-95 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-indigo-200"
            >
              {method === 'google' && <Globe className="w-6 h-6" />}
              Sign In to LinguaEdge
            </button>
          </form>
          
          <p className="mt-8 text-center text-slate-400 text-sm font-medium">
            New to the platform? <button className="text-indigo-600 font-black">Request Access</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;

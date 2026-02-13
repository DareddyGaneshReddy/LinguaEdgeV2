
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  PlusCircle, 
  Users, 
  ClipboardList, 
  Bell, 
  LogOut, 
  Moon, 
  Sun,
  Menu,
  X,
  Trophy,
  Zap,
  Sparkles,
  PlayCircle,
  Brain
} from 'lucide-react';
import { UserRole, UserProfile, Quiz, QuizResult, Update } from './types';
import { INITIAL_UPDATES, SAMPLE_QUIZZES } from './constants';
import Landing from './components/Landing';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Profile from './components/Profile';
import QuizPlayer from './components/QuizPlayer';
import AdminOverview from './components/Admin/Overview';
import ManageQuizzes from './components/Admin/ManageQuizzes';
import ManageUsers from './components/Admin/ManageUsers';
import AllResults from './components/Admin/AllResults';
import Leaderboard from './components/Leaderboard';
import UpdatesView from './components/Updates';

const SUPER_ADMIN_EMAIL = "ganeshreddy778899@gmail.com";

const App: React.FC = () => {
  // Persistence logic: Initialize state from localStorage
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('linguaedge_user');
      if (!saved || saved === 'null') return null;
      return JSON.parse(saved);
    } catch (e) {
      return null;
    }
  });
  
  const [users, setUsers] = useState<UserProfile[]>(() => {
    try {
      const saved = localStorage.getItem('linguaedge_users_list');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  
  const [quizzes, setQuizzes] = useState<Quiz[]>(() => {
    try {
      const saved = localStorage.getItem('linguaedge_quizzes');
      return saved ? JSON.parse(saved) : SAMPLE_QUIZZES;
    } catch (e) {
      return SAMPLE_QUIZZES;
    }
  });
  
  const [results, setResults] = useState<QuizResult[]>(() => {
    try {
      const saved = localStorage.getItem('linguaedge_results');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  
  const [updates, setUpdates] = useState<Update[]>(() => {
    try {
      const saved = localStorage.getItem('linguaedge_updates');
      return saved ? JSON.parse(saved) : INITIAL_UPDATES;
    } catch (e) {
      return INITIAL_UPDATES;
    }
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('linguaedge_theme') === 'dark';
  });

  const [currentPage, setCurrentPage] = useState<string>(() => {
    const saved = localStorage.getItem('linguaedge_user');
    return (saved && saved !== 'null') ? 'dashboard' : 'landing';
  });
  
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [showHighlights, setShowHighlights] = useState(false);

  // Sync state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('linguaedge_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('linguaedge_users_list', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('linguaedge_quizzes', JSON.stringify(quizzes));
  }, [quizzes]);

  useEffect(() => {
    localStorage.setItem('linguaedge_results', JSON.stringify(results));
  }, [results]);

  useEffect(() => {
    localStorage.setItem('linguaedge_updates', JSON.stringify(updates));
  }, [updates]);

  // Unified Theme Management
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('linguaedge_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('linguaedge_theme', 'light');
    }
  }, [darkMode]);

  const handleLogin = (email: string, role?: UserRole) => {
    const isSuperAdmin = email.toLowerCase() === SUPER_ADMIN_EMAIL;
    const finalRole = isSuperAdmin ? UserRole.ADMIN : (role || UserRole.STUDENT);
    const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    let loggedUser: UserProfile;
    if (existingUser) {
      const today = new Date().toISOString().split('T')[0];
      const lastLogin = existingUser.lastLoginDate;
      let newStreak = existingUser.currentStreak;
      if (lastLogin) {
        const lastDate = new Date(lastLogin);
        const todayDate = new Date(today);
        const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) newStreak += 1;
        else if (diffDays > 1) newStreak = 1;
      } else newStreak = 1;
      loggedUser = { ...existingUser, lastLoginDate: today, currentStreak: newStreak, role: finalRole };
      setUsers(prev => prev.map(u => u.email.toLowerCase() === email.toLowerCase() ? loggedUser : u));
    } else {
      loggedUser = {
        fullName: '',
        branch: '',
        year: '',
        email: email,
        phone: '',
        institution: '',
        regNumber: '',
        role: finalRole,
        currentStreak: 1,
        lastLoginDate: new Date().toISOString().split('T')[0]
      };
      setUsers(prev => [...prev, loggedUser]);
    }
    setUser(loggedUser);
    setCurrentPage('dashboard');
  };

  const handleSaveProfile = (updatedProfile: UserProfile) => {
    setUser(updatedProfile);
    setUsers(prev => prev.map(u => u.email.toLowerCase() === updatedProfile.email.toLowerCase() ? updatedProfile : u));
  };

  const handleLogout = () => {
    localStorage.removeItem('linguaedge_user');
    setUser(null);
    setCurrentPage('landing');
  };

  const isAdmin = user?.role === UserRole.ADMIN;
  const isProfileComplete = !!(user && user.fullName && user.fullName.trim() !== '');

  const renderContent = () => {
    // Crucial Guard: If no user and trying to access restricted page, force landing
    if (!user && currentPage !== 'landing' && currentPage !== 'auth') {
      return <Landing onGetStarted={() => setCurrentPage('auth')} />;
    }

    if (user && !isProfileComplete) {
      return <Profile user={user} onSave={handleSaveProfile} forceSetup />;
    }

    if (activeQuizId) {
      const quiz = quizzes.find(q => q.id === activeQuizId);
      if (quiz && user) return (
        <QuizPlayer 
          quiz={quiz} 
          user={user} 
          onComplete={(res) => { 
            setResults(prev => [...prev, res]); 
            setActiveQuizId(null); 
            setCurrentPage('leaderboard'); 
          }} 
          onCancel={() => setActiveQuizId(null)} 
        />
      );
    }

    switch (currentPage) {
      case 'landing': return <Landing onGetStarted={() => setCurrentPage('auth')} />;
      case 'auth': return <Auth onLogin={handleLogin} />;
      case 'dashboard': return <Dashboard user={user!} quizzes={quizzes} updates={updates} onStartQuiz={setActiveQuizId} onNavigate={setCurrentPage} />;
      case 'profile': return <Profile user={user!} onSave={handleSaveProfile} />;
      case 'leaderboard': return <Leaderboard results={results} quizzes={quizzes} isAdmin={isAdmin} users={users} />;
      case 'updates': return <UpdatesView updates={updates} isAdmin={isAdmin} onUpdateChange={setUpdates} />;
      case 'admin-overview': return <AdminOverview results={results} quizzes={quizzes} usersCount={users.length} />;
      case 'manage-quizzes': return <ManageQuizzes quizzes={quizzes} onQuizzesChange={setQuizzes} onDelete={id => { setQuizzes(q => q.filter(x => x.id !== id)); setResults(r => r.filter(x => x.quizId !== id)); }} />;
      case 'manage-users': return <ManageUsers users={users} onUpdateUsers={setUsers} currentUserEmail={user?.email || ''} superAdminEmail={SUPER_ADMIN_EMAIL} />;
      case 'all-results': return <AllResults results={results} quizzes={quizzes} users={users} />;
      default: return <Landing onGetStarted={() => setCurrentPage('auth')} />;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [UserRole.ADMIN, UserRole.STUDENT] },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy, roles: [UserRole.ADMIN, UserRole.STUDENT] },
    { id: 'updates', label: 'Updates', icon: Bell, roles: [UserRole.ADMIN, UserRole.STUDENT] },
    { id: 'admin-overview', label: 'Analytics', icon: BarChart3, roles: [UserRole.ADMIN] },
    { id: 'manage-quizzes', label: 'Manage Quizzes', icon: PlusCircle, roles: [UserRole.ADMIN] },
    { id: 'manage-users', label: 'Users', icon: Users, roles: [UserRole.ADMIN] },
    { id: 'all-results', label: 'All Results', icon: ClipboardList, roles: [UserRole.ADMIN] },
  ];

  const Sidebar = () => (
    <div className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-transform duration-300 ease-in-out lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex h-16 items-center justify-between px-6 border-b border-slate-200 dark:border-slate-800">
        <button onClick={() => setShowHighlights(true)} className="flex items-center gap-2 group transition-all hover:scale-105 active:scale-95">
          <div className="bg-indigo-600 p-2 rounded-lg group-hover:rotate-12 transition-transform">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-black bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">LinguaEdge</span>
        </button>
        <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-500 hover:text-indigo-600"><X className="w-6 h-6" /></button>
      </div>
      <nav className="mt-6 px-4 space-y-1">
        {user && navItems.filter(item => item.roles.includes(user.role)).map(item => (
          <button
            key={item.id}
            onClick={() => { setCurrentPage(item.id); setIsSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentPage === item.id ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <item.icon className={`w-5 h-5 ${currentPage === item.id ? 'text-indigo-600' : 'text-slate-400'}`} />
            <span className="font-bold">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="absolute bottom-4 left-4 right-4">
        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-rose-600 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-900/10 transition-all font-bold">
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      {user && currentPage !== 'landing' && currentPage !== 'auth' && !activeQuizId && isProfileComplete ? (
        <div className="flex">
          <Sidebar />
          <div className="flex-1 lg:ml-64 min-h-screen bg-slate-50 dark:bg-slate-950">
            <header className="sticky top-0 z-30 flex h-16 items-center justify-between px-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
              <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden text-slate-500"><Menu className="w-6 h-6" /></button>
              <div className="flex items-center gap-4 ml-auto">
                <button onClick={() => setDarkMode(!darkMode)} className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all group shadow-sm">
                  {darkMode ? <Sun className="w-5 h-5 text-amber-400 group-hover:rotate-45 transition-transform" /> : <Moon className="w-5 h-5 text-indigo-600 group-hover:-rotate-12 transition-transform" />}
                </button>
                <div onClick={() => setCurrentPage('profile')} className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-700 cursor-pointer group">
                  <div className="hidden sm:block text-right">
                    <p className="text-sm font-bold dark:text-white leading-tight group-hover:text-indigo-600 transition-colors">{user.fullName || 'Guest'}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{user.role}</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl overflow-hidden shadow-md ring-2 ring-white dark:ring-slate-800">
                    {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold">{user.fullName ? user.fullName.charAt(0) : '?'}</div>}
                  </div>
                </div>
              </div>
            </header>
            <main className="p-6">{renderContent()}</main>
          </div>
        </div>
      ) : (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">{renderContent()}</div>
      )}

      {showHighlights && (
        <div className="fixed inset-0 z-[100] bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-10 max-w-2xl w-full relative shadow-2xl border border-white/20">
            <button onClick={() => setShowHighlights(false)} className="absolute top-6 right-6 p-2 text-slate-400 hover:text-rose-600"><X className="w-8 h-8" /></button>
            <div className="flex items-center gap-4 mb-8">
               <div className="bg-indigo-600 p-4 rounded-2xl shadow-lg shadow-indigo-200"><Zap className="w-8 h-8 text-white" /></div>
               <h2 className="text-4xl font-black dark:text-white tracking-tight">LinguaEdge <span className="text-indigo-600">Highlights</span></h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               {[
                 { icon: PlayCircle, title: "Immersive Split-Screen", desc: "Watch media and answer questions simultaneously without scrolling." },
                 { icon: Brain, title: "Gemini AI Analytics", desc: "Get real-time feedback on your performance and personalized study paths." },
                 { icon: Trophy, title: "F3 Leaderboards", desc: "Ranking based on 'Fastest Fingers First' criteria for maximum thrill." },
                 { icon: Sparkles, title: "Dynamic Themes", desc: "Eye-care optimized dark mode and high-contrast light mode options." }
               ].map((h, i) => (
                 <div key={i} className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                   <h.icon className="w-6 h-6 text-indigo-600 mb-3" />
                   <h4 className="font-bold dark:text-white mb-2">{h.title}</h4>
                   <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{h.desc}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;


import React, { useState } from 'react';
import { UserProfile } from '../types';
import { AP_COLLEGES } from '../constants';
import { Mail, Phone, School, Save, CheckCircle2, User as UserIcon, Camera, Upload } from 'lucide-react';

interface ProfileProps {
  user: UserProfile;
  onSave: (user: UserProfile) => void;
  forceSetup?: boolean;
}

const AVATARS = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Jude",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Zoe",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Leo",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Maya"
];

const Profile: React.FC<ProfileProps> = ({ user, onSave, forceSetup }) => {
  const [formData, setFormData] = useState<UserProfile>(user);
  const [saved, setSaved] = useState(false);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.institution) return alert("Please fill all required fields");
    onSave(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className={`max-w-4xl mx-auto py-8 space-y-8 animate-in fade-in duration-500 ${forceSetup ? 'px-6' : ''}`}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black dark:text-white tracking-tight">{forceSetup ? 'Create Your Profile' : 'Student Dossier'}</h1>
          <p className="text-slate-500 font-medium">{forceSetup ? 'Setup your LinguaEdge identity.' : 'Manage your academic credentials and presence.'}</p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 px-5 py-2.5 bg-emerald-50 text-emerald-600 rounded-2xl font-black border border-emerald-100 animate-in slide-in-from-right-4">
            <CheckCircle2 className="w-5 h-5" /> Profile Updated
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        <div className="bg-indigo-600 rounded-[3.5rem] p-12 text-white shadow-2xl shadow-indigo-200 dark:shadow-none flex flex-col items-center relative overflow-hidden">
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative group cursor-pointer mb-6">
              <div className="w-40 h-40 rounded-[2.5rem] bg-white/20 border-4 border-white/30 overflow-hidden flex items-center justify-center text-6xl font-black shadow-inner">
                {formData.avatar ? <img src={formData.avatar} className="w-full h-full object-cover" /> : formData.fullName.charAt(0) || <UserIcon className="w-16 h-16" />}
              </div>
              <label htmlFor="avatar-upload" className="absolute -bottom-2 -right-2 p-3 bg-white text-indigo-600 rounded-2xl shadow-lg border-2 border-indigo-600 opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100 cursor-pointer">
                <Camera className="w-5 h-5" />
                <input type="file" id="avatar-upload" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
              </label>
            </div>
            <h2 className="text-3xl font-black mb-1">{formData.fullName || 'New User'}</h2>
            <p className="text-indigo-100 font-bold opacity-80">{formData.email}</p>
          </div>
          
          <div className="mt-10 w-full max-w-md bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20">
            <p className="text-xs font-black uppercase tracking-widest mb-4 opacity-70">Pick a quick avatar</p>
            <div className="flex justify-between">
              {AVATARS.map((av, i) => (
                <button key={i} type="button" onClick={() => setFormData({...formData, avatar: av})} className={`w-12 h-12 rounded-xl border-2 transition-all hover:scale-110 active:scale-95 ${formData.avatar === av ? 'border-white bg-white/20' : 'border-transparent'}`}>
                  <img src={av} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <h3 className="text-xl font-black dark:text-white flex items-center gap-2">
              <UserIcon className="w-5 h-5 text-indigo-600" />
              Personal Credentials
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Legal Full Name *</label>
                <input value={formData.fullName} required onChange={e => setFormData({...formData, fullName: e.target.value})} className="w-full px-6 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white font-bold" />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Contact Mobile</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full pl-12 pr-6 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white font-bold" />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-black dark:text-white flex items-center gap-2">
              <School className="w-5 h-5 text-indigo-600" />
              Academic Affiliation
            </h3>
            <div className="space-y-4">
               <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">College/University *</label>
                <select value={formData.institution} required onChange={e => setFormData({...formData, institution: e.target.value})} className="w-full px-6 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white font-bold cursor-pointer">
                  <option value="">Select Institution</option>
                  {AP_COLLEGES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Specialization</label>
                  <input value={formData.branch} placeholder="e.g. CSE" onChange={e => setFormData({...formData, branch: e.target.value})} className="w-full px-6 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white font-bold" />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Current Year</label>
                  <input value={formData.year} placeholder="e.g. 3rd" onChange={e => setFormData({...formData, year: e.target.value})} className="w-full px-6 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white font-bold" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <button type="submit" className="w-full py-6 bg-indigo-600 text-white rounded-[2.5rem] font-black text-2xl hover:bg-indigo-700 shadow-2xl shadow-indigo-200 transition-all hover:-translate-y-1 flex items-center justify-center gap-4 group">
          <Save className="w-7 h-7 group-hover:scale-110 transition-transform" />
          {forceSetup ? 'Complete Setup' : 'Sync Profile'}
        </button>
      </form>
    </div>
  );
};

export default Profile;

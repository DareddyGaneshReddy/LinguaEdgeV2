
import React, { useState } from 'react';
import { Update } from '../types';
import { Plus, Trash2, Edit3, X, Save, MessageSquare, Bell } from 'lucide-react';

interface UpdatesProps {
  updates: Update[];
  isAdmin: boolean;
  onUpdateChange: (updates: Update[]) => void;
}

const UpdatesView: React.FC<UpdatesProps> = ({ updates, isAdmin, onUpdateChange }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newUpdate, setNewUpdate] = useState({ title: '', content: '' });

  const handleAdd = () => {
    if (!newUpdate.title || !newUpdate.content) return;
    const update: Update = {
      id: Math.random().toString(36).substr(2, 9),
      title: newUpdate.title,
      content: newUpdate.content,
      author: 'Admin',
      timestamp: new Date().toISOString()
    };
    onUpdateChange([update, ...updates]);
    setIsAdding(false);
    setNewUpdate({ title: '', content: '' });
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this update?")) {
      onUpdateChange(updates.filter(u => u.id !== id));
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black dark:text-white">Platform Announcements</h1>
          <p className="text-slate-500">Official news and updates from the LinguaEdge team.</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100"
          >
            <Plus className="w-5 h-5" /> New Update
          </button>
        )}
      </div>

      {isAdding && (
        <div className="p-8 bg-white dark:bg-slate-900 border-2 border-indigo-600 rounded-[2.5rem] animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold dark:text-white">Create New Update</h3>
            <button onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-rose-600 transition-colors"><X className="w-6 h-6" /></button>
          </div>
          <div className="space-y-4">
            <input 
              placeholder="Update Title"
              value={newUpdate.title}
              onChange={e => setNewUpdate({...newUpdate, title: e.target.value})}
              className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
            />
            <textarea 
              placeholder="Detailed announcement content..."
              rows={5}
              value={newUpdate.content}
              onChange={e => setNewUpdate({...newUpdate, content: e.target.value})}
              className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white resize-none"
            />
            <button 
              onClick={handleAdd}
              className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" /> Publish Announcement
            </button>
          </div>
        </div>
      )}

      <div className="space-y-6 pb-20">
        {updates.length > 0 ? updates.map((update) => (
          <div key={update.id} className="group p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] hover:shadow-xl transition-all relative overflow-hidden">
            {isAdmin && (
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleDelete(update.id)} className="p-2 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-100 transition-all"><Trash2 className="w-5 h-5" /></button>
              </div>
            )}
            <div className="flex items-center gap-3 mb-4">
              <div className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-lg border border-indigo-100 dark:border-indigo-800">Verified Update</div>
              <span className="text-xs text-slate-400">{new Date(update.timestamp).toLocaleString()}</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-4 leading-tight">{update.title}</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8 whitespace-pre-wrap">{update.content}</p>
            <div className="flex items-center justify-between pt-6 border-t border-slate-50 dark:border-slate-800">
               <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-indigo-600 font-bold border border-slate-200 dark:border-slate-700">
                  {update.author.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold dark:text-white leading-tight">{update.author}</p>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Admin Portal</p>
                </div>
              </div>
            </div>
          </div>
        )) : (
          <div className="py-24 text-center bg-white dark:bg-slate-900 rounded-[3rem] border-2 border-dashed border-slate-100 dark:border-slate-800">
            <Bell className="w-16 h-16 text-slate-200 mx-auto mb-4" />
            <p className="text-slate-400 font-bold text-xl">No active announcements</p>
            <p className="text-slate-400 mt-1">Check back later for news and updates.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UpdatesView;

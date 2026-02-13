
import React, { useState } from 'react';
import { Search, UserMinus, Shield, Trash2, ArrowDownCircle } from 'lucide-react';
import { UserProfile, UserRole } from '../../types';

interface ManageUsersProps {
  users: UserProfile[];
  onUpdateUsers: (users: UserProfile[]) => void;
  currentUserEmail: string;
  superAdminEmail: string;
}

const ManageUsers: React.FC<ManageUsersProps> = ({ users, onUpdateUsers, currentUserEmail, superAdminEmail }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = users.filter(u => 
    u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleRole = (email: string) => {
    if (email.toLowerCase() === superAdminEmail.toLowerCase()) return alert("Super Admin role cannot be modified.");
    onUpdateUsers(users.map(u => {
      if (u.email.toLowerCase() === email.toLowerCase()) {
        return { ...u, role: u.role === UserRole.ADMIN ? UserRole.STUDENT : UserRole.ADMIN };
      }
      return u;
    }));
  };

  const removeUser = (email: string) => {
    if (email.toLowerCase() === currentUserEmail.toLowerCase()) return alert("You cannot delete yourself.");
    if (email.toLowerCase() === superAdminEmail.toLowerCase()) return alert("Super Admin cannot be deleted.");
    if (confirm(`Are you sure you want to remove this user?`)) {
      onUpdateUsers(users.filter(u => u.email.toLowerCase() !== email.toLowerCase()));
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black dark:text-white">Session Users</h1>
          <p className="text-slate-500">Managing {users.length} active platform participants.</p>
        </div>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input placeholder="Search users..." className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-800/50">
            <tr>
              <th className="px-8 py-5 text-xs font-black uppercase text-slate-500">Student</th>
              <th className="px-8 py-5 text-xs font-black uppercase text-slate-500">Role</th>
              <th className="px-8 py-5 text-xs font-black uppercase text-slate-500">College</th>
              <th className="px-8 py-5 text-xs font-black uppercase text-slate-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.map(u => (
              <tr key={u.email} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">{u.fullName ? u.fullName.charAt(0) : '?'}</div>
                    <div>
                      <p className="font-bold dark:text-white">{u.fullName || 'Unset'}</p>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${u.role === UserRole.ADMIN ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-8 py-6">
                  <p className="text-xs font-medium dark:text-slate-400">{u.institution || 'No Institution Set'}</p>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                     <button onClick={() => toggleRole(u.email)} title={u.role === UserRole.ADMIN ? "Demote to Student" : "Promote to Admin"} className="p-2 text-indigo-400 hover:text-indigo-600">
                       {u.role === UserRole.ADMIN ? <ArrowDownCircle className="w-5 h-5" /> : <Shield className="w-5 h-5" />}
                     </button>
                     <button onClick={() => removeUser(u.email)} title="Delete User" className="p-2 text-rose-400 hover:text-rose-600"><Trash2 className="w-5 h-5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;


import React, { useState } from 'react';
import { Quiz, QuizType, Question } from '../../types';
import { 
  Plus, 
  Trash2, 
  Type, 
  Image as ImageIcon, 
  Headphones, 
  Video, 
  Clock, 
  PlusCircle, 
  X,
  Save,
  Upload,
  Zap,
  CheckCircle,
  FileAudio,
  FileVideo
} from 'lucide-react';

interface ManageQuizzesProps {
  quizzes: Quiz[];
  onQuizzesChange: (quizzes: Quiz[]) => void;
  onDelete: (id: string) => void;
}

const ManageQuizzes: React.FC<ManageQuizzesProps> = ({ quizzes, onQuizzesChange, onDelete }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newQuiz, setNewQuiz] = useState<Partial<Quiz>>({
    title: '',
    description: '',
    type: QuizType.TEXT,
    difficulty: 'Medium',
    deadline: new Date(Date.now() + 604800000).toISOString().split('T')[0],
    questions: []
  });

  const [currentQuestion, setCurrentQuestion] = useState<Partial<Question>>({
    text: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    points: 10,
    timeLimit: 30
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentQuestion({ ...currentQuestion, mediaUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddQuestion = () => {
    if (!currentQuestion.text) return;
    const question: Question = {
      id: Math.random().toString(36).substr(2, 9),
      text: currentQuestion.text as string,
      options: currentQuestion.options as string[],
      correctAnswer: currentQuestion.correctAnswer as number,
      points: currentQuestion.points as number,
      timeLimit: currentQuestion.timeLimit as number,
      mediaUrl: currentQuestion.mediaUrl
    };
    setNewQuiz(prev => ({ ...prev, questions: [...(prev.questions || []), question] }));
    setCurrentQuestion({ text: '', options: ['', '', '', ''], correctAnswer: 0, points: 10, timeLimit: 30, mediaUrl: undefined });
  };

  const handleSaveQuiz = () => {
    if (!newQuiz.title || (newQuiz.questions?.length || 0) === 0) return;
    const quiz: Quiz = {
      id: Math.random().toString(36).substr(2, 9),
      ...newQuiz,
      createdBy: 'Admin',
      createdAt: new Date().toISOString()
    } as Quiz;
    onQuizzesChange([quiz, ...quizzes]);
    setIsAdding(false);
  };

  const handleDeleteQuiz = (id: string) => {
    if (confirm("Permanently delete this quiz and all its results?")) {
      onDelete(id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-20 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-indigo-600 rounded-[1.5rem] shadow-xl shadow-indigo-100">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-black dark:text-white tracking-tight">Assessment Studio</h1>
            <p className="text-slate-500 font-medium">Design and deploy high-fidelity assessments.</p>
          </div>
        </div>
        {!isAdding && (
          <button onClick={() => setIsAdding(true)} className="flex items-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-2xl shadow-indigo-100 active:scale-95 transition-all">
            <Plus className="w-6 h-6" /> Create New Quiz
          </button>
        )}
      </div>

      {isAdding && (
        <div className="bg-white dark:bg-slate-900 rounded-[3.5rem] border-2 border-indigo-600 overflow-hidden shadow-2xl animate-in slide-in-from-top-12 duration-500">
          <div className="p-10 lg:p-14 space-y-12">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-black dark:text-white">New Assessment Blueprint</h2>
              <button onClick={() => setIsAdding(false)} className="p-3 text-slate-400 hover:text-rose-600 transition-colors bg-slate-50 dark:bg-slate-800 rounded-2xl"><X className="w-8 h-8" /></button>
            </div>

            <div className="grid lg:grid-cols-2 gap-16">
              <div className="space-y-8">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Quiz Name</label>
                  <input placeholder="Enter assessment name..." value={newQuiz.title} onChange={e => setNewQuiz({...newQuiz, title: e.target.value})} className="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl font-black text-xl outline-none focus:ring-4 focus:ring-indigo-500/10 dark:text-white" />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Description</label>
                  <textarea rows={4} placeholder="What should students know before starting?" value={newQuiz.description} onChange={e => setNewQuiz({...newQuiz, description: e.target.value})} className="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl outline-none focus:ring-4 focus:ring-indigo-500/10 dark:text-white resize-none font-medium" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Input Modality</label>
                    <select value={newQuiz.type} onChange={e => setNewQuiz({...newQuiz, type: e.target.value as QuizType})} className="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl font-black outline-none focus:ring-4 focus:ring-indigo-500/10 dark:text-white cursor-pointer">
                      <option value={QuizType.TEXT}>Pure Text</option>
                      <option value={QuizType.IMAGE}>Visual Analysis</option>
                      <option value={QuizType.AUDIO}>Audio Analysis</option>
                      <option value={QuizType.VIDEO}>Video Observation</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Submission Deadline</label>
                    <input type="date" value={newQuiz.deadline} onChange={e => setNewQuiz({...newQuiz, deadline: e.target.value})} className="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl font-black outline-none focus:ring-4 focus:ring-indigo-500/10 dark:text-white" />
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/40 p-10 rounded-[3rem] border-2 border-dashed border-indigo-200 dark:border-indigo-900 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-indigo-600 font-black mb-8">
                    <PlusCircle className="w-6 h-6" />
                    ITEM CONFIGURATION
                  </div>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Prompt / Question Text</label>
                      <textarea 
                        placeholder="Type your question here (multi-line supported)..." 
                        rows={4}
                        value={currentQuestion.text} 
                        onChange={e => setCurrentQuestion({...currentQuestion, text: e.target.value})} 
                        className="w-full px-6 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl outline-none font-bold text-slate-900 dark:text-white resize-none shadow-sm focus:ring-2 focus:ring-indigo-500" 
                      />
                    </div>
                    
                    {newQuiz.type !== QuizType.TEXT && (
                      <div className="relative">
                        <input 
                          type="file" 
                          accept={newQuiz.type === QuizType.IMAGE ? "image/*" : newQuiz.type === QuizType.AUDIO ? "audio/*" : "video/*"} 
                          onChange={handleFileUpload} 
                          className="hidden" 
                          id="file-upload" 
                        />
                        <label htmlFor="file-upload" className={`flex flex-col items-center justify-center gap-3 w-full p-8 border-4 border-dashed rounded-[2rem] transition-all cursor-pointer ${currentQuestion.mediaUrl ? 'bg-emerald-50 border-emerald-400 text-emerald-600' : 'bg-white dark:bg-slate-900 border-indigo-100 dark:border-slate-800 text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20'}`}>
                          {currentQuestion.mediaUrl ? (
                            <>
                              <CheckCircle className="w-10 h-10" />
                              <span className="font-black">ASSET SECURED</span>
                            </>
                          ) : (
                            <>
                              {newQuiz.type === QuizType.AUDIO ? <FileAudio className="w-10 h-10" /> : newQuiz.type === QuizType.VIDEO ? <FileVideo className="w-10 h-10" /> : <Upload className="w-10 h-10" />}
                              <span className="font-black uppercase tracking-widest text-[10px]">Attach {newQuiz.type} Asset</span>
                            </>
                          )}
                        </label>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4">
                      {currentQuestion.options?.map((opt, idx) => (
                        <div key={idx} className="relative flex gap-3">
                           <textarea 
                             placeholder={`Response Option ${idx + 1}`} 
                             rows={1}
                             value={opt} 
                             onChange={e => {
                               const opts = [...(currentQuestion.options || [])];
                               opts[idx] = e.target.value;
                               setCurrentQuestion({...currentQuestion, options: opts});
                             }} 
                             className={`flex-1 px-5 py-3 bg-white dark:bg-slate-900 border-2 rounded-2xl text-sm font-bold dark:text-white outline-none transition-all resize-none ${currentQuestion.correctAnswer === idx ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-100 dark:border-slate-800'}`} 
                           />
                           <button 
                             onClick={() => setCurrentQuestion({...currentQuestion, correctAnswer: idx})} 
                             className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center font-black transition-all flex-shrink-0 ${currentQuestion.correctAnswer === idx ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'}`}
                           >
                             {idx + 1}
                           </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <button onClick={handleAddQuestion} className="w-full mt-10 py-5 bg-white dark:bg-indigo-600 text-indigo-600 dark:text-white border-2 border-indigo-600 rounded-2xl font-black text-lg hover:bg-indigo-600 hover:text-white transition-all shadow-lg active:scale-95">
                  Secure Question
                </button>
              </div>
            </div>

            <div className="pt-12 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
               <div className="flex items-center gap-6">
                 <div className="px-5 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl">
                   <span className="text-xs font-black text-slate-400 uppercase tracking-widest mr-2">Items Pool:</span>
                   <span className="font-black dark:text-white text-lg">{newQuiz.questions?.length || 0}</span>
                 </div>
               </div>
               <button onClick={handleSaveQuiz} disabled={(newQuiz.questions?.length || 0) === 0} className="px-16 py-6 bg-indigo-600 text-white rounded-[2rem] font-black text-2xl shadow-2xl shadow-indigo-200 disabled:opacity-30 disabled:translate-y-0 hover:-translate-y-1 transition-all active:scale-95">
                 DEPLOY ASSESSMENT
               </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10">
        {quizzes.length > 0 ? quizzes.map((quiz) => (
          <div key={quiz.id} className="group p-8 rounded-[3rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:shadow-2xl transition-all relative overflow-hidden flex flex-col h-full active:scale-[0.98]">
            <div className="flex items-start justify-between mb-8">
              <div className="p-4 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 rounded-2xl">
                 {quiz.type === QuizType.IMAGE ? <ImageIcon /> : quiz.type === QuizType.AUDIO ? <Headphones /> : quiz.type === QuizType.VIDEO ? <Video /> : <Type />}
              </div>
              <button onClick={() => handleDeleteQuiz(quiz.id)} className="p-2 text-slate-300 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-6 h-6" /></button>
            </div>
            <h3 className="text-2xl font-black dark:text-white mb-3 tracking-tight leading-tight">{quiz.title}</h3>
            <p className="text-sm text-slate-500 font-medium line-clamp-2 mb-8 flex-1">{quiz.description}</p>
            <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
               <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                 <Clock className="w-3 h-3" /> {quiz.questions.length} Questions
               </div>
               <span className="px-3 py-1 bg-slate-50 dark:bg-slate-800 text-[10px] font-black uppercase rounded-lg dark:text-slate-400 border border-slate-100 dark:border-slate-700">{quiz.type}</span>
            </div>
          </div>
        )) : (
          <div className="col-span-full py-24 text-center bg-white dark:bg-slate-900 rounded-[3rem] border-2 border-dashed border-slate-100 dark:border-slate-800">
            <PlusCircle className="w-16 h-16 text-slate-200 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-400">Inventory is Empty</h3>
            <p className="text-slate-400">Launch a new multimodal assessment to begin.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageQuizzes;

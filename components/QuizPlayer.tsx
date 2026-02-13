
import React, { useState, useEffect, useRef } from 'react';
import { Quiz, Question, QuizResult, UserProfile, QuizType } from '../types';
import { generateAIResultFeedback } from '../services/gemini';
import { 
  Clock, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  XCircle, 
  Loader2, 
  Trophy, 
  Lightbulb, 
  Target,
  ArrowRight,
  Volume2,
  Zap,
  RefreshCcw
} from 'lucide-react';

interface QuizPlayerProps {
  quiz: Quiz;
  user: UserProfile;
  onComplete: (result: QuizResult) => void;
  onCancel: () => void;
}

const QuizPlayer: React.FC<QuizPlayerProps> = ({ quiz, user, onComplete, onCancel }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(quiz.questions.length).fill(-1));
  const [timeLeft, setTimeLeft] = useState(quiz.questions[0].timeLimit);
  const [isFinished, setIsFinished] = useState(false);
  const [startTime] = useState(Date.now());
  const [aiLoading, setAiLoading] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [mediaError, setMediaError] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentQuestion = quiz.questions[currentQuestionIndex];

  // Timer logic
  useEffect(() => {
    if (isFinished || aiLoading) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleNext();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [currentQuestionIndex, isFinished, aiLoading]);

  // Fix for 'stuck' media: Explicitly load and play on question/media change
  useEffect(() => {
    setMediaError(false);
    
    const playMedia = async () => {
      try {
        if (quiz.type === QuizType.VIDEO && videoRef.current) {
          videoRef.current.load();
          await videoRef.current.play();
        } else if (quiz.type === QuizType.AUDIO && audioRef.current) {
          audioRef.current.load();
          await audioRef.current.play();
        }
      } catch (err) {
        console.warn("Autoplay was prevented or media failed to load. Interaction may be required.");
      }
    };

    playMedia();
  }, [currentQuestionIndex, quiz.type]);

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setTimeLeft(quiz.questions[currentQuestionIndex + 1].timeLimit);
    } else finishQuiz();
  };

  const finishQuiz = async () => {
    setIsFinished(true);
    setAiLoading(true);
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    const score = answers.reduce((acc, ans, idx) => ans === quiz.questions[idx].correctAnswer ? acc + quiz.questions[idx].points : acc, 0);
    const totalPoints = quiz.questions.reduce((acc, q) => acc + q.points, 0);

    const quizResult: QuizResult = {
      id: Math.random().toString(36).substr(2, 9),
      quizId: quiz.id,
      userId: user.email,
      userName: user.fullName,
      userEmail: user.email,
      score,
      totalPoints,
      timeTaken,
      completedAt: new Date().toISOString(),
      answers: answers.map((ans, idx) => ({
        questionId: quiz.questions[idx].id,
        selectedOption: ans,
        isCorrect: ans === quiz.questions[idx].correctAnswer
      }))
    };

    const aiFeedback = await generateAIResultFeedback(quizResult, quiz);
    quizResult.aiFeedback = aiFeedback;
    setResult(quizResult);
    setAiLoading(false);
  };

  const MediaPanel = () => {
    if (!currentQuestion.mediaUrl) {
      return (
        <div className="h-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center p-12 text-center">
          <p className="text-slate-400 font-bold">Standard Text Question</p>
        </div>
      );
    }

    return (
      <div className="h-full bg-slate-900 flex items-center justify-center p-6 relative group overflow-hidden">
        {quiz.type === QuizType.IMAGE && (
          <img 
            src={currentQuestion.mediaUrl} 
            className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl animate-in zoom-in-95 duration-500" 
            alt="Assessment material"
            onError={() => setMediaError(true)}
          />
        )}
        {quiz.type === QuizType.VIDEO && (
          <div className="w-full h-full flex items-center justify-center">
            <video 
              ref={videoRef}
              src={currentQuestion.mediaUrl} 
              controls 
              playsInline
              className="max-w-full max-h-full rounded-2xl shadow-2xl animate-in zoom-in-95 duration-500" 
              onError={() => setMediaError(true)}
            />
          </div>
        )}
        {quiz.type === QuizType.AUDIO && (
          <div className="text-center p-12 bg-indigo-600 rounded-[3rem] shadow-2xl animate-in zoom-in-95 duration-500 w-full max-w-md">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Volume2 className="w-12 h-12 text-white" />
            </div>
            <h4 className="text-xl font-black text-white mb-6">Listen Carefully</h4>
            <audio 
              ref={audioRef}
              src={currentQuestion.mediaUrl} 
              controls 
              className="mx-auto w-full" 
              onError={() => setMediaError(true)}
            />
          </div>
        )}
        
        {mediaError && (
          <div className="absolute inset-0 bg-slate-900/90 flex flex-col items-center justify-center p-8 text-center z-20">
            <RefreshCcw className="w-12 h-12 text-rose-500 mb-4 animate-spin-slow" />
            <p className="text-white font-bold mb-2">Media Buffer Error</p>
            <p className="text-slate-400 text-sm">Failed to stream multimedia asset. Please ensure the file is valid.</p>
          </div>
        )}

        <div className="absolute top-6 left-6 px-4 py-2 bg-black/40 backdrop-blur-md rounded-xl text-white text-[10px] font-black uppercase tracking-widest border border-white/20">
          Source Modality: {quiz.type}
        </div>
      </div>
    );
  };

  if (aiLoading) {
    return (
      <div className="fixed inset-0 bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 z-50">
        <Loader2 className="w-20 h-20 text-indigo-600 animate-spin mb-8" />
        <h2 className="text-3xl font-black mb-4 dark:text-white">Analyzing Your Response...</h2>
        <p className="text-slate-500 text-center max-w-sm">Generating personalized feedback using the Gemini AI pedagogical engine.</p>
      </div>
    );
  }

  if (result) {
    return (
      <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
        <div className="p-12 bg-white dark:bg-slate-900 rounded-[3.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-indigo-100">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-black mb-4 dark:text-white tracking-tight">Assessment Complete</h1>
          <p className="text-xl text-slate-400 font-medium mb-12">See how you performed against the curriculum</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            <div className="p-8 bg-slate-50 dark:bg-slate-800 rounded-[2rem]">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Score</p>
              <p className="text-3xl font-black text-indigo-600">{result.score}/{result.totalPoints}</p>
            </div>
            <div className="p-8 bg-slate-50 dark:bg-slate-800 rounded-[2rem]">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Accuracy</p>
              <p className="text-3xl font-black text-emerald-600">{Math.round((result.score / result.totalPoints) * 100)}%</p>
            </div>
            <div className="p-8 bg-slate-50 dark:bg-slate-800 rounded-[2rem]">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Time</p>
              <p className="text-3xl font-black text-amber-600">{result.timeTaken}s</p>
            </div>
            <div className="p-8 bg-slate-50 dark:bg-slate-800 rounded-[2rem]">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Status</p>
              <p className="text-3xl font-black text-rose-500">Validated</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 text-left">
             <div className="space-y-6">
                <div className="p-8 bg-emerald-50 dark:bg-emerald-900/10 rounded-[2.5rem] border border-emerald-100 dark:border-emerald-800/50">
                  <h4 className="flex items-center gap-2 text-emerald-600 font-black uppercase tracking-widest text-xs mb-4"><CheckCircle2 className="w-5 h-5" /> Key Strengths</h4>
                  <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">{result.aiFeedback?.strengths}</p>
                </div>
                <div className="p-8 bg-rose-50 dark:bg-rose-900/10 rounded-[2.5rem] border border-rose-100 dark:border-rose-800/50">
                  <h4 className="flex items-center gap-2 text-rose-600 font-black uppercase tracking-widest text-xs mb-4"><Target className="w-5 h-5" /> Improvement Areas</h4>
                  <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">{result.aiFeedback?.weaknesses}</p>
                </div>
             </div>
             <div className="p-10 bg-indigo-600 text-white rounded-[3rem] shadow-xl shadow-indigo-100 flex flex-col justify-between">
                <div>
                  <h4 className="flex items-center gap-2 text-indigo-100 font-black uppercase tracking-widest text-xs mb-6"><Lightbulb className="w-5 h-5" /> AI Pedagogical Path</h4>
                  <p className="text-xl font-bold leading-relaxed mb-8">"{result.aiFeedback?.suggestions}"</p>
                  <div className="flex flex-wrap gap-2">
                    {result.aiFeedback?.topics.map((t, i) => (
                      <span key={i} className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-xl text-xs font-black uppercase tracking-tighter border border-white/20">{t}</span>
                    ))}
                  </div>
                </div>
                <button onClick={() => onComplete(result)} className="mt-12 w-full py-5 bg-white text-indigo-600 rounded-2xl font-black text-xl hover:bg-slate-50 active:scale-95 transition-all flex items-center justify-center gap-3">
                  Back to Hub <ArrowRight className="w-6 h-6" />
                </button>
             </div>
          </div>
        </div>
      </div>
    );
  }

  const isMultimedia = quiz.type !== QuizType.TEXT;

  return (
    <div className={`mx-auto h-[calc(100vh-140px)] min-h-[600px] flex flex-col animate-in slide-in-from-bottom-8 duration-500`}>
      <div className="flex items-center justify-between mb-6 bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-4">
           <div className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-100"><Zap className="w-5 h-5" /></div>
           <div>
             <h2 className="text-xl font-black dark:text-white leading-tight truncate max-w-md">{quiz.title}</h2>
             <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Question {currentQuestionIndex + 1} of {quiz.questions.length}</p>
           </div>
        </div>
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-black text-lg transition-colors ${timeLeft < 10 ? 'bg-rose-50 text-rose-600 animate-pulse' : 'bg-slate-100 text-slate-700'}`}>
            <Clock className="w-6 h-6" />
            {timeLeft}s
          </div>
          <button onClick={onCancel} className="p-3 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all"><XCircle className="w-7 h-7" /></button>
        </div>
      </div>

      <div className={`flex-1 flex flex-col lg:flex-row overflow-hidden rounded-[3.5rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl`}>
        {isMultimedia && (
          <div className="lg:w-1/2 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800">
            <MediaPanel />
          </div>
        )}
        
        <div className={`flex-1 flex flex-col ${isMultimedia ? 'lg:w-1/2' : 'w-full max-w-4xl mx-auto'}`}>
          <div className="flex-1 overflow-y-auto p-8 lg:p-12 custom-scrollbar">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-10 leading-relaxed whitespace-pre-wrap">
              {currentQuestion.text}
            </h3>

            <div className="space-y-4">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    const newAnswers = [...answers];
                    newAnswers[currentQuestionIndex] = idx;
                    setAnswers(newAnswers);
                  }}
                  className={`w-full p-6 text-left rounded-[2rem] border-2 transition-all font-black flex items-center justify-between group active:scale-[0.98] ${
                    answers[currentQuestionIndex] === idx 
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' 
                      : 'border-slate-100 dark:border-slate-800 hover:border-indigo-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span className="text-lg whitespace-pre-wrap pr-4">{option}</span>
                  <div className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                    answers[currentQuestionIndex] === idx ? 'border-indigo-600 bg-indigo-600 text-white scale-110 shadow-lg' : 'border-slate-200 dark:border-slate-700'
                  }`}>
                    {idx + 1}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-8 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <button
              disabled={currentQuestionIndex === 0}
              onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
              className="flex items-center gap-2 px-8 py-4 font-black text-slate-400 disabled:opacity-30 hover:text-indigo-600 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" /> PREV
            </button>
            <button
              onClick={handleNext}
              className="flex items-center gap-3 px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black text-xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
            >
              {currentQuestionIndex === quiz.questions.length - 1 ? 'FINISH' : 'NEXT'}
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizPlayer;

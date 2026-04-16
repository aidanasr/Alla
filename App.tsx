
import React, { useState, useEffect } from 'react';
import { User, UserRole, AttendanceRecord, Progress, ModuleAxis } from './types';
import { storageService } from './services/storage';
import { MODULES } from './constants';
import { 
  Users, 
  BookOpen, 
  BarChart3, 
  LogOut, 
  PlayCircle, 
  ChevronLeft, 
  ChevronRight, 
  GraduationCap,
  Home,
  Star,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Heart,
  ArrowRight,
  ArrowLeft,
  Image as ImageIcon,
  Sparkles,
  Trophy,
  Target,
  Menu,
  X
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

// --- Sub-components ---

const Login: React.FC<{ onLogin: (u: User) => void }> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.STUDENT);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const user: User = { id: Date.now().toString(), name, role };
    storageService.addAttendance(user.id, user.name);
    onLogin(user);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-purple-50 p-4 relative overflow-hidden">
      <div className="absolute top-20 right-20 w-64 h-64 bg-pink-200/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-64 h-64 bg-purple-200/30 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="max-w-md w-full bg-white/80 backdrop-blur-xl rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-8 md:p-10 border border-white/50 relative z-10">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-tr from-pink-500 to-orange-400 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl rotate-6 transform transition-transform duration-500">
            <GraduationCap className="text-white w-12 h-12" />
          </div>
          <h1 className="text-3xl font-black text-gray-800 tracking-tight">برنامج تثقيفي غذائي</h1>
          <p className="text-gray-500 mt-2 font-bold text-sm">رحلتكِ نحو صحة أجمل تبدأ هنا ✨</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2 text-right">
            <label className="block text-sm font-bold text-gray-600 px-2">اكتبي اسمكِ الجميل</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl bg-white border-2 border-pink-50 focus:border-pink-300 outline-none transition-all shadow-sm text-right font-bold text-lg"
              placeholder="اسم التلميذة..."
            />
          </div>

          <div className="flex gap-3 p-1 bg-gray-100 rounded-2xl">
            <button 
              type="button"
              onClick={() => setRole(UserRole.STUDENT)}
              className={`flex-1 py-3 px-2 rounded-xl transition-all font-bold text-sm ${role === UserRole.STUDENT ? 'bg-white text-pink-600 shadow-sm' : 'text-gray-400'}`}
            >
              طالبة
            </button>
            <button 
              type="button"
              onClick={() => setRole(UserRole.ADMIN)}
              className={`flex-1 py-3 px-2 rounded-xl transition-all font-bold text-sm ${role === UserRole.ADMIN ? 'bg-white text-purple-600 shadow-sm' : 'text-gray-400'}`}
            >
              الباحثة
            </button>
          </div>

          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 active:scale-95 text-white font-black py-5 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-3 text-xl"
          >
            دخول الآن <ChevronLeft size={24} />
          </button>
        </form>
      </div>
    </div>
  );
};

const Quiz: React.FC<{ module: ModuleAxis; onComplete: (score: number) => void }> = ({ module, onComplete }) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleAnswer = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    const correct = idx === module.quiz[currentQ].correctAnswer;
    setIsCorrect(correct);
    setTimeout(() => {
      if (correct) setScore(s => s + 1);
      if (currentQ < module.quiz.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setFinished(true);
        onComplete(score + (correct ? 1 : 0));
      }
    }, 1200);
  };

  if (finished) {
    return (
      <div className="text-center p-8 md:p-12 bg-gradient-to-b from-green-50 to-white rounded-[40px] border-2 border-green-100 animate-bounce-short">
        <div className="text-6xl md:text-7xl mb-6">🎉</div>
        <h3 className="text-2xl md:text-3xl font-bold text-green-800 mb-3">رائع جداً يا بطلة!</h3>
        <p className="text-green-600 mb-6">لقد أكملتِ نشاط هذا المحور بنجاح.</p>
        <div className="inline-flex items-center gap-4 bg-white px-8 py-4 rounded-full shadow-md border border-green-50">
          <Star className="text-yellow-400 fill-yellow-400" />
          <span className="text-2xl font-black text-green-700">{score} / {module.quiz.length}</span>
        </div>
      </div>
    );
  }

  const q = module.quiz[currentQ];
  return (
    <div className="space-y-6 animate-fade-in bg-white p-6 md:p-8 rounded-[35px] shadow-sm border border-gray-100">
      <div className="flex justify-between items-center">
        <div className="flex gap-1">
          {module.quiz.map((_, i) => (
            <div key={i} className={`h-2 w-6 md:w-8 rounded-full transition-all ${i === currentQ ? 'bg-pink-500 w-10 md:w-12' : i < currentQ ? 'bg-green-400' : 'bg-gray-100'}`}></div>
          ))}
        </div>
        <span className="text-xs font-bold text-gray-400">سؤال {currentQ + 1} / {module.quiz.length}</span>
      </div>
      <h3 className="text-xl md:text-2xl font-bold text-gray-800 leading-relaxed text-right">{q.question}</h3>
      <div className="grid gap-3">
        {q.options.map((opt, idx) => {
          let variant = "border-gray-100 hover:border-pink-200 active:bg-pink-50";
          if (selectedOption === idx) {
            variant = isCorrect ? "border-green-500 bg-green-50 text-green-700" : "border-red-500 bg-red-50 text-red-700";
          } else if (selectedOption !== null && idx === q.correctAnswer) {
            variant = "border-green-500 bg-green-50 text-green-700";
          }
          return (
            <button
              key={idx}
              disabled={selectedOption !== null}
              onClick={() => handleAnswer(idx)}
              className={`text-right px-6 py-4 rounded-[20px] border-2 transition-all font-bold text-md flex justify-between items-center group ${variant}`}
            >
              <span className="flex-1">{opt}</span>
              {selectedOption === idx && (isCorrect ? <CheckCircle2 className="text-green-500 flex-shrink-0 mr-2" /> : <AlertCircle className="text-red-500 flex-shrink-0 mr-2" />)}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const AdminDashboard: React.FC = () => {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  useEffect(() => { setRecords(storageService.getAttendance()); }, []);
  const statsByDay = records.reduce((acc: any, curr) => {
    const day = new Date(curr.timestamp).toLocaleDateString('ar-EG', { weekday: 'short' });
    acc[day] = (acc[day] || 0) + 1;
    return acc;
  }, {});
  const chartData = Object.keys(statsByDay).map(day => ({ name: day, count: statsByDay[day] }));
  const COLORS = ['#EC4899', '#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-8 animate-fade-in pb-24">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-700 p-8 md:p-10 rounded-[40px] text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 text-right">
          <h2 className="text-2xl md:text-3xl font-black mb-2">لوحة التحكم والمتابعة</h2>
          <p className="text-purple-100 opacity-80 text-sm">نظرة عامة على حضور الطالبات وتفاعلهن</p>
        </div>
        <BarChart3 size={150} className="absolute -left-10 -bottom-10 opacity-10 rotate-12" />
      </div>
      
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-[35px] shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-6 text-gray-700 text-right">الحضور الأسبوعي</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f9fafb'}} contentStyle={{ borderRadius: '20px', border: 'none' }} />
                <Bar dataKey="count" radius={[8, 8, 8, 8]} barSize={30}>
                  {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white p-6 md:p-8 rounded-[35px] shadow-sm border border-gray-100 flex flex-col max-h-[400px]">
          <h3 className="text-lg font-bold mb-4 text-gray-700 text-right">سجل الدخول الأخير</h3>
          <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
            {records.slice().reverse().map((r, i) => (
              <div key={i} className="p-3 bg-gray-50 rounded-2xl flex items-center justify-between group hover:bg-pink-50 transition-colors">
                <p className="text-[10px] text-gray-400 font-bold">{new Date(r.timestamp).toLocaleTimeString('ar-EG', {hour: '2-digit', minute:'2-digit'})}</p>
                <div className="flex items-center gap-3">
                  <p className="font-bold text-gray-800 text-xs">{r.userName}</p>
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center font-black text-purple-500 text-xs shadow-sm">{r.userName.charAt(0)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'modules' | 'stats'>('home');
  const [currentModuleId, setCurrentModuleId] = useState<string | null>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [userProgress, setUserProgress] = useState<Progress[]>([]);

  useEffect(() => {
    if (user && user.role === UserRole.STUDENT) {
      setUserProgress(storageService.getUserProgress(user.id));
    }
  }, [user]);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  const handleLogout = () => { 
    setUser(null); 
    setActiveTab('home'); 
    setCurrentModuleId(null); 
  };
  
  const handleQuizComplete = (score: number) => {
    if (user && currentModuleId) {
      const p: Progress = { userId: user.id, moduleId: currentModuleId, completed: true, score };
      storageService.updateProgress(p);
      setUserProgress(storageService.getUserProgress(user.id));
    }
  };

  const renderContent = () => {
    if (activeTab === 'stats' && user?.role === UserRole.ADMIN) return <AdminDashboard />;

    if (activeTab === 'modules') {
      if (currentModuleId) {
        const module = MODULES.find(m => m.id === currentModuleId);
        if (!module) return null;
        const currentSlide = module.slides[currentSlideIndex];

        return (
          <div className="max-w-4xl mx-auto p-4 md:p-8 animate-slide-up pb-32">
            <button 
              onClick={() => { setCurrentModuleId(null); setCurrentSlideIndex(0); }}
              className="flex items-center gap-2 text-pink-600 font-black mb-6 hover:-translate-x-1 transition-transform py-2 px-5 bg-pink-50 rounded-full w-fit text-sm"
            >
              <ChevronRight size={18} /> العودة للمحاور
            </button>
            
            <div className="bg-white rounded-[40px] shadow-xl border border-pink-50 overflow-hidden">
              <div className={`p-8 md:p-12 ${module.color} flex flex-col items-center gap-6 relative`}>
                <div className="flex flex-col items-center gap-4 relative z-10 text-center">
                  <span className="text-6xl filter drop-shadow-md animate-float">{module.icon}</span>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-black">{module.title}</h2>
                    <div className="mt-2 inline-flex items-center gap-2 bg-white/30 px-4 py-1 rounded-full text-xs font-bold">
                       شريحة {currentSlideIndex + 1} من {module.slides.length}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-12 space-y-10">
                {/* Slide Media Area */}
                <div className="space-y-8">
                  <div className="relative rounded-[35px] overflow-hidden aspect-[4/3] md:aspect-video shadow-lg ring-4 ring-pink-50">
                    {currentSlide.imageUrl ? (
                      <img 
                        src={currentSlide.imageUrl} 
                        className="w-full h-full object-cover"
                        alt={currentSlide.subtitle}
                        onError={(e) => (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800'}
                      />
                    ) : (
                      <div className="w-full h-full bg-pink-50 flex items-center justify-center text-pink-300">
                        <ImageIcon size={48} />
                      </div>
                    )}
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-3 justify-end border-r-4 border-pink-500 pr-4">
                      <h3 className="text-xl md:text-2xl font-black text-gray-800 text-right leading-tight">{currentSlide.subtitle}</h3>
                    </div>
                    
                    <div className="grid gap-3">
                      {currentSlide.points.map((p, i) => (
                        <div key={i} className="flex gap-3 p-4 bg-gray-50/50 rounded-2xl border border-gray-100 items-start hover:bg-white transition-colors">
                          <p className="text-sm md:text-md font-bold text-gray-700 leading-relaxed text-right flex-1">{p}</p>
                          <div className="w-6 h-6 rounded-lg bg-pink-500 flex-shrink-0 flex items-center justify-center font-black text-white text-xs shadow-sm">{i+1}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Video Option if first slide */}
                {currentSlideIndex === 0 && module.videoUrl && (
                  <div className="pt-8 border-t border-gray-100">
                    <div className="bg-purple-50 p-6 rounded-[30px] flex flex-col md:flex-row items-center justify-between gap-6">
                       <div className="text-center md:text-right">
                          <h4 className="text-lg font-black text-purple-800 mb-1">تابعي هذا الفيديو القصير</h4>
                          <p className="text-xs font-bold text-purple-600">فيديو توضيحي يشرح أهمية هذا المحور</p>
                       </div>
                       <a href={module.videoUrl} target="_blank" rel="noopener noreferrer" className="bg-purple-600 text-white px-6 py-3 rounded-2xl font-black flex items-center gap-2 hover:scale-105 transition-all text-sm">
                         <PlayCircle size={20} /> مشاهدة الفيديو
                       </a>
                    </div>
                  </div>
                )}

                {/* Navigation Controls */}
                <div className="flex justify-between items-center pt-8 border-t border-gray-100">
                  <button 
                    disabled={currentSlideIndex === 0}
                    onClick={() => { setCurrentSlideIndex(s => s - 1); window.scrollTo(0,0); }}
                    className={`flex items-center gap-2 px-6 py-4 rounded-2xl font-black transition-all text-sm ${currentSlideIndex === 0 ? 'opacity-20 text-gray-400' : 'bg-gray-100 text-gray-700 active:bg-gray-200'}`}
                  >
                    <ArrowRight size={18} /> السابقة
                  </button>
                  
                  {currentSlideIndex < module.slides.length - 1 ? (
                    <button 
                      onClick={() => { setCurrentSlideIndex(s => s + 1); window.scrollTo(0,0); }}
                      className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-pink-500 text-white font-black hover:bg-pink-600 shadow-lg active:scale-95 transition-all text-sm"
                    >
                      التالية <ArrowLeft size={18} />
                    </button>
                  ) : (
                    <div className="text-center">
                      <p className="text-[10px] font-black text-pink-500 mb-1">انتقلي للنشاط الآن! ✨</p>
                      <button className="bg-green-500 text-white px-8 py-4 rounded-2xl font-black shadow-lg hover:bg-green-600 transition-all text-sm">جاهزة للنشاط</button>
                    </div>
                  )}
                </div>

                {currentSlideIndex === module.slides.length - 1 && (
                  <div className="pt-16 border-t-2 border-dashed border-gray-100">
                    <div className="flex items-center gap-3 mb-6 justify-end">
                       <h3 className="text-xl font-black text-gray-800 text-right">نشاط المحور</h3>
                       <Lightbulb className="text-yellow-500 animate-pulse" size={24} />
                    </div>
                    <Quiz module={module} onComplete={handleQuizComplete} />
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      }

      return (
        <div className="max-w-7xl mx-auto p-6 md:p-12 animate-fade-in pb-32">
          <header className="mb-10 text-right">
            <h2 className="text-3xl font-black text-gray-800 mb-2">رحلة التعلم</h2>
            <p className="text-gray-400 text-sm font-bold">اختاري المحور الذي تودين البدء به اليوم ✨</p>
          </header>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.map((m) => {
              const progress = userProgress.find(p => p.moduleId === m.id);
              return (
                <button
                  key={m.id}
                  onClick={() => { setCurrentModuleId(m.id); setCurrentSlideIndex(0); }}
                  className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm hover:shadow-xl active:scale-95 transition-all text-right group relative flex flex-col h-full"
                >
                  <div className={`w-16 h-16 ${m.color} rounded-[22px] flex items-center justify-center text-4xl mb-6 shadow-inner group-hover:scale-110 transition-transform`}>
                    {m.icon}
                  </div>
                  <h3 className="text-xl font-black text-gray-800 mb-4">{m.title}</h3>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2 text-pink-500 font-black text-sm">
                      ابدأ الآن <ChevronLeft size={16} />
                    </div>
                    {progress?.completed && (
                      <div className="bg-green-50 text-green-600 px-3 py-1 rounded-xl text-[10px] font-black border border-green-100">
                        مكتمل ✓
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-7xl mx-auto p-4 md:p-10 space-y-12 animate-fade-in pb-32">
        {/* Mobile Background Deco */}
        <div className="absolute top-20 right-1/4 text-5xl opacity-5 animate-float pointer-events-none">🍓</div>
        <div className="absolute bottom-40 left-10 text-4xl opacity-5 animate-float-delayed pointer-events-none">🥦</div>

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-[#FF7EB3] via-[#FF758C] to-[#FF7EB3] rounded-[50px] p-8 md:p-20 text-white shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10">
            <div className="flex-1 text-center lg:text-right space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-5 py-2 rounded-full text-[10px] font-black border border-white/20 animate-pulse">
                <Sparkles size={14} /> كوني ملهمة زميلاتكِ
              </div>
              <h1 className="text-4xl md:text-8xl font-black leading-tight">
                برنامج <br className="hidden md:block"/> تثقيفي غذائي
              </h1>
              <p className="text-md md:text-2xl font-bold opacity-90 leading-relaxed max-w-xl mx-auto lg:mx-0">
                اكتشفي كيف تبنين جسداً قوياً وعقلاً ذكياً.. بقرارات بسيطة وصحية!
              </p>
              
              <div className="flex justify-center lg:justify-start pt-4">
                <button 
                  onClick={() => setActiveTab('modules')} 
                  className="bg-white text-[#FF758C] px-10 py-4 rounded-[22px] font-black text-lg shadow-xl active:scale-95 transition-all flex items-center gap-3"
                >
                  ابدئي رحلتكِ <ChevronLeft size={24} />
                </button>
              </div>
            </div>

            <div className="flex-shrink-0 relative">
               <div className="w-56 h-56 md:w-96 md:h-96 bg-white/10 backdrop-blur-2xl rounded-full border border-white/20 flex items-center justify-center shadow-inner relative animate-float">
                  <span className="text-[100px] md:text-[200px] select-none">🍓</span>
                  <div className="absolute inset-0 border-2 border-dashed border-white/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
               </div>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-8">
          {[
            {icon: <Target />, title: "أهداف واضحة", desc: "خطوات بسيطة لصحة أفضل.", color: "#3b82f6", light: "bg-blue-50"},
            {icon: <Heart />, title: "أناقة وصحة", desc: "الغذاء سر الجمال والنشاط.", color: "#ec4899", light: "bg-pink-50"},
            {icon: <Sparkles />, title: "أنشطة ذكية", desc: "تحديات ممتعة لجمع النقاط.", color: "#a855f7", light: "bg-purple-50"}
          ].map((f, i) => (
            <div key={i} className="bg-white p-6 rounded-[35px] shadow-sm border border-gray-100 text-center flex flex-col items-center">
              <div style={{backgroundColor: f.color}} className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg shadow-gray-200">
                {f.icon}
              </div>
              <h3 className="text-lg font-black mb-1 text-gray-800">{f.title}</h3>
              <p className="text-xs text-gray-400 font-bold">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAFAFB] flex flex-col md:flex-row font-tajawal selection:bg-pink-200 pb-20 md:pb-0">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-80 bg-white border-l border-gray-100 flex-col p-8 space-y-12 shadow-2xl z-40 relative">
        <div className="flex items-center gap-4 px-2 mb-4 justify-end">
          <span className="font-black text-2xl text-gray-800 tracking-tight text-right leading-tight">برنامج <br/> تثقيفي غذائي</span>
          <div className="w-12 h-12 bg-gradient-to-tr from-[#FF758C] to-[#FF7EB3] rounded-2xl flex items-center justify-center shadow-lg rotate-3">
            <GraduationCap className="text-white w-8 h-8" />
          </div>
        </div>
        <nav className="flex-1 space-y-3">
          <button onClick={() => { setActiveTab('home'); setCurrentModuleId(null); }} className={`w-full flex items-center justify-end gap-5 px-6 py-5 rounded-[24px] transition-all font-black text-lg ${activeTab === 'home' ? 'bg-pink-50 text-pink-600' : 'text-gray-400 hover:bg-gray-50'}`}>
            الرئيسية <Home size={24} />
          </button>
          <button onClick={() => { setActiveTab('modules'); setCurrentModuleId(null); }} className={`w-full flex items-center justify-end gap-5 px-6 py-5 rounded-[24px] transition-all font-black text-lg ${activeTab === 'modules' ? 'bg-pink-50 text-pink-600' : 'text-gray-400 hover:bg-gray-50'}`}>
            محاور البرنامج <BookOpen size={24} />
          </button>
          {user?.role === UserRole.ADMIN && (
            <button onClick={() => { setActiveTab('stats'); setCurrentModuleId(null); }} className={`w-full flex items-center justify-end gap-5 px-6 py-5 rounded-[24px] transition-all font-black text-lg ${activeTab === 'stats' ? 'bg-purple-50 text-purple-600' : 'text-gray-400 hover:bg-gray-50'}`}>
              الإحصائيات <BarChart3 size={24} />
            </button>
          )}
        </nav>
        <div className="pt-10 border-t border-gray-50 space-y-4">
          <button onClick={handleLogout} className="w-full flex items-center justify-end gap-5 px-6 py-4 rounded-[20px] text-red-500 hover:bg-red-50 transition-all font-black text-md">
            خروج <LogOut size={20} />
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden h-20 bg-white/80 backdrop-blur-xl sticky top-0 z-50 flex items-center px-6 border-b border-gray-100 justify-between">
         <div className="w-10 h-10 bg-pink-500 rounded-xl flex items-center justify-center text-white font-black shadow-sm">
            {user?.name.charAt(0)}
         </div>
         <div className="text-center">
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">برنامج تثقيفي</p>
            <p className="text-sm font-black text-pink-600 leading-none">غذائي صحي</p>
         </div>
         <button onClick={handleLogout} className="text-red-400 p-2">
            <LogOut size={20} />
         </button>
      </header>

      {/* Bottom Navigation for Mobile */}
      <nav className="md:hidden fixed bottom-6 left-6 right-6 h-18 bg-white/90 backdrop-blur-2xl rounded-[30px] shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-white/50 flex items-center justify-around px-4 z-50 ring-1 ring-black/5">
         <button 
           onClick={() => { setActiveTab('home'); setCurrentModuleId(null); window.scrollTo(0,0); }} 
           className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-all ${activeTab === 'home' ? 'text-pink-600 scale-110' : 'text-gray-400'}`}
         >
           <Home size={22} fill={activeTab === 'home' ? 'currentColor' : 'none'} />
           <span className="text-[10px] font-black">الرئيسية</span>
         </button>
         <button 
           onClick={() => { setActiveTab('modules'); setCurrentModuleId(null); window.scrollTo(0,0); }} 
           className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-all ${activeTab === 'modules' ? 'text-pink-600 scale-110' : 'text-gray-400'}`}
         >
           <BookOpen size={22} fill={activeTab === 'modules' ? 'currentColor' : 'none'} />
           <span className="text-[10px] font-black">المحاور</span>
         </button>
         {user?.role === UserRole.ADMIN && (
           <button 
             onClick={() => { setActiveTab('stats'); setCurrentModuleId(null); window.scrollTo(0,0); }} 
             className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-all ${activeTab === 'stats' ? 'text-purple-600 scale-110' : 'text-gray-400'}`}
           >
             <BarChart3 size={22} fill={activeTab === 'stats' ? 'currentColor' : 'none'} />
             <span className="text-[10px] font-black">الإحصائيات</span>
           </button>
         )}
      </nav>

      <main className="flex-1 overflow-y-auto bg-gray-50/10 custom-scrollbar">
        {/* Desktop Greeting Header */}
        <header className="hidden md:flex h-24 bg-white/60 backdrop-blur-xl sticky top-0 z-30 items-center px-10 border-b border-gray-100 justify-between">
          <div className="bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2">
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
             <span className="text-xs font-bold text-gray-500">متصلة الآن</span>
          </div>
          <div className="text-right">
             <p className="text-gray-800 font-black text-lg">أهلاً بكِ، <span className="text-pink-600">{user?.name}</span> ✨</p>
          </div>
        </header>

        <div className="w-full">
          {renderContent()}
        </div>
      </main>

      <style>{`
        @keyframes float { 0% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-15px) rotate(3deg); } 100% { transform: translateY(0px) rotate(0deg); } }
        @keyframes float-delayed { 0% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-12px) rotate(-3deg); } 100% { transform: translateY(0px) rotate(0deg); } }
        @keyframes bounce-short { 0%, 20%, 50%, 80%, 100% { transform: translateY(0); } 40% { transform: translateY(-6px); } 60% { transform: translateY(-3px); } }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 5s ease-in-out infinite 1s; }
        .animate-bounce-short { animation: bounce-short 3s ease-in-out infinite; }
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #fce7f3; border-radius: 10px; }
        .font-tajawal { font-family: 'Tajawal', sans-serif; }
        input, button { -webkit-tap-highlight-color: transparent; }
      `}</style>
    </div>
  );
}

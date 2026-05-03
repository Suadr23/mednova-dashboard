import React, { useState, useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

// AI Data Simulator - generates realistic interconnected VR therapy data
const useAISessionSimulator = () => {
  // Static initial welfare - set ONCE and never changes
  const [initialWelfare] = useState(5);
  
  // Dynamic states
  const [liveWelfare, setLiveWelfare] = useState(6);
  const [sessionData, setSessionData] = useState({
    heartRate: 78,
    respiration: 16,
    pain: 5,
    anxiety: 4,
    engagement: 72,
    satisfaction: 7,
    painHistory: [
      { session: '1m', pain: 8 },
      { session: '2m', pain: 7 },
      { session: '3m', pain: 6 },
      { session: '4m', pain: 5 },
      { session: '5m', pain: 5 },
    ],
    anxietyHistory: [
      { session: '1m', anxiety: 7 },
      { session: '2m', anxiety: 6 },
      { session: '3m', anxiety: 5 },
      { session: '4m', anxiety: 4 },
      { session: '5m', anxiety: 4 },
    ],
    engagementHistory: [
      { hour: '1pm', value: 60 },
      { hour: '2pm', value: 65 },
      { hour: '3pm', value: 70 },
      { hour: '4pm', value: 68 },
      { hour: '5pm', value: 72 },
    ],
  });

  const sessionRef = useRef(sessionData);

  useEffect(() => {
    sessionRef.current = sessionData;
  }, [sessionData]);

  useEffect(() => {
    const simulateData = () => {
      const current = sessionRef.current;
      
      // AI Logic: Create realistic interconnected data
      const anxietyChange = (Math.random() - 0.45) * 2;
      const newAnxiety = Math.max(1, Math.min(10, current.anxiety + anxietyChange));
      
      // Heart rate correlates with anxiety
      const anxietyEffect = (newAnxiety - current.anxiety) * 3;
      const baseHeartRateChange = (Math.random() - 0.5) * 4;
      const newHeartRate = Math.max(60, Math.min(120, Math.round(current.heartRate + baseHeartRateChange + anxietyEffect)));
      
      // Respiration correlates with anxiety
      const respChange = (Math.random() - 0.5) * 2 + (newAnxiety - current.anxiety) * 0.5;
      const newRespiration = Math.max(10, Math.min(30, Math.round(current.respiration + respChange)));
      
      // Pain gradually decreases during therapy
      const painChange = (Math.random() - 0.55) * 1;
      const newPain = Math.max(0, Math.min(10, Math.round((current.pain + painChange) * 10) / 10));
      
      // Engagement affects satisfaction
      const engagementBase = 60 + Math.sin(Date.now() / 10000) * 20;
      const engagementChange = (Math.random() - 0.4) * 10;
      const newEngagement = Math.max(30, Math.min(100, Math.round(engagementBase + engagementChange)));
      
      // Satisfaction improves with high engagement
      const satisfactionTarget = newEngagement > 70 ? 8 : newEngagement > 50 ? 6 : 4;
      const satisfactionChange = (satisfactionTarget - current.satisfaction) * 0.1;
      const newSatisfaction = Math.max(1, Math.min(10, Math.round(current.satisfaction + satisfactionChange)));
      
      // LIVE WELFARE LOGIC: Reacts to HR and Anxiety
      let newLiveWelfare = 7;
      if (newHeartRate > 100) newLiveWelfare -= 2;
      if (newAnxiety > 7) newLiveWelfare -= 2;
      if (newHeartRate > 90) newLiveWelfare -= 1;
      if (newAnxiety > 5) newLiveWelfare -= 1;
      if (newEngagement > 70) newLiveWelfare += 1;
      newLiveWelfare += (Math.random() - 0.5) * 0.5;
      newLiveWelfare = Math.max(1, Math.min(10, Math.round(newLiveWelfare)));
      
      setLiveWelfare(newLiveWelfare);
      
      // Update history arrays (keep last 5 entries)
      const newPainHistory = [...current.painHistory.slice(1), {
        session: `${current.painHistory.length + 1}m`,
        pain: newPain
      }];
      
      const newAnxietyHistory = [...current.anxietyHistory.slice(1), {
        session: `${current.anxietyHistory.length + 1}m`,
        anxiety: Math.round(newAnxiety * 10) / 10
      }];
      
      const newEngagementHistory = [...current.engagementHistory.slice(1), {
        hour: `${(parseInt(current.engagementHistory[current.engagementHistory.length - 1].hour) + 1)}pm`,
        value: newEngagement
      }];
      
      setSessionData({
        heartRate: newHeartRate,
        respiration: newRespiration,
        pain: newPain,
        anxiety: Math.round(newAnxiety * 10) / 10,
        engagement: newEngagement,
        satisfaction: Math.round(newSatisfaction),
        painHistory: newPainHistory,
        anxietyHistory: newAnxietyHistory,
        engagementHistory: newEngagementHistory,
      });
    };

    const interval = setInterval(simulateData, 3000);
    return () => clearInterval(interval);
  }, []);

  return { ...sessionData, initialWelfare, liveWelfare };
};

const emojiFaces = ['😢', '😟', '😕', '😐', '🙂', '😊', '😃', '😄', '🤩', '🥳'];

function formatTime(seconds) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// Rocket Icon Component
const RocketIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="drop-shadow-[0_8px_16px_rgba(255,255,255,0.5)]">
    <path d="M32 8C32 8 46 22 46 36C46 44 40 50 32 54C24 50 18 44 18 36C18 22 32 8 32 8Z" fill="url(#rocketBody)" stroke="#F59E0B" strokeWidth="1.5"/>
    <circle cx="32" cy="32" r="6" fill="white" opacity="0.6"/>
    <path d="M26 48L32 58L38 48" fill="url(#flameGradient)" stroke="#EF4444" strokeWidth="1"/>
    <defs>
      <linearGradient id="rocketBody" x1="18" y1="8" x2="46" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FCD34D"/>
        <stop offset="50%" stopColor="#FBBF24"/>
        <stop offset="100%" stopColor="#F59E0B"/>
      </linearGradient>
      <linearGradient id="flameGradient" x1="26" y1="48" x2="38" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F87171"/>
        <stop offset="100%" stopColor="#EF4444"/>
      </linearGradient>
    </defs>
  </svg>
);

function App() {
  const [timerSeconds, setTimerSeconds] = useState(1335);
  const [faceDetectionEnabled, setFaceDetectionEnabled] = useState(true);
  const { initialWelfare, liveWelfare, ...sessionData } = useAISessionSimulator();

  useEffect(() => {
    const interval = setInterval(() => {
      setTimerSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const neumorphicCardStyle = "bg-white/50 backdrop-blur-xl rounded-[20px] border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.01] hover:-translate-y-1";

  return (
    <div dir="rtl" className="min-h-screen relative overflow-hidden p-6" style={{ fontFamily: "'Segoe UI', sans-serif" }}>
      {/* Background Image */}
      <div className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/Back.jpg')" }} />
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-blue-100/80 via-purple-100/80 to-pink-100/80" />
      
      {/* Header */}
      <div className="flex items-center gap-6 bg-gradient-to-br from-[#0A6B53] to-[#059669] text-white py-10 px-12 rounded-[48px] shadow-2xl mb-10 relative overflow-hidden">
        <div className="text-7xl drop-shadow-lg animate-bounce">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <path d="M40 10L60 30L40 50L20 30L40 10Z" fill="white" stroke="#059669" strokeWidth="2"/>
            <path d="M30 40L50 40" stroke="#059669" strokeWidth="4" strokeLinecap="round"/>
            <path d="M40 30L40 50" stroke="#059669" strokeWidth="4" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="flex-1 text-right">
          <h1 className="text-4xl font-black mb-2 drop-shadow-md">غرفة التحكم الذكية</h1>
          <p className="text-2xl opacity-95">مراقبة الجلسة اللحظية - المريض: أحمد</p>
        </div>
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto">
        {/* Session Timer (Center Top) */}
        <div className={`w-full max-w-2xl mx-auto mb-10 ${neumorphicCardStyle} p-6`}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-slate-800 text-right">مدة الجلسة</h3>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs font-semibold text-green-600">مستقر</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <div className="animate-spin" style={{ animationDuration: '3s' }}>
              <RocketIcon />
            </div>
            <div className="text-4xl font-black text-slate-900">
              {formatTime(timerSeconds)}
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 mt-3">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <span className="text-xs font-bold text-red-600">LIVE</span>
            <span className="text-sm font-medium text-slate-600 mr-2">مستقر – الألم ↓، القلق ↓، التفاعل جيد</span>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Column 1: Vital Signs */}
          <div className="flex flex-col gap-6">
            {/* Initial Wellness Level (STATIC - Never Changes) */}
            <div className={`${neumorphicCardStyle} p-4`}>
              <h3 className="text-sm font-bold text-slate-800 mb-3 text-right">مستوى العافية المبدئي</h3>
              <div className="flex justify-between items-end gap-1">
                {Array.from({length: 10}, (_, i) => (
                  <div key={i} className="text-center flex-1">
                    <div className={`text-lg mb-0.5 ${i === initialWelfare - 1 ? '' : 'opacity-30'}`}>{emojiFaces[i]}</div>
                    <div className={`w-6 h-6 rounded-full mx-auto flex items-center justify-center text-white text-xs font-bold shadow-sm ${i === initialWelfare - 1 ? 'ring-2 ring-emerald-400 ring-offset-1 bg-emerald-500' : 'bg-gradient-to-br from-purple-300 to-pink-300'}`}>
                      {i + 1}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-2 text-center">
                <span className="text-xs font-semibold text-slate-600">قبل الجلسة: {initialWelfare}/10</span>
              </div>
            </div>

            {/* Live Wellness Level (DYNAMIC - During Session) */}
            <div className={`${neumorphicCardStyle} p-4`}>
              <h3 className="text-sm font-bold text-slate-800 mb-3 text-right">مستوى العافية أثناء الجلسة</h3>
              <div className="flex justify-between items-end gap-1">
                {Array.from({length: 10}, (_, i) => (
                  <div key={i} className="text-center flex-1">
                    <div className={`text-lg mb-0.5 ${i === liveWelfare - 1 ? '' : 'opacity-30'}`}>{emojiFaces[i]}</div>
                    <div className={`w-6 h-6 rounded-full mx-auto flex items-center justify-center text-white text-xs font-bold shadow-sm transition-all duration-500 ${i === liveWelfare - 1 ? 'ring-2 ring-blue-400 ring-offset-1 bg-blue-500' : 'bg-gradient-to-br from-purple-300 to-pink-300'}`}>
                      {i + 1}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-2 text-center">
                <span className="text-xs font-semibold text-blue-600">أثناء الجلسة: {liveWelfare}/10</span>
              </div>
            </div>

            {/* Heart Rate & Lungs */}
            <div className={`${neumorphicCardStyle} p-3`}>
              <h3 className="text-sm font-bold text-slate-800 mb-2 text-center">العلامات الحيوية / Vital Signs</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-center p-2 rounded-xl bg-gradient-to-br from-red-50 to-red-100/50">
                  <div className="flex justify-center">
                    <svg width="80" height="80" viewBox="0 0 72 72" fill="none" className="drop-shadow-[0_8px_16px_rgba(239,68,68,0.4)]">
                      <path d="M36 64C36 64 64 42 64 24C64 8 52 2 36 14C20 2 8 8 8 24C8 42 36 64 36 64Z" fill="url(#heartGrad)" stroke="#dc2626" strokeWidth="2"/>
                      <ellipse cx="24" cy="26" rx="5" ry="4" fill="white" opacity="0.5"/>
                      <defs>
                        <linearGradient id="heartGrad" x1="8" y1="2" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#f87171"/>
                          <stop offset="40%" stopColor="#ef4444"/>
                          <stop offset="100%" stopColor="#dc2626"/>
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <div className="text-5xl font-black text-red-600 drop-shadow-lg">{sessionData.heartRate}</div>
                  <div className="text-xs font-bold text-red-700">BPM / نبض القلب</div>
                </div>
                <div className="text-center p-2 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100/50">
                  <div className="flex justify-center">
                    <svg width="80" height="80" viewBox="0 0 72 72" fill="none" className="drop-shadow-[0_8px_16px_rgba(45,212,191,0.4)]">
                      <path d="M24 22C24 14 28 10 34 10C40 10 44 14 44 22C44 30 40 38 34 38C28 38 24 30 24 22Z" fill="url(#lungL)" stroke="#0d9488" strokeWidth="1.5"/>
                      <path d="M28 26C28 18 32 14 38 14C44 14 48 18 48 26C48 34 44 42 38 42C32 42 28 34 28 26Z" fill="url(#lungR)" stroke="#0d9488" strokeWidth="1.5"/>
                      <defs>
                        <linearGradient id="lungL" x1="24" y1="10" x2="44" y2="38" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#2dd4bf"/>
                          <stop offset="100%" stopColor="#0d9488"/>
                        </linearGradient>
                        <linearGradient id="lungR" x1="28" y1="14" x2="48" y2="42" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#2dd4bf"/>
                          <stop offset="100%" stopColor="#0d9488"/>
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <div className="text-5xl font-black text-teal-600 drop-shadow-lg">{sessionData.respiration}</div>
                  <div className="text-xs font-bold text-teal-700">BR / التنفس</div>
                </div>
              </div>
            </div>

            {/* Room Usage */}
            <div className={`${neumorphicCardStyle} p-8`}>
              <h3 className="text-lg font-extrabold text-slate-800 mb-6 text-right">سبب استخدام الغرفة:</h3>
              {['تخفيف الألم', 'تأهيل', 'تأهيل حركي'].map((item, i) => (
                <label key={i} className="flex items-center gap-4 mb-4 text-base font-semibold text-slate-600 cursor-pointer group hover:bg-white/50 p-3 rounded-xl transition-all duration-200">
                  <input type="checkbox" checked readOnly className="w-6 h-6 accent-emerald-700" />
                  <span className="text-lg">{item}</span>
                  <div className="ml-2 text-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-200">
                    {i === 0 ? '🏥' : i === 1 ? '🏃‍♂️' : '💪'}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Column 2: VR Environment */}
          <div className="flex flex-col gap-6">
            {/* VR Scenario */}
            <div className={`${neumorphicCardStyle} p-6`}>
              <h3 className="text-base font-bold text-slate-800 mb-4 text-right">سيناريو VR</h3>
              <div className="text-lg font-bold text-emerald-600 mb-3 text-center">جبال جبل شمس</div>
              <div className="h-40 rounded-xl shadow-inner relative overflow-hidden" style={{ backgroundImage: "url('/M.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 bg-gradient-to-r from-green-300/10 to-blue-300/10"></div>
              </div>
            </div>

            {/* Face Detection */}
            <div className={`${neumorphicCardStyle} p-6 relative overflow-hidden`}>
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/20 to-blue-100/20 rounded-[24px]"></div>
              <div className="relative z-10">
                <h3 className="text-base font-bold text-slate-800 mb-4 text-center">حالة رضا الطفل</h3>
                <div className="flex flex-col items-center gap-2">
                  <div className="text-3xl">👶</div>
                  {/* Color-changing Horizontal Progress Bar */}
                  <div className="w-44 h-4 bg-gray-200 rounded-full overflow-hidden mt-2 relative shadow-inner">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${
                        sessionData.satisfaction >= 7 
                          ? 'bg-gradient-to-r from-teal-400 to-emerald-500' 
                          : sessionData.satisfaction >= 4 
                          ? 'bg-gradient-to-r from-yellow-400 to-orange-400' 
                          : 'bg-gradient-to-r from-red-400 to-orange-500'
                      }`}
                      style={{ width: `${(sessionData.satisfaction / 10) * 100}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-bold text-gray-800 drop-shadow">{sessionData.satisfaction}/10</span>
                    </div>
                  </div>
                  <div className={`text-sm font-bold ${
                    sessionData.satisfaction >= 7 ? 'text-emerald-600' : 
                    sessionData.satisfaction >= 4 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {sessionData.satisfaction >= 7 ? 'عالي' : sessionData.satisfaction >= 4 ? 'متوسط' : 'منخفض'}
                  </div>
                </div>

                <div className="mt-6 p-6 rounded-3xl flex items-center justify-between bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">📷</span>
                    <span className="text-sm font-bold text-green-800">تفعيل الكشف عبر تعابير الوجه</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-extrabold text-green-600">On</span>
                    <button 
                      onClick={() => setFaceDetectionEnabled(!faceDetectionEnabled)}
                      className={`w-16 h-9 rounded-full relative cursor-pointer shadow-lg border-2 border-white transition-all duration-300 ${faceDetectionEnabled ? 'bg-gradient-to-r from-green-400 to-green-500 shadow-green-500/50' : 'bg-gray-300 shadow-gray-400/50'}`}
                    >
                      <div className={`absolute top-0.5 ${faceDetectionEnabled ? 'right-0.5' : 'left-0.5'} w-7 h-7 bg-white rounded-full shadow-md border border-white transition-all duration-300`}></div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Progress Charts */}
          <div className="flex flex-col gap-6">
            {/* Pain Level Chart */}
            <div className={`${neumorphicCardStyle} p-4`}>
              <h3 className="text-sm font-bold text-slate-800 mb-3 text-right">
                مستوى الألم / Pain Level
                <span className="text-xs font-normal text-slate-500 mr-2">● {sessionData.pain.toFixed(1)}</span>
              </h3>
              <div className="h-[150px]">
                <ResponsiveContainer width="100%" height={150}>
                  <AreaChart data={sessionData.painHistory}>
                    <defs>
                      <linearGradient id="painGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#60A5FA" stopOpacity={0.3}/>
                        <stop offset="100%" stopColor="#60A5FA" stopOpacity={0.03}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="session" stroke="#94a3b8" fontSize={9} tick={{fill: '#94a3b8'}} label={{ value: 'الدقائق', position: 'insideBottom', offset: -5, fill: '#94a3b8', fontSize: 9 }} />
                    <YAxis stroke="#94a3b8" fontSize={9} domain={[0, 10]} tick={{fill: '#94a3b8'}} label={{ value: '0-10', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 9 }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="pain" stroke="#60A5FA" strokeWidth={3} fill="url(#painGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Anxiety Level Chart */}
            <div className={`${neumorphicCardStyle} p-4`}>
              <h3 className="text-sm font-bold text-slate-800 mb-3 text-right">
                مستوى القلق / Anxiety Level
                <span className="text-xs font-normal text-slate-500 mr-2">● {sessionData.anxiety.toFixed(1)}</span>
              </h3>
              <div className="h-[150px]">
                <ResponsiveContainer width="100%" height={150}>
                  <AreaChart data={sessionData.anxietyHistory}>
                    <defs>
                      <linearGradient id="anxietyGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#20B2AA" stopOpacity={0.3}/>
                        <stop offset="100%" stopColor="#20B2AA" stopOpacity={0.03}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="session" stroke="#94a3b8" fontSize={9} tick={{fill: '#94a3b8'}} label={{ value: 'الدقائق', position: 'insideBottom', offset: -5, fill: '#94a3b8', fontSize: 9 }} />
                    <YAxis stroke="#94a3b8" fontSize={9} domain={[0, 10]} tick={{fill: '#94a3b8'}} label={{ value: '0-10', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 9 }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="anxiety" stroke="#20B2AA" strokeWidth={3} fill="url(#anxietyGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Feeling Tracking */}
            <div className={`${neumorphicCardStyle} p-4`}>
              <h3 className="text-sm font-bold text-slate-800 mb-3 text-right">متابعة الشعور</h3>
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-600 mb-2">{sessionData.engagement}%</div>
                <div className="flex justify-center gap-1 mb-3">
                  {[1,2,3,4,5].map(i => (
                    <span key={i} className="text-2xl" style={{ filter: i <= 4 ? 'drop-shadow(0 0 4px rgba(251,191,36,0.4))' : 'grayscale(100%)', opacity: i <= 4 ? 1 : 0.3 }}>⭐</span>
                  ))}
                </div>
                <div className="h-2 bg-gradient-to-r from-red-400 via-yellow-400 to-green-400 rounded-full w-full"></div>
              </div>
            </div>

            {/* Therapist Notes */}
            <div className={`${neumorphicCardStyle} p-6`}>
              <h3 className="text-base font-bold text-slate-800 mb-4 text-right">تعديلات المعالج:</h3>
              <div className="flex items-start gap-4">
                <div className="text-3xl">
                  <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
                    <path d="M32 10L48 26L32 42L16 26L32 10Z" fill="url(#therapistGradient)" stroke="#059669" strokeWidth="2"/>
                    <defs>
                      <linearGradient id="therapistGradient" x1="16" y1="10" x2="48" y2="42" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#34D399"/>
                        <stop offset="100%" stopColor="#059669"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800 mb-1">أحمد</p>
                  <p className="text-xs text-slate-600 leading-relaxed bg-gradient-to-r from-green-50 to-blue-50 p-3 rounded-lg">
                    أظهر تحسيناً
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Engagement Score */}
          <div className="flex flex-col gap-6">
            <div className={`${neumorphicCardStyle} p-4`}>
              <h3 className="text-sm font-bold text-slate-800 mb-3 text-right">
                مستوى التفاعل / Engagement
                <span className="text-xs font-normal text-slate-500 mr-2">● {sessionData.engagement}</span>
              </h3>
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={sessionData.engagementHistory}>
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#5EEAD4"/>
                        <stop offset="100%" stopColor="#14B8A6"/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="hour" stroke="#94a3b8" fontSize={9} tick={{fill: '#94a3b8'}} />
                    <YAxis stroke="#94a3b8" fontSize={9} tick={{fill: '#94a3b8'}} />
                    <Tooltip />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]} fill="url(#barGradient)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
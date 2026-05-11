import React, { useEffect, useMemo, useState } from 'react';
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue } from 'firebase/database';
import { firebaseConfig } from './firebaseConfig';
import Header from './components/Header';

const RocketIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="drop-shadow-[0_8px_16px_rgba(255,255,255,0.5)]">
    <path d="M32 8C32 8 46 22 46 36C46 44 40 50 32 54C24 50 18 44 18 36C18 22 32 8 32 8Z" fill="url(#rocketBody)" stroke="#F59E0B" strokeWidth="1.5" />
    <circle cx="32" cy="32" r="6" fill="white" opacity="0.6" />
    <path d="M26 48L32 58L38 48" fill="url(#flameGradient)" stroke="#EF4444" strokeWidth="1" />
    <defs>
      <linearGradient id="rocketBody" x1="18" y1="8" x2="46" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FCD34D" />
        <stop offset="50%" stopColor="#FBBF24" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
      <linearGradient id="flameGradient" x1="26" y1="48" x2="38" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F87171" />
        <stop offset="100%" stopColor="#EF4444" />
      </linearGradient>
    </defs>
  </svg>
);

function formatTime(seconds) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function Card({ title, icon, value, valueClassName }) {
  return (
    <div className="bg-white/40 backdrop-blur-xl rounded-[20px] border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.01] hover:-translate-y-1 p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="text-[#0B1220]/80 font-semibold text-sm">{title}</div>
        <div className="text-3xl text-[#0B1220]">{icon}</div>
      </div>
      <div className={`mt-3 text-4xl font-black text-[#0B1220] ${valueClassName}`}>
        <span>{value}</span>
      </div>
    </div>
  );
}

export default function App() {

  const [lang, setLang] = useState('ar');

  // Header dynamic vars
  const [patientName] = useState('Ahmed Mohammed');
  const [age] = useState(25);

  const [stats, setStats] = useState(null);

  const [timerSeconds, setTimerSeconds] = useState(0);

  const app = useMemo(() => {
    const hasConfig = Boolean(firebaseConfig?.apiKey) && Boolean(firebaseConfig?.databaseURL);
    if (!hasConfig) return null;

    try {
      return initializeApp(firebaseConfig);
    } catch {
      return null;
    }
  }, []);

  const db = useMemo(() => {
    if (!app) return null;
    return getDatabase(app);
  }, [app]);

  useEffect(() => {
    if (!db) {
      return;
    }
    const liveRef = ref(db, 'sessions/live_data');

    return onValue(
      liveRef,
      (snapshot) => {
        const v = snapshot.val();
        if (v) setStats({
          rightHand: Number(v.rightHand ?? 0),
          leftHand: Number(v.leftHand ?? 0),
          steps: Number(v.steps ?? 0),
          tasksSolved: Number(v.tasksSolved ?? 0),
          firstTaskDuration: v.firstTaskDuration ?? '00:00',
          successRate: Number(v.successRate ?? 100),
          errors: Number(v.errors ?? 0),
        });

        const totalPlaytime = Number(v.totalPlaytime ?? 0);
        setTimerSeconds(Number.isFinite(totalPlaytime) ? totalPlaytime : 0);
      },
      () => {
        // no UI error banners
      }
    );
  }, [db]);

  const t = useMemo(() => {
    return {
      ar: {
        switchLang: 'Switch Language',
        headerTitle: 'Level 1: Color Sorting Challenge',
        timerTitle: 'مدة الجلسة',
        stable: 'مستقر',
        live: 'LIVE',
        liveSubtitle: 'مستقر – الأداء جيد',
        cards: {
          rightHand: 'استخدام اليد اليمنى',
          leftHand: 'استخدام اليد اليسرى',
          steps: 'عدد الخطوات',
          tasks: 'المهام المكتملة',
          firstDuration: 'مدة المهمة الأولى',
          successRate: 'نسبة النجاح',
          errors: 'عدد الأخطاء',
        },
      },
      en: {
        switchLang: 'Switch Language',
        headerTitle: 'Level 1: Color Sorting Challenge',
        timerTitle: 'Session Duration',
        stable: 'Stable',
        live: 'LIVE',
        liveSubtitle: 'Stable – Performance looks good',
        cards: {
          rightHand: 'Right Hand Usage',
          leftHand: 'Left Hand Usage',
          steps: 'Steps Count',
          tasks: 'Tasks Solved',
          firstDuration: 'First Task Duration',
          successRate: 'Success Rate',
          errors: 'Error Count',
        },
      },
    };
  }, []);

  const isAr = lang === 'ar';

  if (!stats) {
    return (
      <div dir={isAr ? 'rtl' : 'ltr'} className="min-h-screen flex items-center justify-center p-6" style={{ fontFamily: "'Segoe UI', sans-serif" }}>
        <div className="text-white font-bold text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} className="min-h-screen relative overflow-hidden p-6" style={{ fontFamily: "'Segoe UI', sans-serif" }}>
      <div className="fixed top-4 right-4 z-50">
        <button
          type="button"
          onClick={() => setLang((p) => (p === 'ar' ? 'en' : 'ar'))}
          className="bg-white/60 backdrop-blur-xl border border-white/40 text-[#0B1220] font-bold px-4 py-2 rounded-xl shadow-lg hover:bg-white/75 transition"
        >
          {t[lang].switchLang}
        </button>
      </div>



      <div className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/Back.jpg')" }} />
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-blue-100/80 via-purple-100/80 to-pink-100/80" />

      <div className="relative z-10 max-w-[1600px] mx-auto">
        <Header patientName={patientName} age={age} title={t[lang].headerTitle} />

        <div className="w-full max-w-2xl mx-auto mb-10 bg-white/50 backdrop-blur-xl rounded-[20px] border border-white/30 shadow-xl p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-slate-800 text-right">{t[lang].timerTitle}</h3>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-semibold text-green-600">{t[lang].stable}</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <div className="animate-spin" style={{ animationDuration: '3s' }}>
              <RocketIcon />
            </div>
            <div className="text-4xl font-black text-slate-900">{formatTime(timerSeconds)}</div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-3">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-bold text-red-600">{t[lang].live}</span>
            <span className="text-sm font-medium text-slate-600 mr-2">{t[lang].liveSubtitle}</span>
          </div>
        </div>

        {/* Exactly these 7 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <Card title={t[lang].cards.rightHand} icon="🖐️" value={stats.rightHand} valueClassName="text-emerald-300" />
          <Card title={t[lang].cards.leftHand} icon="✋" value={stats.leftHand} valueClassName="text-emerald-200" />
          <Card title={t[lang].cards.steps} icon="👟" value={stats.steps} valueClassName="text-sky-200" />
          <Card title={t[lang].cards.tasks} icon="✅" value={stats.tasksSolved} valueClassName="text-lime-200" />
          <Card title={t[lang].cards.firstDuration} icon="⏱️" value={stats.firstTaskDuration} valueClassName="text-violet-200" />
          <Card
            title={t[lang].cards.successRate}
            icon="🎯"
            value={`${stats.successRate}%`}
            valueClassName="text-emerald-200"
          />
          <Card title={t[lang].cards.errors} icon="⚠️" value={stats.errors} valueClassName="text-rose-200" />
        </div>
      </div>
    </div>
  );
}


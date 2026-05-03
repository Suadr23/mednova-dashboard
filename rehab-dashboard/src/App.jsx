import React, { useState, useEffect } from 'react';
import {
  RadialBarChart, RadialBar, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, Tooltip,
} from 'recharts';
import { HeartPulse, Grip, Mountain, Brain, Star, TrendingUp, Eye, MessageCircle, Child } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { twMerge } from 'tailwind-merge';
import { dashboardData } from './data/dashboardData';

// Mock data for improvements
const mockData = {
  recovery: 82, // 82/100
  gripTrend: [
    { session: 'ج1', grip: 35 },
    { session: 'ج2', grip: 38 },
    { session: 'ج3', grip: 42 },
    { session: 'ج4', grip: 46 },
    { session: 'ج5', grip: 48 },
  ],
  painTrend: [
    { session: 'ج1', pain: 8 },
    { session: 'ج2', pain: 7 },
    { session: 'ج3', pain: 5 },
    { session: 'ج4', pain: 4 },
    { session: 'ج5', pain: 2 },
  ],
  aiInsight: 'الاستجابة الجسدية تظهر تحسناً بنسبة 15% في وقت التفاعل مع VR. استمر في نفس الوتيرة.',
};

function App() {
  const [sessionTime, setSessionTime] = useState('00:22:15');

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime((prev) => {
        const [h, m, s] = prev.split(':').map(Number);
        const ns = (s + 1) % 60;
        const nm = Math.floor((s + 1) / 60 + m) % 60;
        const nh = Math.floor((s + 1) / 3600 + Math.floor(nm / 60) + h);
        return `${nh.toString().padStart(2, '0')}:${nm.toString().padStart(2, '0')}:${ns.toString().padStart(2, '0')}`;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-100 p-4 md:p-8 font-arabic">
      {/* Header */}
      <motion.div 
        className="bg-gradient-to-r from-emerald to-green-600 text-white p-6 md:p-8 text-center rounded-3xl shadow-2xl mb-8 max-w-4xl mx-auto text-xl md:text-2xl font-bold"
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        غرفة التحكم الذكية: مراقبة الجلسة اللحظية - المريض: أحمد
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recovery Gauge */}
        <motion.div className="card backdrop-blur-xl" variants={cardVariants} initial="hidden" animate="visible">
          <h3 className="text-2xl font-bold mb-6 text-[#0A6B53] flex items-center gap-3">
            <HeartPulse className="w-8 h-8 text-emerald" />
            مؤشر التعافي
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadialBarChart data={[{ name: 'تعافي', value: mockData.recovery, fill: '#34C759' }]} innerRadius="40%" outerRadius="90%">
              <RadialBar 
                minAngle={15} 
                background 
                clockWise 
                dataKey="value" 
                cornerRadius={50}
                fill="#34C759" 
              />
              <Tooltip />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="text-center mt-6">
            <div className="text-4xl font-bold text-emerald">{mockData.recovery}/100</div>
            <p className="text-emerald font-semibold">ممتاز - تحسن مستمر</p>
          </div>
        </motion.div>

        {/* Glove Data AreaChart */}
        <motion.div className="card backdrop-blur-xl" variants={cardVariants} initial="hidden" animate="visible">
          <h3 className="text-2xl font-bold mb-6 text-[#0A6B53] flex items-center gap-3">
            <Grip className="w-8 h-8 text-emerald" />
            بيانات القفاز (قوة الإمساك)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={mockData.gripTrend}>
              <defs>
                <linearGradient id="gripGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34C759" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#34C759" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="grip" stroke="#34C759" fill="url(#gripGradient)" />
              <XAxis dataKey="session" />
              <YAxis />
              <Tooltip />
            </AreaChart>
          </ResponsiveContainer>
          <div className="text-center mt-6">
            <div className="text-4xl font-bold text-emerald">+13kg</div>
            <p className="text-emerald font-semibold">نمو مستمر في القوة</p>
          </div>
        </motion.div>

        {/* VR Monitor */}
        <motion.div className="card backdrop-blur-xl lg:col-span-2" variants={cardVariants} initial="hidden" animate="visible">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-[#0A6B53] flex items-center gap-3">
              <Mountain className="w-8 h-8" />
              سيناريو جبل شمس VR
            </h3>
            <div className="flex items-center gap-2 bg-emerald/20 text-emerald px-4 py-2 rounded-xl font-bold">
              <div className="w-3 h-3 bg-emerald animate-pulse rounded-full" />
              مباشر
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-white/50 rounded-2xl">
              <Child className="w-16 h-16 mx-auto mb-4 text-blue-500" />
              <div className="text-3xl font-bold text-blue-600">22 min</div>
              <p className="text-sm text-gray-600">نشاط حالي</p>
            </div>
            <div className="text-center p-6 bg-white/50 rounded-2xl">
              <Brain className="w-16 h-16 mx-auto mb-4 text-purple-500" />
              <div className="text-3xl font-bold text-purple-600">88%</div>
              <p className="text-sm text-gray-600">انخراط ذهني</p>
            </div>
            <div className="text-center p-6 bg-white/50 rounded-2xl">
              <TrendingUp className="w-16 h-16 mx-auto mb-4 text-emerald" />
              <div className="text-3xl font-bold text-emerald">+15%</div>
              <p className="text-sm text-gray-600">تحسن اليوم</p>
            </div>
          </div>
        </motion.div>

        {/* AI Insights */}
        <motion.div className="card backdrop-blur-xl lg:col-span-2" variants={cardVariants} initial="hidden" animate="visible">
          <h3 className="text-2xl font-bold mb-6 text-[#0A6B53] flex items-center gap-3">
            <MessageCircle className="w-8 h-8 text-emerald" />
            رؤى الذكاء الاصطناعي
          </h3>
          <div className="bg-gradient-to-r from-emerald/10 to-green-50 p-8 rounded-3xl border-l-4 border-emerald shadow-inner">
            <p className="text-lg text-gray-800 leading-relaxed mb-6">
              {mockData.aiInsight}
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <span className="bg-emerald/20 text-emerald px-4 py-2 rounded-xl font-semibold">قوة الإمساك ↑13kg</span>
              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl font-semibold">انخراط VR 88%</span>
              <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-xl font-semibold">نبض مستقر 78bpm</span>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { icon: Star, value: '4.8/5', label: 'رضا', color: 'yellow' },
              { icon: TrendingUp, value: '+15%', label: 'تحسن', color: 'emerald' },
              { icon: HeartPulse, value: '78bpm', label: 'نبض', color: 'red' },
              { icon: Grip, value: '48kg', label: 'قبضة', color: 'blue' },
            ].map((item, i) => (
              <motion.div 
                key={i} 
                className={twMerge("p-4 bg-white/60 rounded-2xl shadow-md hover:shadow-xl transition-all", `text-${item.color}-600 hover:bg-${item.color}-50`)}
                whileHover={{ scale: 1.05 }}
              >
                <item.icon className="w-12 h-12 mx-auto mb-3 opacity-75" />
                <div className="font-bold text-xl">{item.value}</div>
                <div className="text-sm text-gray-600">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mt-12 text-center text-sm text-gray-500">
        <p>جلسة اليوم: {sessionTime} | حالة: نشطة ✅</p>
      </div>
    </div>
  );
}

export default App;


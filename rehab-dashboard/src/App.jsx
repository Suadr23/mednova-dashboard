import React, { useState, useEffect } from 'react';
import Header from './components/Header'; // تأكدي أن هذا الملف موجود
import './App.css';

function App() {
  
  const [stats, setStats] = useState({
    rightHand: 0,
    leftHand: 0,
    steps: 0,
    tasksSolved: 0,
    firstTaskDuration: "00:00",
    successRate: 0,
    errors: 0,
    totalPlaytime: "00:00"
  });

  // هنا يتم الربط المستقبلي مع Firebase
  useEffect(() => {
    console.log("Listening for Live VR Data for Suad Al-Hashimi...");
    // TODO: إضافة كود onValue لـ Firebase هنا
  }, []);

  return (
    <div className="dashboard-app" style={{background: 'url("/Screenshot 2026-05-04 122105.jpg") no-repeat center center fixed', backgroundSize: 'cover'}}>
      <h1 style={{fontSize: '100px', color: 'red', position: 'fixed', zIndex: 9999}}>STOP!</h1>
      <Header /> 
      
      <main className="p-6">
        <h1 className="text-2xl font-bold text-white mb-6">مراقبة الجلسة اللحظية - Level 1</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* كرت استخدام اليدين */}
          <div className="glass-card p-4 rounded-xl text-white">
            <h3 className="text-lg opacity-80">استخدام اليدين</h3>
            <div className="flex justify-between mt-4">
              <div>اليمنى: <span className="text-2xl font-bold">{stats.rightHand}</span></div>
              <div>اليسرى: <span className="text-2xl font-bold">{stats.leftHand}</span></div>
            </div>
          </div>

          {/* كرت الخطوات */}
          <div className="glass-card p-4 rounded-xl text-white">
            <h3 className="text-lg opacity-80">عدد الخطوات</h3>
            <p className="text-4xl font-bold mt-2">{stats.steps}</p>
          </div>

          {/* حل المهام */}
          <div className="glass-card p-4 rounded-xl text-white">
            <h3 className="text-lg opacity-80">المهام المكتملة</h3>
            <p className="text-4xl font-bold mt-2">{stats.tasksSolved}</p>
          </div>

          {/* مدة المهمة الأولى */}
          <div className="glass-card p-4 rounded-xl text-white">
            <h3 className="text-lg opacity-80">مدة المهمة الأولى</h3>
            <p className="text-4xl font-bold mt-2">{stats.firstTaskDuration}</p>
          </div>

          {/* نسبة النجاح */}
          <div className="glass-card p-4 rounded-xl text-white">
            <h3 className="text-lg opacity-80">نسبة النجاح</h3>
            <p className="text-4xl font-bold mt-2 text-green-400">{stats.successRate}%</p>
          </div>

          {/* الأخطاء */}
          <div className="glass-card p-4 rounded-xl text-white">
            <h3 className="text-lg opacity-80">عدد الأخطاء</h3>
            <p className="text-4xl font-bold mt-2 text-red-400">{stats.errors}</p>
          </div>

          {/* مدة اللعب */}
          <div className="glass-card p-4 rounded-xl text-white col-span-full border-t-2 border-blue-500">
            <h3 className="text-lg opacity-80">إجمالي وقت اللعب</h3>
            <p className="text-5xl font-bold mt-2 text-blue-300">{stats.totalPlaytime}</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
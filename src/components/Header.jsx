import React from 'react';

export default function Header({ patientName = 'Ahmed Mohammed', age = 15, title = 'Level 1: Color Sorting Challenge' }) {
  return (
    <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white p-6 md:p-8 text-center rounded-3xl shadow-[0_20px_60px_rgba(168,85,247,0.4)] mb-6 md:mb-8 font-arabic text-xl md:text-2xl font-bold max-w-4xl mx-auto relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-orange-400/20 animate-pulse"></div>
      <div className="relative z-10 flex flex-col items-center gap-2">
        <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent drop-shadow-2xl text-center">
          {title}
        </div>
        <div className="text-xl md:text-2xl flex items-center gap-2 font-bold text-[#FFFFFF] drop-shadow-sm">
          {patientName}
        </div>
        <div className="text-lg md:text-xl font-bold text-[#FFFFFF] drop-shadow-sm">العمر: {age}</div>


      </div>
    </div>
  );
}


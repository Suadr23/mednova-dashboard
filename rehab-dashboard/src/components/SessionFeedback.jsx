import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Line, ScatterChart, Scatter } from 'recharts';
import { Star, TrendingDown } from 'lucide-react';
import { dashboardData } from '../data/dashboardData';

const data = dashboardData.painAnxietyChart;
const { satisfaction, goalSatisfaction, sessionEngagement, aiCommentary } = dashboardData;

export default function SessionFeedback() {
  return (
    <div className="card mt-6">
      <h3 className="text-2xl font-bold mb-4 text-[#0A6B53]">مقارنة الألم والقلق</h3>
      <p className="text-sm text-gray-600 mb-6">متابعة الشعور (الألم والقلق) آخر 5 جلسات</p>
      <ResponsiveContainer width="100%" height={220} className="mb-8">
        <AreaChart data={data}>
          <XAxis dataKey="session" />
          <YAxis />
          <Tooltip />
          <defs>
            <linearGradient id="painGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF3B30" stopOpacity={0.4}/>
              <stop offset="100%" stopColor="#FF3B30" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="anxietyGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4}/>
              <stop offset="100%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Area type="monotone" dataKey="pain" stroke="#FF3B30" fill="url(#painGradient)" name="الألم" />
          <Area type="monotone" dataKey="anxiety" stroke="#3b82f6" fill="url(#anxietyGradient)" name="القلق" />
          <Line type="monotone" dataKey="pain" stroke="#FF3B30" strokeWidth={3} dot={false} />
          <Line type="monotone" dataKey="anxiety" stroke="#3b82f6" strokeWidth={3} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold">رضا المريض عن الجلسة:</span>
          <div className="flex items-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-8 h-8 ${i < Math.floor(satisfaction / 20) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
            ))}
            <span className="font-bold text-emerald">{satisfaction}%</span>
            <span className="text-sm text-gray-500">({goalSatisfaction}% goal)</span>
          </div>
        </div>
        
        <div className="p-4 bg-gradient-to-r from-emerald/20 to-green-100 rounded-2xl border-l-4 border-emerald">
          <div className="flex justify-between">
            <span>التفاعل الإجمالي:</span>
            <span className="font-bold text-2xl text-emerald">{sessionEngagement}%</span>
          </div>
          <div className="flex gap-2 mt-2 text-sm text-emerald font-medium">
            <TrendingDown className="w-4 h-4" />
            <span>{aiCommentary}</span>
          </div>
        </div>

        {/* Rainbow SVG */}
        <svg viewBox="0 0 200 40" className="w-full h-12">
          <defs>
            <linearGradient id="rainbow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF0000"/>
              <stop offset="16%" stopColor="#FF7F00"/>
              <stop offset="33%" stopColor="#FFFF00"/>
              <stop offset="50%" stopColor="#00FF00"/>
              <stop offset="66%" stopColor="#0000FF"/>
              <stop offset="83%" stopColor="#4B0082"/>
              <stop offset="100%" stopColor="#8B00FF"/>
            </linearGradient>
          </defs>
          <rect width="100%" height="40" rx="20" fill="url(#rainbow)" stroke="#fff" strokeWidth="2"/>
          <rect x="0" width={`${satisfaction}%`} height="40" rx="20" fill="url(#rainbow)" opacity="0.8" className="transition-all duration-1000"/>
          <text x="50%" y="25" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">{satisfaction}% Satisfaction</text>
        </svg>
      </div>
    </div>
  );
}

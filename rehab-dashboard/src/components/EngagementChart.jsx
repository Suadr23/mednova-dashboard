import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Activity, Target } from 'lucide-react';
import { dashboardData } from '../data/dashboardData';

const data = dashboardData.engagementChart;
const { vrEngagementCurrent, vrEngagementGoal } = dashboardData;

export default function EngagementChart() {
  return (
    <div className="card mt-6">
      <h3 className="text-2xl font-bold mb-4 text-[#0A6B53]">مستوى التفاعل العام</h3>
      <p className="text-sm text-gray-600 mb-6">ساعات التفاعل مع الهدف <Target className="inline w-4 h-4 text-emerald ml-1" /></p>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <XAxis dataKey="time" />
          <YAxis domain={[0, 45]} />
          <Tooltip />
          <ReferenceLine y={vrEngagementGoal} label="Goal" strokeDasharray="3 3" stroke="#34C759" strokeWidth={2} />
          {data.map((entry, index) => (
            <Bar 
              key={`bar-${index}`} 
              dataKey="value" 
              fill={entry.color || '#0A6B53'} 
              radius={[4, 4, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
      <div className="flex justify-between items-center mt-6 p-4 bg-emerald/20 rounded-2xl">
        <div className="flex items-center gap-3">
          <Activity className="w-10 h-10 text-emerald p-2 bg-white/50 rounded-xl" />
          <div>
            <div className="font-bold text-xl">{vrEngagementCurrent} mins active</div>
            <div className="text-sm text-emerald">Target: {vrEngagementGoal} mins</div>
          </div>
        </div>
        <div className="text-3xl font-bold text-emerald">
          {((vrEngagementCurrent / vrEngagementGoal) * 100).toFixed(0)}%
        </div>
      </div>
    </div>
  );
}

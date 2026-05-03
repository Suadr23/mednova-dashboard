import { Mountain, Child, Eye, Play } from 'lucide-react';
import { dashboardData } from '../data/dashboardData';

export default function VREnvironment() {
  const { vrScenario } = dashboardData;
  return (
    <div className="card mt-6">
      <h3 className="text-2xl font-bold mb-6 text-[#0A6B53]">نوع السيناريو VR المستخدم</h3>
      <div className="text-3xl font-bold text-emerald mb-8 p-4 bg-gradient-to-l from-emerald to-green-400 text-white rounded-3xl shadow-lg">
        جبال جبل شمس
      </div>
      
      {/* Jabal Shams Illustration */}
      <div className="relative w-full h-48 bg-gradient-to-br from-orange-100 via-yellow-100 to-blue-100 rounded-3xl overflow-hidden shadow-2xl mb-6">
        {/* Mountains */}
        <div className="absolute bottom-0 left-1/4 w-1/2 h-4/5 bg-gradient-to-r from-gray-700 via-stone-600 to-gray-800" style={{clipPath: 'polygon(0% 80%, 20% 60%, 40% 80%, 60% 40%, 80% 70%, 100% 80%)'}}></div>
        {/* Sun */}
        <div className="absolute top-4 right-8 w-20 h-20 bg-gradient-to-b from-yellow-400 to-orange-500 rounded-full shadow-lg"></div>
        {/* Child figure */}
        <div className="absolute bottom-24 left-16 w-16 h-24 bg-gradient-to-b from-skin-300 to-skin-400 rounded-full shadow-lg" style={{clipPath: 'polygon(50% 0%, 0% 60%, 40% 80%, 60% 80%, 100% 60%)'}}></div>
        {/* VR headset */}
        <div className="absolute top-28 left-10 w-12 h-12 bg-black rounded-full shadow-md"></div>
        <div className="absolute w-full h-full bg-emerald/20 animate-pulse"></div>
      </div>

      <div className="flex gap-4 pt-4">
        <button className="flex-1 flex items-center justify-center gap-2 bg-emerald/80 hover:bg-emerald text-white py-3 px-6 rounded-2xl font-bold shadow-lg transition-all hover:scale-105 hover:shadow-xl">
          <Eye className="w-6 h-6" />
          Live View
        </button>
        <button className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-2xl font-bold shadow-lg transition-all hover:scale-105">
          <Play className="w-6 h-6" />
          Replay
        </button>
      </div>
    </div>
  );
}

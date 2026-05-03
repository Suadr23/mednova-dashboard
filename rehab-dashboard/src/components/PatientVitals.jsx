import { Heart, Activity } from 'lucide-react';
import { dashboardData } from '../data/dashboardData';

import { HeartPulse, Lungs, Brain, Star, Rocket, Grip, TrendingUp, TrendingDown } from 'lucide-react';
import { dashboardData } from '../data/dashboardData';

export default function PatientVitals() {
  const { vitals, gripStrengthCurrent, gripStrengthPrevious, gripImprovement } = dashboardData;
  const isImprovement = gripImprovement > 0;

  return (
    <div className="card">
      <h3 className="text-2xl font-bold mb-6 text-[#0A6B53]">مستوى الراحة والعافية</h3>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex flex-col items-center p-4 bg-emerald/10 rounded-2xl">
          <HeartPulse className="w-12 h-12 text-emerald mb-2" />
          <span className="text-3xl font-bold text-emerald">{vitals.heartRate} bpm</span>
          <span className="text-sm text-gray-600 flex items-center gap-1">
            {vitals.heartRateChange < 0 ? <TrendingDown className="w-4 h-4 text-emerald" /> : <TrendingUp className="w-4 h-4 text-medical-red" />}
            {vitals.heartRateChange}%
          </span>
        </div>
        <div className="flex flex-col items-center p-4 bg-emerald/10 rounded-2xl">
          <Lungs className="w-12 h-12 text-emerald mb-2" />
          <span className="text-3xl font-bold text-emerald">{vitals.breathing} /min</span>
          <span className="text-sm text-gray-600 flex items-center gap-1">
            {vitals.breathingChange < 0 ? <TrendingDown className="w-4 h-4 text-emerald" /> : <TrendingUp className="w-4 h-4 text-medical-red" />}
            {vitals.breathingChange}%
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4">
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald to-green-500 text-white rounded-2xl">
          <div>
            <Grip className="w-8 h-8 mr-2 inline" />
            <span className="font-bold">Grip Strength</span>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{gripStrengthCurrent}kg</div>
            <div className="text-sm">was {gripStrengthPrevious}kg</div>
          </div>
        </div>
        <div className="flex items-center gap-2 p-4 bg-blue-50 rounded-2xl text-sm">
          <Rocket className="w-6 h-6 text-emerald" />
          <span>Overall wellness improving +{gripImprovement}%</span>
        </div>
      </div>
    </div>
  );
}

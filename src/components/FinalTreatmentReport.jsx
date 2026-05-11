import React from 'react';
import { Users, Calendar, Clock, ArrowDown, TrendingDown, Star, Smile } from 'lucide-react';

const FinalTreatmentReport = () => {
    // Circular Gauge Component
    const CircularGauge = ({ value, max = 10, label, color = "text-emerald-500" }) => {
        const percentage = (value / max) * 100;
        const circumference = 2 * Math.PI * 40;
        const offset = circumference - (percentage / 100) * circumference;

        return (
            <div className="flex flex-col items-center">
                <div className="relative w-24 h-24">
                    <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                        <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="#e5e7eb"
                            strokeWidth="8"
                            fill="none"
                        />
                        <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="none"
                            strokeDasharray={circumference}
                            strokeDashoffset={offset}
                            strokeLinecap="round"
                            className={`${color} transition-all duration-1000 ease-out`}
                        />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-black text-slate-800">{value}</span>
                    </div>
                </div>
                <span className="mt-2 text-sm font-bold text-slate-600">{label}</span>
            </div>
        );
    };

    // Star Rating Component
    const StarRating = ({ rating, maxRating = 5 }) => {
        return (
            <div className="flex gap-1">
                {Array.from({ length: maxRating }, (_, i) => {
                    const fullStar = i < Math.floor(rating);
                    const partialStar = i === Math.floor(rating) && rating % 1 !== 0;
                    const emptyStar = i >= Math.ceil(rating);

                    return (
                        <div key={i} className="relative">
                            {emptyStar ? (
                                <Star className="w-6 h-6 text-gray-300 fill-gray-300" />
                            ) : partialStar ? (
                                <div className="relative">
                                    <Star className="w-6 h-6 text-gray-300 fill-gray-300" />
                                    <div className="absolute inset-0 overflow-hidden" style={{ width: `${(rating % 1) * 100}%` }}>
                                        <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                                    </div>
                                </div>
                            ) : (
                                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                            )}
                        </div>
                    );
                })}
            </div>
        );
    };
    // Interaction Level Bar Component
    const InteractionBar = ({ level }) => {
        const levels = ['منخفض', 'متوسط', 'مرتفع'];
        const currentIndex = levels.indexOf(level);

        return (
            <div className="flex items-center gap-2">
                {levels.map((lvl, index) => (
                    <div
                        key={lvl}
                        className={`flex-1 py-2 px-3 text-center rounded-xl font-bold transition-all duration-300 ${index === currentIndex
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg scale-105'
                            : 'bg-gray-100 text-gray-400'
                            }`}
                    >
                        {lvl}
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div dir="rtl" className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50 p-8 flex items-center justify-center" style={{ fontFamily: "'Cairo', sans-serif" }}>
            {/* Main Glassmorphism Card */}
            <div className="w-full max-w-4xl bg-white/70 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/50 p-8 md:p-12">

                {/* Header Section */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-3">
                        ملخص التقرير العلاجي النهائي
                    </h1>
                    <p className="text-xl text-slate-600 font-bold">
                        المريض: <span className="text-emerald-600">أحمد خالد</span>
                    </p>
                </div>

                {/* Info Grid - Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                    {/* Program Name */}
                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-5 border border-emerald-100 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg">
                            <Users className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-500 mb-1">اسم البرنامج</p>
                            <p className="text-lg font-black text-slate-800">تأهيل الألم المزمن</p>
                        </div>
                    </div>

                    {/* Sessions */}
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-5 border border-blue-100 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center shadow-lg">
                            <Calendar className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-500 mb-1">عدد الجلسات</p>
                            <p className="text-lg font-black text-slate-800">6 جلسات</p>
                        </div>
                    </div>

                    {/* Duration */}
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5 border border-purple-100 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-purple-500 flex items-center justify-center shadow-lg">
                            <Clock className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-500 mb-1">المدة الزمنية</p>
                            <p className="text-lg font-black text-slate-800">3 أسابيع</p>
                        </div>
                    </div>
                </div>

                {/* Results Section - Middle */}
                <div className="mb-10">
                    <h2 className="text-2xl font-black text-slate-800 mb-6 text-center">النتائج العلاجية</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Anxiety Section */}
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/60 shadow-lg">
                            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">مستوى القلق</h3>
                            <div className="flex items-center justify-center gap-4">
                                <CircularGauge value={7} label="قبل" color="text-red-500" />
                                <div className="flex flex-col items-center">
                                    <ArrowDown className="w-8 h-8 text-emerald-500 animate-bounce" />
                                    <span className="text-xs font-bold text-emerald-600 mt-1">تحسّن</span>
                                </div>
                                <CircularGauge value={3} label="بعد" color="text-emerald-500" />
                            </div>
                        </div>

                        {/* Pain Section */}
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/60 shadow-lg">
                            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">مستوى الألم</h3>
                            <div className="flex flex-col items-center justify-center h-full">
                                <div className="flex items-center gap-3">
                                    <span className="text-4xl font-black text-red-500">8</span>
                                    <ArrowDown className="w-10 h-10 text-emerald-500" />
                                    <span className="text-4xl font-black text-emerald-500">4</span>
                                </div>
                                <p className="text-sm font-bold text-slate-600 mt-3">انخفض بمقدار 50%</p>
                            </div>
                        </div>

                        {/* Efficiency Section */}
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/60 shadow-lg">
                            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">كفاءة الإجراء</h3>
                            <div className="flex flex-col items-center justify-center">
                                <div className="relative w-28 h-28">
                                    <svg className="w-28 h-28 transform -rotate-90" viewBox="0 0 100 100">
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r="40"
                                            stroke="#e5e7eb"
                                            strokeWidth="8"
                                            fill="none"
                                        />
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r="40"
                                            stroke="url(#efficiencyGradient)"
                                            strokeWidth="8"
                                            fill="none"
                                            strokeDasharray={251.2}
                                            strokeDashoffset={50.24}
                                            strokeLinecap="round"
                                        />
                                        <defs>
                                            <linearGradient id="efficiencyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <stop offset="0%" stopColor="#4FD1C5" />
                                                <stop offset="100%" stopColor="#059669" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-3xl font-black text-slate-800">20%</span>
                                        <span className="text-xs font-bold text-emerald-600">انخفاض</span>
                                    </div>
                                </div>
                                <p className="text-sm font-bold text-slate-600 mt-3 text-center">انخفاض مدة الإجراء</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Satisfaction & Interaction Section - Bottom */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                    {/* Interaction Level */}
                    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/60 shadow-lg">
                        <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">مستوى التفاعل</h3>
                        <InteractionBar level="مرتفع" />
                    </div>

                    {/* Patient Satisfaction */}
                    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/60 shadow-lg">
                        <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">رضا المريض</h3>
                        <div className="flex flex-col items-center gap-3">
                            <div className="flex items-center gap-2">
                                <StarRating rating={4.7} />
                                <span className="text-2xl font-black text-slate-800 ml-2">4.7</span>
                            </div>
                            <div className="text-4xl">
                                <Smile className="w-12 h-12 text-yellow-500" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* AI Clinical Note - Footer */}
                <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-6 border-2 border-teal-200 shadow-inner">
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center flex-shrink-0 shadow-md">
                            <span className="text-white font-black text-lg">AI</span>
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-black text-teal-800 mb-2">الملاحظة السريرية الذكية</h3>
                            <p className="text-base font-bold text-slate-700 leading-relaxed">
                                المريض أظهر تحسناً واضحاً بعد استخدام الغرفة الذكية، ويوصى بالاستمرار.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FinalTreatmentReport;
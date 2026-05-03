export default function SessionTimer({ time }) {
  return (
    <div className="bg-[#C1E2EC] border border-[#71B5CF] rounded-3xl p-6 shadow-lg">
      <h3 className="text-xl font-bold mb-6 text-gray-800">مدة الجلسة</h3>
      <div className="text-4xl font-bold text-primary-green text-center mb-6">
        {time}
      </div>
      <div className="flex justify-center gap-4">
        <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
          {/* Rocket */}
          R
        </div>
        <div className="w-12 h-12 bg-yellow-300 rounded-full flex items-center justify-center">
          {/* Stars */}
          *
        </div>
      </div>
    </div>
  );
}

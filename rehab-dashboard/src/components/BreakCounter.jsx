export default function BreakCounter() {
  return (
    <div className="bg-[#C1E2EC] border border-[#71B5CF] rounded-3xl p-6 shadow-lg">
      <h3 className="text-xl font-bold mb-6 text-gray-800">عدة التوقف</h3>
      <div className="text-4xl font-bold text-gray-800 text-center mb-6">1</div>
      <div className="flex justify-center">
        <div className="w-16 h-16 bg-orange-400 rounded-2xl flex items-center justify-center text-2xl">
          {/* Child Break Icon */}
          😴
        </div>
      </div>
    </div>
  );
}

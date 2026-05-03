export default function RoomUsage() {
  const [reasons, setReasons] = useState({
    painRelief: true,
    rehab1: false,
    rehab2: false
  });

  const toggleReason = (key) => {
    setReasons(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-[#C1E2EC] border border-[#71B5CF] rounded-3xl p-6 shadow-lg mt-6">
      <h3 className="text-xl font-bold mb-6 text-gray-800">سبب استخدام الغرفة</h3>
      <div className="space-y-3">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={reasons.painRelief}
            onChange={() => toggleReason('painRelief')}
            className="w-5 h-5"
          />
          <span className="text-gray-800">تخفيف الألم</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={reasons.rehab1}
            onChange={() => toggleReason('rehab1')}
            className="w-5 h-5"
          />
          <span className="text-gray-800">تأهيل</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={reasons.rehab2}
            onChange={() => toggleReason('rehab2')}
            className="w-5 h-5"
          />
          <span className="text-gray-800">تأهيل</span>
        </label>
      </div>
      <div className="flex justify-center mt-6">
        <div className="w-16 h-16 bg-green-400 rounded-2xl flex items-center justify-center text-xl">
          🧒
        </div>
      </div>
    </div>
  );
}

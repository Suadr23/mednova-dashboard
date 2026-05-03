export default function TherapistNotes() {
  const [faceDetection, setFaceDetection] = useState(true);

  return (
    <div className="bg-[#C1E2EC] border border-[#71B5CF] rounded-3xl p-6 shadow-lg mt-6">
      <h3 className="text-xl font-bold mb-4 text-gray-800">ملاحظات المعالج</h3>
      <p className="text-gray-700 mb-4 leading-relaxed">
        أحمد أظهر تحكماً ممتازاً في التنفس واستجابة عالية للتدريب الحركي
      </p>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gray-400 rounded-lg flex items-center justify-center">
          {/* Therapist Icon Placeholder */}\n          👨‍⚕️
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={faceDetection}
            onChange={(e) => setFaceDetection(e.target.checked)}
            className="w-5 h-5"
          />
          <span className="text-sm font-medium text-gray-800">تفعيل الكشف عبر تعابير الوجه</span>
        </label>
      </div>
    </div>
  );
}

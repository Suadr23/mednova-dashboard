export default function SessionCard({ session }) {
  return (
    <div className="card center">
      <h3>مدة الجلسة</h3>
      <h1>{session.duration}</h1>

      <p>عدد التوقف: {session.stops}</p>
      <p>التفاعل: {Math.round(session.engagement)}%</p>
<div className="flex gap-1">
  {[...Array(5)].map((_, i) => (
    <Star key={i} className={`w-6 h-6 ${i < Math.floor(session.satisfaction) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
  ))}
</div>
    </div>
  );
}
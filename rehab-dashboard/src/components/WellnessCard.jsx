import { HeartPulse, Activity } from "lucide-react";

export default function WellnessCard({ vitals, wellness }) {
  return (
    <div className="card">
      <h3>مستوى العافية</h3>
      <p>الألم: {wellness.pain}/10</p>
      <p>الراحة: {wellness.comfort}/10</p>

      <div style={{ marginTop: "10px" }}>
        <HeartPulse /> {Math.round(vitals.heartRate)}
      </div>

      <div>
        <Activity /> {Math.round(vitals.breathing)}
      </div>
    </div>
  );
}
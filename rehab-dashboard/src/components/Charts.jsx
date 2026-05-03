import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from "recharts";

export default function Charts({ painChart, interactionChart }) {
  return (
    <>
      <div className="card">
        <h3>الألم والقلق</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={painChart}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line dataKey="pain" />
            <Line dataKey="anxiety" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h3>التفاعل</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={interactionChart}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}
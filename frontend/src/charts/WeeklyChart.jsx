import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const WeeklyChart = ({ data }) => (
  <div className="glass-card p-5">
    <h3 className="mb-4 text-lg font-semibold">Weekly Productivity</h3>
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="day" stroke="#93c5fd" />
          <YAxis stroke="#93c5fd" />
          <Tooltip />
          <Line type="monotone" dataKey="hours" stroke="#2563eb" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default WeeklyChart;

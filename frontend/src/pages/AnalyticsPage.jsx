import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import api from "../services/api";

const AnalyticsPage = () => {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      const { data } = await api.get("/analytics");
      setAnalytics(data);
    };
    fetchAnalytics();
  }, []);

  if (!analytics) return <div>Loading analytics...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Productivity Analytics</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="glass-card p-4">Daily Study: {analytics.totalStudyHours} hrs</div>
        <div className="glass-card p-4">Quiz Average: {analytics.avgQuizScore}%</div>
        <div className="glass-card p-4">Study Streak: {analytics.streak} days</div>
      </div>
      <div className="glass-card h-80 p-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={analytics.weeklyProductivity}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e3a8a" />
            <XAxis dataKey="day" stroke="#93c5fd" />
            <YAxis stroke="#93c5fd" />
            <Tooltip />
            <Bar dataKey="hours" fill="#2563eb" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsPage;

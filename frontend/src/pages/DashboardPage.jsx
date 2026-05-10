import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import WeeklyChart from "../charts/WeeklyChart";
import PomodoroTimer from "../components/PomodoroTimer";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const DashboardPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await api.get("/analytics");
      setAnalytics(data);
    };
    fetchData();
  }, []);

  if (!analytics) return <div className="text-blue-300">Loading dashboard...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Welcome back, {user?.name || "Scholar"}!</h2>
        <p className="text-slate-300">Stay consistent and level up your study game.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Study Hours" value={analytics.totalStudyHours} />
        <StatCard label="Focus Streak" value={`${analytics.streak} days`} />
        <StatCard label="Productivity Score" value={`${analytics.productivityScore}%`} />
        <StatCard label="Active Study Rooms" value={analytics.activeRooms} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <WeeklyChart data={analytics.weeklyProductivity} />
        <PomodoroTimer />
      </div>
    </div>
  );
};

export default DashboardPage;

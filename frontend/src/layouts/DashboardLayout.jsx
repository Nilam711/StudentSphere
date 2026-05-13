import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { FaBook, FaChartLine, FaDoorOpen, FaHome, FaRegStickyNote, FaUser } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/", label: "Dashboard", icon: FaHome },
  { to: "/rooms", label: "Study Rooms", icon: FaDoorOpen },
  { to: "/notes", label: "Notes", icon: FaRegStickyNote },
  { to: "/quizzes", label: "Quiz Center", icon: FaBook },
  { to: "/analytics", label: "Analytics", icon: FaChartLine },
  { to: "/profile", label: "Profile", icon: FaUser }
];

const DashboardLayout = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-blue-50 text-slate-900">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:grid-cols-[260px_1fr]">
        <aside className="glass-card border-blue-200 p-4">
          <h1 className="mb-6 text-xl font-bold text-blue-700">StudySphere</h1>
          <nav className="space-y-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-3 rounded-xl px-3 py-2 transition ${
                  pathname === to ? "bg-blue-600 text-white shadow-sm" : "text-blue-900 hover:bg-blue-100"
                }`}
              >
                <Icon size={14} />
                {label}
              </Link>
            ))}
          </nav>
          <button
            className="mt-6 w-full rounded-xl border border-red-200 bg-white px-3 py-2 text-sm text-red-600 hover:bg-red-50"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            Logout
          </button>
        </aside>
        <main className="rounded-2xl border border-blue-100 bg-white/80 p-4 shadow-sm md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

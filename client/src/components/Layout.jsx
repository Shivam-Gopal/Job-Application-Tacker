import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, LayoutDashboard, ListTodo, LogOut, PlusCircle, BarChart3, Search } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/applications", label: "Applications", icon: BriefcaseBusiness },
  { to: "/applications/add", label: "Add Job", icon: PlusCircle },
  { to: "/board", label: "Pipeline Board", icon: ListTodo },
  { to: "/reports", label: "Reports", icon: BarChart3 }
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#f4f2fb]">
      <aside className="fixed left-0 top-0 hidden h-full w-64 rounded-r-[2rem] bg-violet-800 p-6 text-white lg:block">
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
            <BriefcaseBusiness size={22} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold">Jobbie</h1>
            <p className="text-xs text-violet-200">Job Tracker</p>
          </div>
        </div>

        <nav className="space-y-2">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${
                    isActive
                      ? "bg-white text-violet-800 shadow-lg"
                      : "text-violet-100 hover:bg-white/10"
                  }`
                }
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-white/10 p-4">
          <p className="text-sm font-bold">{user?.name}</p>
          <p className="truncate text-xs text-violet-200">{user?.email}</p>
          <button onClick={handleLogout} className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-bold text-violet-800">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <main className="lg:pl-64">
        <div className="mx-auto max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8">
          <header className="mb-6 flex items-center justify-between rounded-[1.7rem] bg-white px-5 py-4 shadow-sm">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-violet-600">Job Application Tracker</p>
              <h2 className="text-lg font-extrabold text-slate-900">Welcome, {user?.name?.split(" ")[0] || "User"}</h2>
            </div>

            <div className="hidden w-[360px] items-center gap-2 rounded-full bg-slate-100 px-4 py-2 md:flex">
              <Search size={16} className="text-slate-400" />
              <span className="text-sm text-slate-400">Search from Applications page</span>
            </div>

            <button onClick={handleLogout} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 lg:hidden">
              Logout
            </button>
          </header>

          <Outlet />
        </div>
      </main>
    </div>
  );
}

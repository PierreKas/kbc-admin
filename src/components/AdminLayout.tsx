import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, HandCoins, LogOut } from "lucide-react";
import logo from "../assets/kbc_logo.jpeg";
import { useAuth } from "../hooks/useAuth";
import { initialsOf } from "../format";

const navItems = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard, end: true },
  { label: "Pledges", to: "/pledges", icon: HandCoins, end: false },
];

const AdminLayout = () => {
  const { username, logout } = useAuth();

  return (
    <div className="min-h-screen flex bg-stone-50">
      <aside className="w-60 shrink-0 bg-stone-900 flex flex-col">
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-white/10">
          <img src={logo} alt="" className="w-8 h-8 object-contain shrink-0" />
          <div className="min-w-0">
            <p className="text-white font-bold text-sm leading-tight truncate">KBC Admin</p>
            <p className="text-white/40 text-[11px]">Pledge Portal</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          <p className="text-[10px] font-semibold text-white/30 uppercase tracking-widest px-3 mb-2">
            Menu
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-gradient-to-r from-amber-500/20 to-red-600/20 text-amber-300 border-l-2 border-amber-400"
                      : "text-white/60 hover:bg-white/5 hover:text-white border-l-2 border-transparent"
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="px-3 py-4 border-t border-white/10">
          <div className="flex items-center gap-2.5 px-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-red-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
              {initialsOf(username ?? "?")}
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-semibold truncate">{username}</p>
              <p className="text-white/40 text-[11px]">Administrator</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-white/15 text-white/70 hover:bg-white/5 text-xs font-medium transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Log out
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;

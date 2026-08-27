import { NavLink, Outlet } from "react-router";
import { useAuth } from "@/context/AuthContext";

interface NavItem { to: string; label: string; end?: boolean }
const NAV: { group: string; items: NavItem[] }[] = [
  { group: "Main", items: [{ to: "/", label: "Overview", end: true }] },
  {
    group: "Masters",
    items: [
      { to: "/users", label: "User Master" },
      { to: "/roles", label: "Role Master" },
      { to: "/modules", label: "Module Master" },
      { to: "/menus", label: "Menu Master" },
    ],
  },
  {
    group: "Mappings",
    items: [
      { to: "/role-module", label: "Role vs Module" },
      { to: "/role-menu", label: "Role vs Menu" },
    ],
  },
  {
    group: "Security",
    items: [
      { to: "/access-rights", label: "User Access Rights" },
      { to: "/hierarchy", label: "User Hierarchy" },
    ],
  },
];

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="flex h-screen bg-bg">
      <div className="w-64 shrink-0 h-screen flex flex-col text-white bg-sidebar">
        <div className="px-5 py-5 flex items-center gap-2.5 border-b border-white/10">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center font-bold text-sm text-white">J</div>
          <div>
            <div className="font-display font-semibold text-[16px] tracking-wide">Janatics</div>
            <div className="text-[10px] text-white/40 tracking-wider uppercase">Admin Portal</div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto py-4 px-3">
          {NAV.map((g) => (
            <div key={g.group} className="mb-5">
              <div className="text-[10px] font-bold text-white/30 uppercase tracking-wider px-3 mb-1.5">{g.group}</div>
              {g.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative flex items-center gap-2.5 w-full pl-3 pr-3 py-2 rounded-lg text-[13.5px] font-medium transition-colors mb-0.5 ${
                      isActive ? "bg-accent/15 text-white" : "text-white/65 hover:bg-white/5 hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-accent" />}
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="h-16 bg-surface border-b border-line flex items-center justify-between px-6 shrink-0">
          <div />
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-[13px] font-semibold text-ink leading-tight">{user?.userName}</div>
              <div className="text-[10px] text-muted leading-tight">{user?.role}</div>
            </div>
            <button onClick={() => logout("manual")} className="text-sm font-medium text-muted hover:text-rose-500 border border-line rounded-lg px-3 py-1.5 transition-colors">
              Sign out
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

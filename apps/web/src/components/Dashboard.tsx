import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  FileText,
  Settings,
  Bell,
  Search,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  Sparkles,
  LogOut,
  HelpCircle,
  Folder,
  Menu,
  X,
  ArrowUpRight,
  Circle,
  Zap,
  ShieldCheck,
  Activity,
} from "lucide-react";

// ─── Nav items ───────────────────────────────────────────────
const NAV_MAIN = [
  { icon: LayoutDashboard, label: "Overview",  to: "/dashboard" },
  { icon: BarChart3,       label: "Analytics", to: "/dashboard/analytics" },
  { icon: Users,           label: "Customers", to: "/dashboard/customers" },
  { icon: Folder,          label: "Projects",  to: "/dashboard/projects" },
  { icon: FileText,        label: "Reports",   to: "/dashboard/reports" },
];

const NAV_BOTTOM = [
  { icon: HelpCircle, label: "Help & Docs", to: "/dashboard/help" },
  { icon: Settings,   label: "Settings",    to: "/dashboard/settings" },
];

// ─── Stat cards ──────────────────────────────────────────────
const STATS = [
  {
    label: "Total Revenue",
    value: "$48,295",
    change: "+12.5%",
    up: true,
    icon: TrendingUp,
    color: "violet",
    sub: "vs last month",
  },
  {
    label: "Active Users",
    value: "3,842",
    change: "+8.1%",
    up: true,
    icon: Users,
    color: "indigo",
    sub: "vs last month",
  },
  {
    label: "Conversion Rate",
    value: "5.27%",
    change: "-0.4%",
    up: false,
    icon: Activity,
    color: "fuchsia",
    sub: "vs last month",
  },
  {
    label: "Avg. Session",
    value: "4m 32s",
    change: "+1.2%",
    up: true,
    icon: Zap,
    color: "blue",
    sub: "vs last month",
  },
];

// ─── Recent activity ─────────────────────────────────────────
const ACTIVITY = [
  { user: "Aria Chen",    action: "Upgraded to Pro plan",     time: "2m ago",  avatar: "AC", color: "violet" },
  { user: "Marco Silva",  action: "Submitted support ticket",  time: "18m ago", avatar: "MS", color: "indigo" },
  { user: "Jay Patel",    action: "Exported Q3 report",        time: "1h ago",  avatar: "JP", color: "blue" },
  { user: "Nina Okafor",  action: "Invited 3 team members",    time: "3h ago",  avatar: "NO", color: "fuchsia" },
  { user: "Leo Tanaka",   action: "Connected GitHub integration", time: "5h ago", avatar: "LT", color: "green" },
];

// ─── Color map ───────────────────────────────────────────────
const COLOR: Record<string, { bg: string; text: string; icon: string; ring: string }> = {
  violet:  { bg: "bg-violet-500/10",  text: "text-violet-400",  icon: "text-violet-400",  ring: "ring-violet-500/20" },
  indigo:  { bg: "bg-indigo-500/10",  text: "text-indigo-400",  icon: "text-indigo-400",  ring: "ring-indigo-500/20" },
  fuchsia: { bg: "bg-fuchsia-500/10", text: "text-fuchsia-400", icon: "text-fuchsia-400", ring: "ring-fuchsia-500/20" },
  blue:    { bg: "bg-blue-500/10",    text: "text-blue-400",    icon: "text-blue-400",    ring: "ring-blue-500/20" },
  green:   { bg: "bg-emerald-500/10", text: "text-emerald-400", icon: "text-emerald-400", ring: "ring-emerald-500/20" },
};

// ─── Sidebar ─────────────────────────────────────────────────
function Sidebar({ collapsed, onClose }: { collapsed: boolean; onClose?: () => void }) {
  return (
    <aside
      className={`
        flex flex-col h-full
        bg-[#0c0c18] border-r border-white/[0.06]
        transition-all duration-300 ease-in-out
        ${collapsed ? "w-[68px]" : "w-[240px]"}
      `}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/[0.05] shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/25 shrink-0">
          <Sparkles size={15} className="text-white" />
        </div>
        {!collapsed && (
          <span className="text-white font-bold text-[15px] tracking-tight">Alumina</span>
        )}
        {onClose && (
          <button onClick={onClose} className="ml-auto text-white/40 hover:text-white lg:hidden">
            <X size={18} />
          </button>
        )}
      </div>

      {/* Main nav */}
      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
        {!collapsed && (
          <p className="px-3 mb-2 text-[10px] font-semibold text-white/25 uppercase tracking-widest">
            Main
          </p>
        )}
        {NAV_MAIN.map(({ icon: Icon, label, to }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/dashboard"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group
              ${isActive
                ? "bg-violet-500/15 text-violet-300 shadow-[inset_0_0_0_1px_rgba(139,92,246,0.2)]"
                : "text-white/45 hover:text-white/80 hover:bg-white/[0.05]"
              }
              ${collapsed ? "justify-center" : ""}`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={18} className={`shrink-0 ${isActive ? "text-violet-400" : "text-white/40 group-hover:text-white/70"}`} />
                {!collapsed && <span>{label}</span>}
                {!collapsed && isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-violet-400" />
                )}
              </>
            )}
          </NavLink>
        ))}

        {!collapsed && (
          <p className="px-3 mt-5 mb-2 text-[10px] font-semibold text-white/25 uppercase tracking-widest">
            System
          </p>
        )}
        {NAV_BOTTOM.map(({ icon: Icon, label, to }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group
              ${isActive
                ? "bg-violet-500/15 text-violet-300"
                : "text-white/45 hover:text-white/80 hover:bg-white/[0.05]"
              }
              ${collapsed ? "justify-center" : ""}`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={18} className={`shrink-0 ${isActive ? "text-violet-400" : "text-white/40 group-hover:text-white/70"}`} />
                {!collapsed && <span>{label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User profile footer */}
      <div className={`px-2 pb-4 shrink-0 border-t border-white/[0.05] pt-3 ${collapsed ? "flex justify-center" : ""}`}>
        <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.05] cursor-pointer transition-all duration-150 group ${collapsed ? "justify-center" : ""}`}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center text-xs font-bold text-white shrink-0 ring-2 ring-violet-500/30">
            AK
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white/85 truncate">Alex Kim</p>
              <p className="text-xs text-white/35 truncate">alex@Alumina.io</p>
            </div>
          )}
          {!collapsed && <LogOut size={15} className="text-white/25 group-hover:text-white/50 shrink-0 transition-colors" />}
        </div>
      </div>
    </aside>
  );
}

// ─── Header ──────────────────────────────────────────────────
function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const location = useLocation();

  const pageTitle = NAV_MAIN.find((n) =>
    n.to === "/dashboard" ? location.pathname === "/dashboard" : location.pathname.startsWith(n.to)
  )?.label ?? "Dashboard";

  return (
    <header className="h-16 bg-[#0c0c18]/80 backdrop-blur-md border-b border-white/[0.06] flex items-center px-5 gap-4 shrink-0 sticky top-0 z-30">
      {/* Mobile menu */}
      <button onClick={onMenuClick} className="lg:hidden text-white/50 hover:text-white transition-colors">
        <Menu size={20} />
      </button>

      {/* Page title */}
      <div className="hidden sm:block">
        <h2 className="text-sm font-semibold text-white/90">{pageTitle}</h2>
        <p className="text-[11px] text-white/30">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-sm mx-4 hidden md:flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.07] hover:border-white/[0.12] transition-all duration-200 cursor-text group">
        <Search size={14} className="text-white/30 group-hover:text-white/50 transition-colors shrink-0" />
        <span className="text-sm text-white/25 select-none">Search anything…</span>
        <kbd className="ml-auto text-[10px] text-white/20 bg-white/[0.05] px-1.5 py-0.5 rounded font-mono">⌘K</kbd>
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
            className="relative w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-white/50 hover:text-white hover:bg-white/[0.08] transition-all duration-150"
          >
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-violet-400 ring-2 ring-[#0c0c18]" />
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-11 w-80 bg-[#13131f] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/50 overflow-hidden z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
                <span className="text-sm font-semibold text-white/80">Notifications</span>
                <span className="text-xs text-violet-400 cursor-pointer hover:text-violet-300">Mark all read</span>
              </div>
              {[
                { title: "New user signed up", time: "Just now", dot: true },
                { title: "Monthly report ready", time: "1h ago", dot: true },
                { title: "Server usage at 90%", time: "3h ago", dot: false },
              ].map((n, i) => (
                <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-white/[0.04] cursor-pointer transition-colors border-b border-white/[0.04] last:border-0">
                  <div className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${n.dot ? "bg-violet-400" : "bg-white/20"}`} />
                  <div>
                    <p className="text-sm text-white/75">{n.title}</p>
                    <p className="text-xs text-white/30 mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Profile avatar */}
        <div className="relative">
          <button
            onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
            className="flex items-center gap-2.5 pl-1 pr-2.5 py-1 rounded-xl hover:bg-white/[0.05] border border-transparent hover:border-white/[0.07] transition-all duration-150"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center text-xs font-bold text-white ring-2 ring-violet-500/30">
              AK
            </div>
            <span className="hidden sm:block text-sm text-white/70 font-medium">Alex Kim</span>
            <ChevronDown size={14} className={`text-white/30 transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`} />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-11 w-56 bg-[#13131f] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/50 overflow-hidden z-50 py-1.5">
              <div className="px-4 py-3 border-b border-white/[0.06]">
                <p className="text-sm font-semibold text-white/85">Alex Kim</p>
                <p className="text-xs text-white/35 mt-0.5">alex@Alumina.io</p>
                <span className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-400 text-[10px] font-medium">
                  <ShieldCheck size={10} /> Pro Plan
                </span>
              </div>
              {[
                { icon: Users, label: "My Profile" },
                { icon: Settings, label: "Settings" },
                { icon: HelpCircle, label: "Help Center" },
              ].map(({ icon: Icon, label }) => (
                <button key={label} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-white/55 hover:text-white/85 hover:bg-white/[0.04] transition-all duration-150">
                  <Icon size={15} className="text-white/35" />
                  {label}
                </button>
              ))}
              <div className="border-t border-white/[0.06] mt-1 pt-1">
                <button className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-400/70 hover:text-red-400 hover:bg-red-500/[0.05] transition-all duration-150">
                  <LogOut size={15} />
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

// ─── Overview page (default child route) ─────────────────────
export function OverviewPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">

      {/* Welcome banner */}
      <div className="relative rounded-2xl overflow-hidden border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-indigo-500/5 to-transparent p-6">
        <div className="absolute right-6 top-4 opacity-10">
          <Sparkles size={80} className="text-violet-300" />
        </div>
        <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-1">Good morning</p>
        <h1 className="text-2xl font-bold text-white">Welcome back, Alex 👋</h1>
        <p className="text-white/45 text-sm mt-1">Here's what's happening with Alumina today.</p>
        <button className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-500/20 hover:bg-violet-500/30 border border-violet-500/30 text-violet-300 text-sm font-medium transition-all duration-150">
          View full report <ArrowUpRight size={14} />
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map(({ label, value, change, up, icon: Icon, color, sub }) => (
          <div key={label} className="bg-[#0f0f1a] border border-white/[0.06] rounded-2xl p-5 hover:border-white/[0.1] transition-all duration-200 group">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${COLOR[color].bg} flex items-center justify-center ring-1 ${COLOR[color].ring}`}>
                <Icon size={18} className={COLOR[color].icon} />
              </div>
              <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${up ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}>
                {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {change}
              </span>
            </div>
            <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
            <p className="text-sm text-white/45 mt-1">{label}</p>
            <p className="text-[11px] text-white/25 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Activity feed */}
        <div className="lg:col-span-2 bg-[#0f0f1a] border border-white/[0.06] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-white/80">Recent Activity</h3>
            <button className="text-xs text-violet-400 hover:text-violet-300 transition-colors">View all</button>
          </div>
          <div className="space-y-1">
            {ACTIVITY.map(({ user, action, time, avatar, color }) => (
              <div key={user} className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/[0.03] transition-colors cursor-default group">
                <div className={`w-9 h-9 rounded-full ${COLOR[color].bg} flex items-center justify-center text-xs font-bold ${COLOR[color].text} shrink-0 ring-1 ${COLOR[color].ring}`}>
                  {avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white/75 font-medium truncate">{user}</p>
                  <p className="text-xs text-white/35 truncate">{action}</p>
                </div>
                <span className="text-[11px] text-white/25 shrink-0">{time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick stats */}
        <div className="bg-[#0f0f1a] border border-white/[0.06] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-white/80">Plan Usage</h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-400 font-medium">Pro</span>
          </div>
          <div className="space-y-4">
            {[
              { label: "API Calls", used: 72, total: "100k", color: "bg-violet-500" },
              { label: "Storage", used: 45, total: "50 GB", color: "bg-indigo-500" },
              { label: "Team Seats", used: 60, total: "10", color: "bg-fuchsia-500" },
            ].map(({ label, used, total, color }) => (
              <div key={label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-white/50">{label}</span>
                  <span className="text-xs text-white/35">{used}% of {total}</span>
                </div>
                <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${color} transition-all duration-700`}
                    style={{ width: `${used}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-white/[0.06]">
            <p className="text-xs text-white/35 mb-3">Status</p>
            {[
              { label: "API", ok: true },
              { label: "Database", ok: true },
              { label: "Storage", ok: false },
            ].map(({ label, ok }) => (
              <div key={label} className="flex items-center justify-between py-1.5">
                <span className="text-xs text-white/50">{label}</span>
                <span className={`flex items-center gap-1.5 text-[11px] font-medium ${ok ? "text-emerald-400" : "text-amber-400"}`}>
                  <Circle size={6} fill="currentColor" />
                  {ok ? "Operational" : "Degraded"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Placeholder for other pages ─────────────────────────────
export function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-10">
      <div className="w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-4">
        <Sparkles size={28} className="text-violet-400" />
      </div>
      <h2 className="text-xl font-bold text-white mb-2">{title}</h2>
      <p className="text-white/35 text-sm max-w-xs">
        This section is coming soon. You're on the right track.
      </p>
    </div>
  );
}

// ─── Dashboard shell ─────────────────────────────────────────
export default function Dashboard() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#0a0a0f] overflow-hidden font-sans">

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar drawer */}
      <div className={`fixed inset-y-0 left-0 z-50 lg:hidden transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <Sidebar collapsed={false} onClose={() => setMobileOpen(false)} />
      </div>

      {/* Desktop sidebar with collapse toggle */}
      <div className="hidden lg:flex flex-col relative shrink-0">
        <Sidebar collapsed={collapsed} />
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-[72px] w-6 h-6 rounded-full bg-[#1a1a2e] border border-white/[0.12] flex items-center justify-center text-white/40 hover:text-white hover:border-white/25 transition-all duration-150 shadow-lg z-10"
        >
          <ChevronDown
            size={12}
            className={`transition-transform duration-200 ${collapsed ? "-rotate-90" : "rotate-90"}`}
          />
        </button>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 min-w-0">
        <Header onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
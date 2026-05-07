import { useState } from "react";
import { Outlet, NavLink } from "react-router";
import { Home, Menu, MessageSquare, BookOpen, FileCheck, BarChart3, MessageCircle, LogOut } from "lucide-react";

export function StudentLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { to: "/student", icon: Home, label: "Dashboard", end: true },
    { to: "/student/tutor", icon: MessageSquare, label: "AI Tutor" },
    { to: "/student/learn", icon: BookOpen, label: "Learn" },
    { to: "/student/exam", icon: FileCheck, label: "Exam Prep" },
    { to: "/student/analytics", icon: BarChart3, label: "Progress" },
    { to: "/student/discussion", icon: MessageCircle, label: "Discussion" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/20 to-transparent flex flex-col md:flex-row">
      <header className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white md:hidden">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">ThinkBridge</h1>
          <p className="text-sm text-gray-500">Student Portal</p>
        </div>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-slate-700 shadow-sm"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white border-r border-gray-100 shadow-xl transition-transform duration-300 md:static md:translate-x-0 md:shadow-none ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100 md:justify-start">
          <div>
            <h1 className="text-2xl bg-gradient-to-r from-[#4A90E2] to-[#5FB89A] bg-clip-text text-transparent">
              ThinkBridge
            </h1>
            <p className="text-sm text-gray-500 mt-1">Student Portal</p>
          </div>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-slate-700 shadow-sm md:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-[#4A90E2]/10 to-[#4A90E2]/5 text-[#4A90E2]"
                    : "text-gray-600 hover:bg-gray-50"
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <NavLink
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-all duration-200"
          >
            <LogOut className="w-5 h-5" />
            <span>Switch Role</span>
          </NavLink>
        </div>
      </aside>

      {sidebarOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-20 bg-slate-900/40 md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar overlay"
        />
      ) : null}

      <main className="flex-1 overflow-auto md:pt-0">
        <Outlet />
      </main>
    </div>
  );
}

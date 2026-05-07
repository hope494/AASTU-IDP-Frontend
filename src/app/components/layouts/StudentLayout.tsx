import { Outlet, NavLink } from "react-router";
import { Home, MessageSquare, BookOpen, FileCheck, BarChart3, MessageCircle, LogOut } from "lucide-react";

export function StudentLayout() {
  const navItems = [
    { to: "/student", icon: Home, label: "Dashboard", end: true },
    { to: "/student/tutor", icon: MessageSquare, label: "AI Tutor" },
    { to: "/student/learn", icon: BookOpen, label: "Learn" },
    { to: "/student/exam", icon: FileCheck, label: "Exam Prep" },
    { to: "/student/analytics", icon: BarChart3, label: "Progress" },
    { to: "/student/discussion", icon: MessageCircle, label: "Discussion" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/20 to-transparent flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-2xl bg-gradient-to-r from-[#4A90E2] to-[#5FB89A] bg-clip-text text-transparent">
            ThinkBridge
          </h1>
          <p className="text-sm text-gray-500 mt-1">Student Portal</p>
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

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

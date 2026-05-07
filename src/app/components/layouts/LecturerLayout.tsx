import { Outlet, NavLink } from "react-router";
import { LayoutDashboard, Upload, Users, MessageSquareText, LogOut } from "lucide-react";

export function LecturerLayout() {
  const navItems = [
    { to: "/lecturer", icon: LayoutDashboard, label: "Dashboard", end: true },
    { to: "/lecturer/upload", icon: Upload, label: "Content Upload" },
    { to: "/lecturer/analytics", icon: Users, label: "Student Analytics" },
    { to: "/lecturer/communication", icon: MessageSquareText, label: "Communication" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-green-50/20 to-transparent flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-2xl bg-gradient-to-r from-[#5FB89A] to-[#4A90E2] bg-clip-text text-transparent">
            ThinkBridge
          </h1>
          <p className="text-sm text-gray-500 mt-1">Lecturer Portal</p>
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
                    ? "bg-gradient-to-r from-[#5FB89A]/10 to-[#5FB89A]/5 text-[#5FB89A]"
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

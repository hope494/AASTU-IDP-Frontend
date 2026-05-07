import { Users, TrendingDown, MessageSquare, FileText } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";

export function LecturerDashboard() {
  const performanceData = [
    { topic: "Quantum", avg: 72 },
    { topic: "Thermo", avg: 68 },
    { topic: "Calculus", avg: 78 },
    { topic: "Organic", avg: 65 },
  ];

  const weakTopics = [
    { topic: "Calculus Integration", students: 24, avgScore: 45 },
    { topic: "Chemical Equilibrium", students: 18, avgScore: 52 },
    { topic: "Wave Functions", students: 15, avgScore: 58 },
  ];

  const recentActivity = [
    { student: "Sarah Johnson", action: "Completed Quantum Mechanics module", time: "10 min ago" },
    { student: "Alex Chen", action: "Asked question in discussion", time: "25 min ago" },
    { student: "Maria Lopez", action: "Scored 92% on practice exam", time: "1 hour ago" },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl text-gray-800 mb-2">Welcome back, Dr. Thompson</h1>
        <p className="text-gray-500">Here's what's happening in your classes</p>
      </div>

      {/* Overview Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5FB89A]/10 to-[#5FB89A]/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-[#5FB89A]" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Students</p>
              <p className="text-2xl text-gray-800">156</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4A90E2]/10 to-[#4A90E2]/20 flex items-center justify-center">
              <FileText className="w-6 h-6 text-[#4A90E2]" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Active Topics</p>
              <p className="text-2xl text-gray-800">12</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/20 flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Pending Q&A</p>
              <p className="text-2xl text-gray-800">8</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/10 to-green-500/20 flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Avg Engagement</p>
              <p className="text-2xl text-gray-800">78%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Class Performance */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg text-gray-800 mb-6">Class Performance by Topic</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={performanceData}>
              <XAxis dataKey="topic" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Bar dataKey="avg" fill="url(#lecturerGradient)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="lecturerGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5FB89A" />
                  <stop offset="100%" stopColor="#4A90E2" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Weak Topics */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg text-gray-800 mb-6">Topics Needing Attention</h3>
          <div className="space-y-4">
            {weakTopics.map((topic) => (
              <div key={topic.topic} className="p-4 bg-orange-50/50 rounded-xl border border-orange-100">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-gray-800">{topic.topic}</h4>
                  <span className="text-sm text-gray-500">{topic.students} students</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full"
                      style={{ width: `${topic.avgScore}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600">{topic.avgScore}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg text-gray-800 mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-center gap-4 py-3 border-b border-gray-50 last:border-0">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#5FB89A]/20 to-[#4A90E2]/20 flex items-center justify-center shrink-0">
                <span className="text-sm text-[#5FB89A]">
                  {activity.student
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-gray-800">
                  <span>{activity.student}</span>
                  <span className="text-gray-600"> {activity.action}</span>
                </p>
                <p className="text-sm text-gray-400">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

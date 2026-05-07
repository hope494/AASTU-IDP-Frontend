import { LineChart, Line, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from "recharts";
import { TrendingUp, Users, Clock, Award } from "lucide-react";

export function LecturerAnalytics() {
  const engagementData = [
    { date: "Mon", active: 120 },
    { date: "Tue", active: 135 },
    { date: "Wed", active: 128 },
    { date: "Thu", active: 145 },
    { date: "Fri", active: 132 },
  ];

  const topicPerformance = [
    { topic: "Quantum", avg: 72, class: "Physics 201" },
    { topic: "Calculus", avg: 78, class: "Math 301" },
    { topic: "Organic", avg: 65, class: "Chemistry 202" },
    { topic: "Algorithms", avg: 82, class: "CS 250" },
  ];

  const topStudents = [
    { name: "Sarah Johnson", score: 94, topics: 28 },
    { name: "Alex Chen", score: 91, topics: 26 },
    { name: "Maria Lopez", score: 89, topics: 24 },
  ];

  const strugglingStudents = [
    { name: "John Davis", score: 58, topics: 18 },
    { name: "Emma Wilson", score: 62, topics: 20 },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl text-gray-800 mb-2">Student Analytics</h1>
        <p className="text-gray-500">Track student performance and engagement across your classes</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5FB89A]/10 to-[#5FB89A]/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-[#5FB89A]" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Active Students</p>
              <p className="text-xl text-gray-800">132</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A90E2]/10 to-[#4A90E2]/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#4A90E2]" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Avg Performance</p>
              <p className="text-xl text-gray-800">74%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Avg Study Time</p>
              <p className="text-xl text-gray-800">8.5h</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400/10 to-yellow-400/20 flex items-center justify-center">
              <Award className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Completion Rate</p>
              <p className="text-xl text-gray-800">82%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Student Engagement */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg text-gray-800 mb-6">Daily Student Engagement</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="date" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Line type="monotone" dataKey="active" stroke="#5FB89A" strokeWidth={3} dot={{ fill: "#5FB89A", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Topic Performance */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg text-gray-800 mb-6">Performance by Topic</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={topicPerformance}>
              <XAxis dataKey="topic" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Bar dataKey="avg" fill="url(#analyticsGradient)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="analyticsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5FB89A" />
                  <stop offset="100%" stopColor="#4A90E2" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Top Performers */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg text-gray-800 mb-6">Top Performers</h3>
          <div className="space-y-3">
            {topStudents.map((student, index) => (
              <div key={student.name} className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50/50 to-blue-50/50 rounded-xl border border-green-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#5FB89A] to-[#4A90E2] text-white flex items-center justify-center shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-gray-800">{student.name}</p>
                  <p className="text-sm text-gray-500">{student.topics} topics completed</p>
                </div>
                <div className="text-right">
                  <p className="text-lg text-[#5FB89A]">{student.score}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Students Needing Support */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg text-gray-800 mb-6">Students Needing Support</h3>
          <div className="space-y-3">
            {strugglingStudents.map((student) => (
              <div key={student.name} className="p-4 bg-orange-50/50 rounded-xl border border-orange-100">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-gray-800">{student.name}</p>
                  <span className="text-sm text-orange-600">{student.score}%</span>
                </div>
                <p className="text-sm text-gray-500 mb-3">{student.topics} topics completed</p>
                <button className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm text-gray-700">
                  Send Encouragement
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

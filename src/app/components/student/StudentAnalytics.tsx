import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, CartesianGrid } from "recharts";
import { TrendingUp, AlertTriangle, Trophy } from "lucide-react";

export function StudentAnalytics() {
  const performanceData = [
    { subject: "Math", score: 85 },
    { subject: "Physics", score: 78 },
    { subject: "Chemistry", score: 72 },
    { subject: "CS", score: 92 },
    { subject: "Biology", score: 88 },
  ];

  const progressData = [
    { week: "Week 1", score: 65 },
    { week: "Week 2", score: 70 },
    { week: "Week 3", score: 75 },
    { week: "Week 4", score: 82 },
    { week: "Week 5", score: 85 },
  ];

  const weakTopics = [
    { topic: "Calculus Integration", score: 45, improvement: "+8%" },
    { topic: "Organic Chemistry", score: 58, improvement: "+12%" },
    { topic: "Data Structures", score: 62, improvement: "+5%" },
  ];

  const strengths = [
    { topic: "Python Programming", score: 95 },
    { topic: "Linear Algebra", score: 92 },
    { topic: "Cell Biology", score: 90 },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl text-gray-800 mb-2">Your Progress</h1>
        <p className="text-gray-500">Track your learning journey and identify areas for improvement</p>
      </div>

      {/* Overview Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A90E2]/10 to-[#4A90E2]/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#4A90E2]" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Overall Trend</p>
              <p className="text-xl text-gray-800">+15% this month</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400/10 to-orange-400/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Topics to Focus</p>
              <p className="text-xl text-gray-800">3 areas</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400/10 to-yellow-400/20 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Strong Areas</p>
              <p className="text-xl text-gray-800">3 topics</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Performance by Subject */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg text-gray-800 mb-6">Performance by Subject</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={performanceData}>
              <XAxis dataKey="subject" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Bar dataKey="score" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4A90E2" />
                  <stop offset="100%" stopColor="#5FB89A" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Progress Over Time */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg text-gray-800 mb-6">Progress Over Time</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="week" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Line type="monotone" dataKey="score" stroke="#4A90E2" strokeWidth={3} dot={{ fill: "#4A90E2", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Weak Topics */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg text-gray-800 mb-6">Topics Needing Attention</h3>
          <div className="space-y-4">
            {weakTopics.map((topic) => (
              <div key={topic.topic} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700">{topic.topic}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-green-600">{topic.improvement}</span>
                      <span className="text-sm text-gray-500">{topic.score}%</span>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full"
                      style={{ width: `${topic.score}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strong Areas */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg text-gray-800 mb-6">Your Strengths</h3>
          <div className="space-y-4">
            {strengths.map((topic) => (
              <div key={topic.topic} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700">{topic.topic}</span>
                    <span className="text-sm text-gray-500">{topic.score}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#4A90E2] to-[#5FB89A] rounded-full"
                      style={{ width: `${topic.score}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

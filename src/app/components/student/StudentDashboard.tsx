import { ArrowRight, Clock, TrendingUp, AlertCircle, BookOpen, Target } from "lucide-react";
import { Link } from "react-router";

export function StudentDashboard() {
  const weakTopics = [
    { name: "Calculus Integration", progress: 45 },
    { name: "Data Structures", progress: 62 },
    { name: "Chemical Equilibrium", progress: 58 },
  ];

  const recommendedTopics = [
    { title: "Advanced Derivatives", subject: "Mathematics", duration: "25 min" },
    { title: "Binary Search Trees", subject: "Computer Science", duration: "30 min" },
    { title: "Thermodynamics Basics", subject: "Physics", duration: "20 min" },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-3xl text-gray-800 mb-2">Welcome back, Sarah</h1>
        <p className="text-gray-500">Ready to continue your learning journey?</p>
      </div>

      {/* Progress Overview */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4A90E2]/10 to-[#4A90E2]/20 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-[#4A90E2]" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Topics Completed</p>
              <p className="text-2xl text-gray-800">24/36</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5FB89A]/10 to-[#5FB89A]/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[#5FB89A]" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Average Score</p>
              <p className="text-2xl text-gray-800">82%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/20 flex items-center justify-center">
              <Clock className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Study Time</p>
              <p className="text-2xl text-gray-800">12.5h</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Continue Learning */}
        <div className="bg-gradient-to-br from-[#4A90E2] to-[#5FB89A] rounded-2xl p-8 text-white shadow-lg">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-sm text-white/80 mb-2">Continue where you left off</p>
              <h2 className="text-2xl mb-1">Quantum Mechanics</h2>
              <p className="text-white/90">Wave-Particle Duality</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
          </div>
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-white/90">Progress</span>
              <span>68%</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full" style={{ width: "68%" }} />
            </div>
          </div>
          <Link
            to="/student/learn"
            className="inline-flex items-center gap-2 bg-white text-[#4A90E2] px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            Continue Learning
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Weak Topics */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-6">
            <AlertCircle className="w-5 h-5 text-orange-500" />
            <h3 className="text-lg text-gray-800">Topics Needing Attention</h3>
          </div>
          <div className="space-y-4">
            {weakTopics.map((topic) => (
              <div key={topic.name}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-700">{topic.name}</span>
                  <span className="text-gray-500">{topic.progress}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full"
                    style={{ width: `${topic.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/student/analytics"
            className="inline-flex items-center gap-2 text-[#4A90E2] text-sm mt-6 hover:gap-3 transition-all duration-200"
          >
            View detailed analytics
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Recommended Topics */}
      <div className="mt-8">
        <h3 className="text-lg text-gray-800 mb-4">Recommended for You</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {recommendedTopics.map((topic) => (
            <div
              key={topic.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:scale-[1.02] transition-all duration-200 cursor-pointer"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#4A90E2]/10 to-[#4A90E2]/20 flex items-center justify-center mb-4">
                <BookOpen className="w-5 h-5 text-[#4A90E2]" />
              </div>
              <h4 className="text-gray-800 mb-2">{topic.title}</h4>
              <p className="text-sm text-gray-500 mb-3">{topic.subject}</p>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Clock className="w-4 h-4" />
                <span>{topic.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

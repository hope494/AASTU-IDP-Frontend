import { Link } from "react-router";
import { GraduationCap, BookOpen } from "lucide-react";

export function RoleSelector() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-green-50/20 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl mb-4 bg-gradient-to-r from-[#4A90E2] to-[#5FB89A] bg-clip-text text-transparent">
            ThinkBridge
          </h1>
          <p className="text-gray-600">AI-Powered Interactive Learning System</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Link
            to="/student"
            className="group bg-white rounded-2xl p-10 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border border-gray-100"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#4A90E2]/10 to-[#4A90E2]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="w-10 h-10 text-[#4A90E2]" />
              </div>
              <h2 className="text-2xl mb-3 text-gray-800">Student Portal</h2>
              <p className="text-gray-500 leading-relaxed">
                Access your personalized learning dashboard, AI tutor, and interactive study materials
              </p>
            </div>
          </Link>

          <Link
            to="/lecturer"
            className="group bg-white rounded-2xl p-10 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border border-gray-100"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#5FB89A]/10 to-[#5FB89A]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-10 h-10 text-[#5FB89A]" />
              </div>
              <h2 className="text-2xl mb-3 text-gray-800">Lecturer Portal</h2>
              <p className="text-gray-500 leading-relaxed">
                Manage content, track student progress, and engage with your class
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

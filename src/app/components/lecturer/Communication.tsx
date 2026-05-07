import { Pin, MessageSquare, ThumbsUp, CheckCircle2 } from "lucide-react";

export function Communication() {
  const questions = [
    {
      id: 1,
      student: "Alex Chen",
      question: "I'm struggling with the Schrödinger equation application",
      preview: "Could you provide more examples of how to apply it in different scenarios?",
      replies: 3,
      likes: 8,
      answered: false,
      time: "2 hours ago",
    },
    {
      id: 2,
      student: "Sarah Johnson",
      question: "Exam preparation resources",
      preview: "Are there any additional practice problems for thermodynamics?",
      replies: 1,
      likes: 12,
      answered: true,
      time: "5 hours ago",
    },
    {
      id: 3,
      student: "Maria Lopez",
      question: "Clarification on entropy concept",
      preview: "I'm confused about the relationship between entropy and disorder...",
      replies: 0,
      likes: 5,
      answered: false,
      time: "1 day ago",
    },
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl text-gray-800 mb-2">Communication Panel</h1>
        <p className="text-gray-500">Monitor and respond to student questions</p>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400/10 to-orange-400/20 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Pending Questions</p>
              <p className="text-2xl text-gray-800">8</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5FB89A]/10 to-[#5FB89A]/20 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-[#5FB89A]" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Answered Today</p>
              <p className="text-2xl text-gray-800">12</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A90E2]/10 to-[#4A90E2]/20 flex items-center justify-center">
              <Pin className="w-5 h-5 text-[#4A90E2]" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Pinned Topics</p>
              <p className="text-2xl text-gray-800">3</p>
            </div>
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg text-gray-800">Recent Questions</h3>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm text-gray-700 hover:bg-gray-200 transition-colors duration-200">
              All
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors duration-200">
              Unanswered
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {questions.map((q) => (
            <div key={q.id} className={`p-6 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${
              q.answered ? "bg-green-50/30 border-green-100" : "bg-orange-50/30 border-orange-100"
            }`}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#5FB89A]/20 to-[#4A90E2]/20 flex items-center justify-center shrink-0">
                  <span className="text-sm text-[#5FB89A]">
                    {q.student
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-gray-800">{q.question}</h4>
                        {q.answered && <CheckCircle2 className="w-4 h-4 text-[#5FB89A]" />}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{q.preview}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{q.student}</span>
                        <span>{q.time}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 mt-4">
                    <div className="flex items-center gap-1.5 text-gray-500">
                      <MessageSquare className="w-4 h-4" />
                      <span className="text-sm">{q.replies} replies</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-500">
                      <ThumbsUp className="w-4 h-4" />
                      <span className="text-sm">{q.likes}</span>
                    </div>
                    <button className="ml-auto px-4 py-2 bg-gradient-to-r from-[#5FB89A] to-[#4A90E2] text-white rounded-lg hover:shadow-md transition-all duration-200 text-sm">
                      {q.answered ? "View Response" : "Answer"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

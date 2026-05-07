import { MessageCircle, ThumbsUp, CheckCircle2, Search } from "lucide-react";

export function Discussion() {
  const discussions = [
    {
      id: 1,
      author: "Alex Chen",
      role: "student",
      topic: "Confusion about Schrödinger equation",
      preview: "I'm having trouble understanding how to apply the time-dependent version...",
      replies: 8,
      likes: 12,
      hasLecturerResponse: true,
      time: "2 hours ago",
    },
    {
      id: 2,
      author: "Maria Lopez",
      role: "student",
      topic: "Best approach for studying thermodynamics?",
      preview: "What resources do you recommend for understanding entropy better?",
      replies: 5,
      likes: 7,
      hasLecturerResponse: false,
      time: "5 hours ago",
    },
    {
      id: 3,
      author: "Dr. Johnson",
      role: "lecturer",
      topic: "Additional resources for upcoming exam",
      preview: "I've compiled a list of practice problems that cover all topics...",
      replies: 15,
      likes: 34,
      hasLecturerResponse: true,
      time: "1 day ago",
    },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl text-gray-800 mb-2">Discussion Forum</h1>
        <p className="text-gray-500">Ask questions and collaborate with peers and lecturers</p>
      </div>

      {/* Search and New */}
      <div className="flex gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search discussions..."
            className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4A90E2]/20"
          />
        </div>
        <button className="px-6 py-3 bg-gradient-to-r from-[#4A90E2] to-[#5FB89A] text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200">
          New Discussion
        </button>
      </div>

      {/* Discussions List */}
      <div className="space-y-4">
        {discussions.map((discussion) => (
          <div
            key={discussion.id}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:scale-[1.01] transition-all duration-200 cursor-pointer"
          >
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4A90E2]/20 to-[#5FB89A]/20 flex items-center justify-center shrink-0">
                <span className="text-[#4A90E2]">
                  {discussion.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-gray-800">{discussion.topic}</h3>
                  {discussion.hasLecturerResponse && (
                    <CheckCircle2 className="w-4 h-4 text-[#5FB89A] shrink-0" />
                  )}
                </div>
                <p className="text-sm text-gray-500 mb-3 line-clamp-1">{discussion.preview}</p>
                <div className="flex items-center gap-6 text-sm">
                  <span className="text-gray-600">
                    <span className={discussion.role === "lecturer" ? "text-[#5FB89A]" : ""}>
                      {discussion.author}
                    </span>
                    {discussion.role === "lecturer" && (
                      <span className="ml-2 px-2 py-0.5 bg-[#5FB89A]/10 text-[#5FB89A] rounded-md text-xs">
                        Lecturer
                      </span>
                    )}
                  </span>
                  <span className="text-gray-400">{discussion.time}</span>
                  <div className="flex items-center gap-4 ml-auto">
                    <div className="flex items-center gap-1.5 text-gray-500">
                      <MessageCircle className="w-4 h-4" />
                      <span>{discussion.replies}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-500">
                      <ThumbsUp className="w-4 h-4" />
                      <span>{discussion.likes}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState } from "react";
import { Send, Mic, Lightbulb, HelpCircle, BookOpen } from "lucide-react";

export function AITutor() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi Sarah! I'm your AI tutor. Ask me anything about your studies, and I'll help you understand it better.",
    },
  ]);
  const [input, setInput] = useState("");

  const quickActions = [
    { icon: Lightbulb, label: "Explain Simply", color: "from-yellow-400 to-orange-400" },
    { icon: BookOpen, label: "Give Example", color: "from-[#4A90E2] to-[#5FB89A]" },
    { icon: HelpCircle, label: "Quiz Me", color: "from-purple-400 to-pink-400" },
  ];

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", content: input }]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I'd be happy to help with that! Let me explain...",
        },
      ]);
    }, 1000);
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-white via-blue-50/10 to-transparent">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 p-6">
        <h1 className="text-2xl text-gray-800 mb-1">AI Tutor</h1>
        <p className="text-gray-500">Your personal learning assistant</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-auto p-6 space-y-6">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-2xl rounded-2xl p-4 ${
                message.role === "user"
                  ? "bg-gradient-to-r from-[#4A90E2] to-[#5FB89A] text-white"
                  : "bg-white border border-gray-100 text-gray-800 shadow-sm"
              }`}
            >
              <p className="leading-relaxed">{message.content}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="px-6 py-4 bg-white/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-gray-500 mb-3">Quick Actions</p>
          <div className="flex gap-3">
            {quickActions.map((action) => (
              <button
                key={action.label}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-gray-100 hover:shadow-md hover:scale-105 transition-all duration-200 text-sm text-gray-700"
              >
                <div className={`w-6 h-6 rounded-lg bg-gradient-to-r ${action.color} flex items-center justify-center`}>
                  <action.icon className="w-3.5 h-3.5 text-white" />
                </div>
                {action.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-100 p-6">
        <div className="max-w-4xl mx-auto flex gap-3">
          <button className="w-12 h-12 rounded-xl bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors duration-200">
            <Mic className="w-5 h-5 text-gray-600" />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 px-6 py-3 bg-gray-50 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-[#4A90E2]/20 transition-all duration-200"
          />
          <button
            onClick={handleSend}
            className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#4A90E2] to-[#5FB89A] text-white flex items-center justify-center hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

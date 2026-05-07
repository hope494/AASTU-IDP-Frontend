import { useState } from "react";
import { Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";

export function ExamSimulation() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const questions = [
    {
      question: "What is the derivative of x² with respect to x?",
      options: ["x", "2x", "x²", "2"],
      correct: 1,
      explanation: "The power rule states that d/dx(xⁿ) = n·xⁿ⁻¹. For x², this gives 2·x²⁻¹ = 2x.",
    },
    {
      question: "Which data structure uses LIFO principle?",
      options: ["Queue", "Stack", "Array", "Tree"],
      correct: 1,
      explanation: "Stack follows Last-In-First-Out (LIFO) principle, where the last element added is the first to be removed.",
    },
  ];

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    setShowFeedback(true);
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setShowFeedback(false);
    setCurrentQuestion((prev) => Math.min(prev + 1, questions.length - 1));
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-white via-purple-50/10 to-transparent">
      {/* Header with Timer */}
      <div className="bg-white border-b border-gray-100 p-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl text-gray-800 mb-1">Practice Exam</h1>
            <p className="text-gray-500">
              Question {currentQuestion + 1} of {questions.length}
            </p>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
            <Clock className="w-5 h-5 text-purple-600" />
            <span className="text-purple-700">45:32</span>
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100">
            <h2 className="text-xl text-gray-800 mb-8 leading-relaxed">
              {questions[currentQuestion].question}
            </h2>

            <div className="space-y-3 mb-8">
              {questions[currentQuestion].options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === questions[currentQuestion].correct;
                const showCorrect = showFeedback && isCorrect;
                const showIncorrect = showFeedback && isSelected && !isCorrect;

                return (
                  <button
                    key={index}
                    onClick={() => !showFeedback && handleAnswer(index)}
                    disabled={showFeedback}
                    className={`w-full text-left px-6 py-4 rounded-xl border-2 transition-all duration-200 ${
                      showCorrect
                        ? "bg-green-50 border-green-400 text-green-800"
                        : showIncorrect
                        ? "bg-red-50 border-red-400 text-red-800"
                        : isSelected
                        ? "bg-blue-50 border-[#4A90E2] text-gray-800"
                        : "bg-white border-gray-200 hover:border-gray-300 text-gray-700"
                    } ${!showFeedback && "hover:bg-gray-50"} disabled:cursor-not-allowed`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {showCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                      {showIncorrect && <XCircle className="w-5 h-5 text-red-600" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Feedback Panel */}
            {showFeedback && (
              <div className="bg-blue-50/50 rounded-xl p-6 border border-blue-100">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#4A90E2] mt-0.5" />
                  <div>
                    <h3 className="text-gray-800 mb-2">Explanation</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {questions[currentQuestion].explanation}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {showFeedback && (
            <div className="flex justify-end mt-6">
              <button
                onClick={handleNext}
                className="px-8 py-3 bg-gradient-to-r from-[#4A90E2] to-[#5FB89A] text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200"
              >
                {currentQuestion === questions.length - 1 ? "Finish Exam" : "Next Question"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";

export function InteractiveLearning() {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 8;

  const steps = [
    {
      title: "Introduction to Wave-Particle Duality",
      content: "Light behaves both as a wave and as a particle. This fundamental concept was revolutionary in physics.",
    },
    {
      title: "The Double-Slit Experiment",
      content: "When light passes through two slits, it creates an interference pattern, proving its wave nature.",
    },
  ];

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-white via-blue-50/10 to-transparent">
      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="h-1.5 bg-gray-100">
          <div
            className="h-full bg-gradient-to-r from-[#4A90E2] to-[#5FB89A] transition-all duration-300"
            style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
          />
        </div>
        <div className="p-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl text-gray-800 mb-1">Quantum Mechanics</h1>
            <p className="text-gray-500">
              Step {currentStep + 1} of {totalSteps}
            </p>
          </div>
          <div className="text-sm text-gray-500">
            {Math.round(((currentStep + 1) / totalSteps) * 100)}% Complete
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100 mb-8">
            <h2 className="text-2xl text-gray-800 mb-6">{steps[currentStep % steps.length].title}</h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              {steps[currentStep % steps.length].content}
            </p>

            {/* Illustration Placeholder */}
            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl h-64 flex items-center justify-center mb-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-white/50 flex items-center justify-center mx-auto mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#4A90E2] to-[#5FB89A]" />
                </div>
                <p className="text-gray-500">Visual Illustration</p>
              </div>
            </div>

            {/* Checkpoint Quiz */}
            {currentStep % 3 === 2 && (
              <div className="bg-blue-50/50 rounded-xl p-6 border border-blue-100">
                <h3 className="text-gray-800 mb-4">Quick Check</h3>
                <p className="text-gray-600 mb-4">What does wave-particle duality describe?</p>
                <div className="space-y-2">
                  {[
                    "Light behaves both as a wave and particle",
                    "Particles can only be waves",
                    "Light is only a particle",
                  ].map((option, i) => (
                    <button
                      key={i}
                      className="w-full text-left px-4 py-3 bg-white rounded-xl hover:bg-blue-50 hover:border-[#4A90E2] border border-gray-200 transition-all duration-200"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white border-t border-gray-100 p-6">
        <div className="max-w-3xl mx-auto flex justify-between">
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          <button
            onClick={() => setCurrentStep(Math.min(totalSteps - 1, currentStep + 1))}
            disabled={currentStep === totalSteps - 1}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4A90E2] to-[#5FB89A] text-white hover:shadow-lg hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
          >
            {currentStep === totalSteps - 1 ? (
              <>
                <CheckCircle className="w-5 h-5" />
                Complete
              </>
            ) : (
              <>
                Next
                <ChevronRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

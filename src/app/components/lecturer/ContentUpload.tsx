import { useState } from "react";
import { Upload, FileText, CheckCircle, Loader2, Sparkles } from "lucide-react";

export function ContentUpload() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([
    {
      name: "Quantum_Mechanics_Ch5.pdf",
      status: "processed",
      topics: ["Wave Functions", "Schrödinger Equation", "Quantum States"],
      questions: 24,
    },
    {
      name: "Thermodynamics_Lecture.pptx",
      status: "processing",
      topics: [],
      questions: 0,
    },
  ]);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl text-gray-800 mb-2">Content Upload</h1>
        <p className="text-gray-500">Upload course materials for AI analysis and question generation</p>
      </div>

      {/* Upload Zone */}
      <div
        onDragEnter={() => setIsDragging(true)}
        onDragLeave={() => setIsDragging(false)}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        className={`mb-8 border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-200 ${
          isDragging
            ? "border-[#5FB89A] bg-[#5FB89A]/5 scale-[1.02]"
            : "border-gray-200 bg-white hover:border-gray-300"
        }`}
      >
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#5FB89A]/10 to-[#5FB89A]/20 flex items-center justify-center mx-auto mb-4">
          <Upload className="w-8 h-8 text-[#5FB89A]" />
        </div>
        <h3 className="text-lg text-gray-800 mb-2">Drop your files here</h3>
        <p className="text-gray-500 mb-6">or click to browse</p>
        <button className="px-8 py-3 bg-gradient-to-r from-[#5FB89A] to-[#4A90E2] text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200">
          Select Files
        </button>
        <p className="text-sm text-gray-400 mt-4">Supports PDF, PPTX, DOCX (max 50MB)</p>
      </div>

      {/* Uploaded Files */}
      <div>
        <h3 className="text-lg text-gray-800 mb-4">Uploaded Content</h3>
        <div className="space-y-4">
          {uploadedFiles.map((file, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-[#4A90E2]" />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-gray-800 mb-1">{file.name}</h4>
                      <div className="flex items-center gap-2">
                        {file.status === "processed" ? (
                          <>
                            <CheckCircle className="w-4 h-4 text-[#5FB89A]" />
                            <span className="text-sm text-[#5FB89A]">Processing complete</span>
                          </>
                        ) : (
                          <>
                            <Loader2 className="w-4 h-4 text-[#4A90E2] animate-spin" />
                            <span className="text-sm text-[#4A90E2]">AI analyzing content...</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {file.status === "processed" && (
                    <div className="space-y-3">
                      <div className="p-4 bg-gradient-to-r from-blue-50/50 to-green-50/50 rounded-xl border border-blue-100">
                        <div className="flex items-center gap-2 mb-2">
                          <Sparkles className="w-4 h-4 text-[#4A90E2]" />
                          <span className="text-sm text-gray-700">AI Extracted Topics</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {file.topics.map((topic) => (
                            <span
                              key={topic}
                              className="px-3 py-1 bg-white rounded-lg text-sm text-gray-700 border border-gray-200"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">{file.questions} practice questions generated</span>
                        <button className="text-[#4A90E2] hover:underline">Review & Edit</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

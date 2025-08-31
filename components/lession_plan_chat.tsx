"use client";

import React, { useState, useRef, useEffect } from "react";

function LessonPlanChatDemo() {
  const steps = [
    "Topic to be taught",
    "Grade level",
    "Time available",
    "Number of students",
    "Male/Female ratio",
    "Space availability",
    "Available resources",
    "Mother tongue",
    "Medium of instruction",
    "Prior knowledge",
    "Other constraints",
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [tags, setTags] = useState<{ label: string; value: string }[]>([]);
  const [demoResponse, setDemoResponse] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [tags, demoResponse, isTyping]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && inputValue.trim() !== "") {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    if (inputValue.trim() === "") return;

    const newTag = {
      label: steps[currentStep],
      value: inputValue.trim(),
    };

    const updatedTags = [...tags, newTag];
    setTags(updatedTags);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI typing
    setTimeout(() => {
      setIsTyping(false);
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        generateDemoResponse(updatedTags);
      }
    }, 1000);
  };

  const removeTag = (index: number) => {
    const updatedTags = tags.filter((_, i) => i !== index);
    setTags(updatedTags);
    setCurrentStep(updatedTags.length);
    setDemoResponse(null);
  };

  const generateDemoResponse = (data: { label: string; value: string }[]) => {
    const lookup: Record<string, string> = {};
    data.forEach((d) => (lookup[d.label] = d.value));

    const response = `
📘 Lesson Plan (Demo)
────────────────────────────
Topic: ${lookup["Topic to be taught"] || "N/A"}
Grade: ${lookup["Grade level"] || "N/A"}
Time: ${lookup["Time available"] || "N/A"} minutes
Students: ${lookup["Number of students"] || "N/A"}
Ratio: ${lookup["Male/Female ratio"] || "N/A"}
Mother Tongue: ${lookup["Mother tongue"] || "N/A"}
Medium: ${lookup["Medium of instruction"] || "N/A"}
Resources: ${lookup["Available resources"] || "N/A"}
Prior Knowledge: ${lookup["Prior knowledge"] || "None"}
Constraints: ${lookup["Other constraints"] || "None"}

🎯 Objective:
Students will gain an understanding of ${lookup["Topic to be taught"] || "the subject"}.

📖 Activities:
1. Warm-up and Introduction (5 min)
2. Main Activity – ${lookup["Topic to be taught"] || "the topic"} (20 min)
3. Group Discussion (10 min)
4. Recap & Q&A (5 min)

✅ Expected Outcome:
By the end, students will be able to explain key concepts of ${lookup["Topic to be taught"] || "the lesson"}.
    `;
    setDemoResponse(response);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mr-3">
            <span className="text-white text-sm font-bold">AI</span>
          </div>
          <h1 className="text-xl font-semibold">Lesson Plan Assistant</h1>
        </div>
        <button className="text-gray-500 hover:text-gray-700">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-white">
        <div className="max-w-3xl mx-auto">
          {/* Welcome message */}
          <div className="flex mb-6">
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mr-3 flex-shrink-0">
              <span className="text-white text-sm font-bold">AI</span>
            </div>
            <div className="bg-gray-100 rounded-2xl px-4 py-3 rounded-bl-none max-w-md">
              <p className="text-gray-800">
                Hello! I'll help you create a lesson plan. Let's start by gathering some information.
              </p>
            </div>
          </div>

          {/* Conversation */}
          {tags.map((tag, index) => (
            <React.Fragment key={index}>
              {/* User message */}
              <div className="flex mb-6 justify-end">
                <div className="bg-blue-500 text-white rounded-2xl px-4 py-3 rounded-br-none max-w-md">
                  <p>{tag.value}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center ml-3 flex-shrink-0">
                  <span className="text-white text-xs font-medium">U</span>
                </div>
              </div>

              {/* AI response */}
              <div className="flex mb-6">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-white text-sm font-bold">AI</span>
                </div>
                <div className="bg-gray-100 rounded-2xl px-4 py-3 rounded-bl-none max-w-md">
                  <p className="text-gray-800">
                    {index < steps.length - 1 ? (
                      <>Great! Now, what's the <span className="font-medium">{steps[index + 1].toLowerCase()}</span>?</>
                    ) : (
                      "Thanks! I have all the information I need to create your lesson plan."
                    )}
                  </p>
                </div>
              </div>
            </React.Fragment>
          ))}

          {/* Current question */}
          {!demoResponse && currentStep < steps.length && (
            <div className="flex mb-6">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-white text-sm font-bold">AI</span>
              </div>
              <div className="bg-gray-100 rounded-2xl px-4 py-3 rounded-bl-none max-w-md">
                <p className="text-gray-800">
                  What's the <span className="font-medium">{steps[currentStep].toLowerCase()}</span>?
                </p>
              </div>
            </div>
          )}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex mb-6">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-white text-sm font-bold">AI</span>
              </div>
              <div className="bg-gray-100 rounded-2xl px-4 py-3 rounded-bl-none max-w-md">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"></div>
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}

          {/* Demo response */}
          {demoResponse && (
            <div className="flex mb-6">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-white text-sm font-bold">AI</span>
              </div>
              <div className="bg-gray-100 rounded-2xl px-4 py-3 rounded-bl-none max-w-3xl">
                <div className="whitespace-pre-line text-gray-800">
                  {demoResponse}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">Would you like to make any changes to this lesson plan?</p>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input area */}
      {currentStep < steps.length && !demoResponse && (
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="max-w-3xl mx-auto flex items-end">
            <div className="flex-1 border border-gray-300 rounded-lg flex items-end bg-white">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Enter the ${steps[currentStep].toLowerCase()}...`}
                className="flex-1 p-3 rounded-lg focus:outline-none resize-none max-h-40"
                rows={1}
              />
              <button
                onClick={handleSubmit}
                disabled={inputValue.trim() === ""}
                className={`m-2 p-2 rounded-lg ${
                  inputValue.trim() === ""
                    ? "text-gray-400 cursor-not-allowed"
                    : "text-blue-500 hover:bg-blue-50"
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
          <p className="text-xs text-center text-gray-500 mt-2">
            Press Enter to send. Shift+Enter for a new line.
          </p>
        </div>
      )}

      {/* Edit options after completion */}
      {demoResponse && (
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="max-w-3xl mx-auto flex justify-center space-x-4">
            <button 
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              onClick={() => {
                setTags([]);
                setCurrentStep(0);
                setDemoResponse(null);
              }}
            >
              Start Over
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Download Lesson Plan
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Make Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default LessonPlanChatDemo;
"use client";

import { CheckCircle, AlertCircle, Info, Zap } from "lucide-react";

export default function ATSTips() {
  const tips = [
    {
      icon: <CheckCircle className="w-5 h-5 text-green-500" />,
      title: "Use Standard Section Headers",
      description: "Stick to common headers like 'Work Experience', 'Education', 'Skills' instead of creative alternatives.",
      type: "success"
    },
    {
      icon: <AlertCircle className="w-5 h-5 text-orange-500" />,
      title: "Include Relevant Keywords",
      description: "Use keywords from the job description naturally throughout your resume to pass ATS filters.",
      type: "warning"
    },
    {
      icon: <Info className="w-5 h-5 text-blue-500" />,
      title: "Choose Simple Formatting",
      description: "Avoid complex layouts, graphics, and unusual fonts that ATS systems might not read properly.",
      type: "info"
    },
    {
      icon: <Zap className="w-5 h-5 text-purple-500" />,
      title: "Quantify Your Achievements",
      description: "Use numbers and metrics to demonstrate your impact (e.g., 'Increased sales by 25%').",
      type: "tip"
    }
  ];

  const getBackgroundColor = (type: string) => {
    switch (type) {
      case "success": return "bg-green-50 border-green-200";
      case "warning": return "bg-orange-50 border-orange-200";
      case "info": return "bg-blue-50 border-blue-200";
      case "tip": return "bg-purple-50 border-purple-200";
      default: return "bg-gray-50 border-gray-200";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-brand-navy mb-2">
          ATS Optimization Tips
        </h2>
        <p className="text-gray-600 text-sm">
          Follow these guidelines to ensure your resume passes Applicant Tracking Systems (ATS)
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {tips.map((tip, index) => (
          <div 
            key={index}
            className={`p-4 rounded-lg border ${getBackgroundColor(tip.type)}`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                {tip.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1 text-sm">
                  {tip.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {tip.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-brand-navy/5 to-brand-orange/5 rounded-lg border border-brand-navy/10">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 bg-brand-navy rounded-full flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-brand-navy mb-1">
              Pro Tip: AI Enhancement
            </h3>
            <p className="text-gray-700 text-sm">
              Use our AI enhancement feature to automatically optimize your resume content for ATS compatibility while maintaining readability for human recruiters.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
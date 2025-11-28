"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import DashboardNav from "@/components/DashboardNav";
import { FileText, Sparkles, Download, Copy, Edit2, Check, X } from "lucide-react";
import { downloadCoverLetterPDF } from "@/lib/pdfGenerator";

export default function ApplicationsPage() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);
  const [generatedLetter, setGeneratedLetter] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editedLetter, setEditedLetter] = useState("");
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    type: "cover-letter",
    jobTitle: "",
    companyName: "",
    jobDescription: "",
    tone: "professional"
  });

  // Load URL params after mount to avoid hydration mismatch
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      const type = searchParams.get('type');
      const title = searchParams.get('title');
      const company = searchParams.get('company');
      
      if (type || title || company) {
        setFormData(prev => ({
          ...prev,
          type: type || prev.type,
          jobTitle: title || prev.jobTitle,
          companyName: company || prev.companyName
        }));
      }
      setMounted(true);
    }
  }, []);

  if (status === "unauthenticated") {
    redirect("/auth/signin");
  }

  const generateLetter = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/applications/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      if (result.success) {
        setGeneratedLetter(result.letter);
      }
    } catch (error) {
      console.error("Generation failed:", error);
    }
    setLoading(false);
  };

  const copyToClipboard = () => {
    const textToCopy = isEditing ? editedLetter : generatedLetter;
    navigator.clipboard.writeText(textToCopy);
    alert("Copied to clipboard!");
  };

  const downloadPDF = () => {
    const letterContent = isEditing ? editedLetter : generatedLetter;
    if (letterContent) {
      downloadCoverLetterPDF(
        letterContent,
        formData.jobTitle,
        formData.companyName
      );
    }
  };

  const startEditing = () => {
    setEditedLetter(generatedLetter);
    setIsEditing(true);
  };

  const saveEdits = () => {
    setGeneratedLetter(editedLetter);
    setIsEditing(false);
  };

  const cancelEditing = () => {
    setEditedLetter("");
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardNav />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Application Letter Generator</h1>
          <p className="text-gray-600 mt-2">Generate AI-powered cover letters and application essays</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4">Letter Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Letter Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="cover-letter">Cover Letter</option>
                    <option value="motivation-letter">Motivation Letter</option>
                    <option value="scholarship-essay">Scholarship Essay</option>
                    <option value="statement-of-purpose">Statement of Purpose</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {formData.type === "scholarship-essay" ? "Scholarship Name" : "Job Title / Position"}
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Software Developer, Tech Excellence Scholarship"
                    value={formData.jobTitle}
                    onChange={(e) => setFormData({...formData, jobTitle: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {formData.type === "scholarship-essay" ? "Organization" : "Company Name"}
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., TechCorp, Future Tech Foundation"
                    value={formData.companyName}
                    onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {formData.type === "scholarship-essay" ? "Requirements / Criteria" : "Job Description"}
                  </label>
                  <textarea
                    placeholder="Paste the job description or scholarship requirements here..."
                    value={formData.jobDescription}
                    onChange={(e) => setFormData({...formData, jobDescription: e.target.value})}
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tone</label>
                  <select
                    value={formData.tone}
                    onChange={(e) => setFormData({...formData, tone: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="professional">Professional</option>
                    <option value="enthusiastic">Enthusiastic</option>
                    <option value="formal">Formal</option>
                    <option value="conversational">Conversational</option>
                  </select>
                </div>

                <button
                  onClick={generateLetter}
                  disabled={loading || !formData.jobTitle || !formData.companyName}
                  className="w-full flex items-center justify-center gap-2 bg-primary-500 text-white py-3 rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  <Sparkles className="w-5 h-5" />
                  {loading ? "Generating..." : "Generate Letter"}
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4">Tips</h2>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2"></div>
                  <p>Provide detailed job descriptions for better personalization</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2"></div>
                  <p>Complete your profile for more accurate content generation</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2"></div>
                  <p>Review and customize the generated letter before sending</p>
                </div>
              </div>
            </div>
          </div>

          {/* Generated Letter */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Generated Letter</h2>
              {generatedLetter && (
                <div className="flex gap-2">
                  {isEditing ? (
                    <>
                      <button
                        onClick={saveEdits}
                        className="flex items-center gap-2 text-green-600 hover:text-green-700 px-3 py-1 rounded-lg hover:bg-green-50 transition"
                      >
                        <Check className="w-4 h-4" />
                        Save
                      </button>
                      <button
                        onClick={cancelEditing}
                        className="flex items-center gap-2 text-red-600 hover:text-red-700 px-3 py-1 rounded-lg hover:bg-red-50 transition"
                      >
                        <X className="w-4 h-4" />
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={startEditing}
                        className="flex items-center gap-2 text-primary-600 hover:text-primary-700 px-3 py-1 rounded-lg hover:bg-primary-50 transition"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={copyToClipboard}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 px-3 py-1 rounded-lg hover:bg-gray-100 transition"
                      >
                        <Copy className="w-4 h-4" />
                        Copy
                      </button>
                      <button 
                        onClick={downloadPDF}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 px-3 py-1 rounded-lg hover:bg-gray-100 transition"
                      >
                        <Download className="w-4 h-4" />
                        Download PDF
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="min-h-[500px] border border-gray-200 rounded-lg p-4">
              {generatedLetter ? (
                isEditing ? (
                  <textarea
                    value={editedLetter}
                    onChange={(e) => setEditedLetter(e.target.value)}
                    className="w-full h-full min-h-[500px] text-gray-800 leading-relaxed border-none focus:ring-0 focus:outline-none resize-none"
                  />
                ) : (
                  <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                    {generatedLetter}
                  </div>
                )
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <FileText className="w-16 h-16 mb-4" />
                  <p className="text-center">
                    Fill in the details and click "Generate Letter" to create your personalized application letter
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardNav from "@/components/DashboardNav";
import Breadcrumb from "@/components/Breadcrumb";
import ResumeTemplateSelector from "@/components/ResumeTemplateSelector";
import ResumeForm, { ResumeData } from "@/components/ResumeForm";
import ResumePreview from "@/components/ResumePreview";
import ATSTips from "@/components/ATSTips";
import { Sparkles, Download, Save, ArrowLeft, ArrowRight, Palette, Layout } from "lucide-react";
import { downloadResumePDF } from "@/lib/pdfGenerator";
import { ResumeTemplate } from "@/lib/resumeTemplates";

export default function CreateResume() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeTemplate | null>(null);
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      fullName: "",
      jobTitle: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      website: "",
      photo: ""
    },
    summary: "",
    experience: [],
    education: [],
    skills: [],
    certifications: [],
    customization: {
      colorScheme: "default",
      layout: "single-column",
      includePhoto: false
    }
  });

  const totalSteps = 3;

  const handleTemplateSelect = (template: ResumeTemplate) => {
    setSelectedTemplate(template);
  };

  const handleDataChange = (data: Partial<ResumeData>) => {
    setResumeData(prev => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const generateWithAI = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/resume/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...resumeData,
          template: selectedTemplate?.id
        })
      });
      
      const result = await response.json();
      if (result.success) {
        setResumeData(result.resume);
      }
    } catch (error) {
      console.error("AI generation failed:", error);
    }
    setLoading(false);
  };

  const saveResume = async () => {
    try {
      const response = await fetch("/api/resume/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...resumeData,
          template: selectedTemplate?.id
        })
      });
      
      if (response.ok) {
        router.push("/dashboard/resume");
      }
    } catch (error) {
      console.error("Save failed:", error);
    }
  };

  const downloadPDF = () => {
    downloadResumePDF(resumeData, `${resumeData.personalInfo.fullName || 'resume'}.pdf`);
  };

  const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Create a preview URL for the photo
    const photoUrl = URL.createObjectURL(file);
    setResumeData({
      ...resumeData,
      personalInfo: { ...resumeData.personalInfo, photo: photoUrl },
      customization: { ...resumeData.customization, includePhoto: true }
    });

    // In a real app, you would upload to a server here
    // const formData = new FormData();
    // formData.append('photo', file);
    // const response = await fetch('/api/profile/upload-picture', {
    //   method: 'POST',
    //   body: formData
    // });
  };

  const removePhoto = () => {
    setResumeData({
      ...resumeData,
      personalInfo: { ...resumeData.personalInfo, photo: "" },
      customization: { ...resumeData.customization, includePhoto: false }
    });
  };



  const getTemplateStyles = () => {
    if (!selectedTemplate) {
      return {
        headerBg: "bg-blue-50",
        headerText: "text-blue-900", 
        accentColor: "text-blue-600",
        borderColor: "border-blue-200"
      };
    }

    // Get custom color scheme
    const getCustomColors = () => {
      switch (resumeData.customization.colorScheme) {
        case "warm":
          return { primary: "#C53030", accent: "#E53E3E", bg: "bg-red-50", text: "text-red-900", accentText: "text-red-600" };
        case "cool":
          return { primary: "#2D3748", accent: "#4299E1", bg: "bg-blue-50", text: "text-blue-900", accentText: "text-blue-600" };
        case "nature":
          return { primary: "#2F855A", accent: "#48BB78", bg: "bg-green-50", text: "text-green-900", accentText: "text-green-600" };
        case "sunset":
          return { primary: "#DD6B20", accent: "#ED8936", bg: "bg-orange-50", text: "text-orange-900", accentText: "text-orange-600" };
        default:
          return { primary: "#1A365D", accent: "#3182CE", bg: "bg-gray-50", text: "text-gray-900", accentText: "text-brand-navy" };
      }
    };

    const colors = getCustomColors();
    
    return {
      headerBg: colors.bg,
      headerText: colors.text,
      accentColor: colors.accentText,
      borderColor: "border-gray-200",
      templateName: selectedTemplate.name,
      customColors: colors
    };
  };

  const templateStyles = getTemplateStyles();

  return (
    <div className="min-h-screen bg-brand-navy">
      <div className="bg-white min-h-screen">
        <DashboardNav />
        <Breadcrumb />
        
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold text-brand-navy">Create Resume</h1>
              <div className="text-sm text-gray-500">
                Step {currentStep} of {totalSteps}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-brand-navy h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          {/* Step 1: Template Selection */}
          {currentStep === 1 && (
            <div className="animate-fade-in">
              <ResumeTemplateSelector 
                onTemplateSelect={handleTemplateSelect}
                selectedTemplateId={selectedTemplate?.id}
              />
              
              <div className="flex justify-end mt-8">
                <button
                  onClick={nextStep}
                  disabled={!selectedTemplate}
                  className="flex items-center gap-2 bg-brand-navy text-white px-6 py-3 rounded-lg hover:bg-brand-navy/90 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Continue to Customization
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Customization */}
          {currentStep === 2 && selectedTemplate && (
            <div className="animate-fade-in">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-brand-navy mb-2">Customize Your Resume</h2>
                <p className="text-gray-600">Personalize colors, layout, and add your photo</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                <h3 className="text-lg font-semibold text-brand-navy mb-4">Selected Template</h3>
                <div className="p-4 border border-gray-200 rounded-lg mb-6">
                  <p className="text-gray-700">
                    <strong>{selectedTemplate.name}</strong> - {selectedTemplate.description}
                  </p>
                </div>

                {/* Customization Options - Only for non-formal templates */}
                {selectedTemplate.allowsCustomization && (
                  <div className="space-y-8">
                    {/* Color Scheme Selection */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Palette className="w-5 h-5 text-brand-navy" />
                        <h4 className="font-semibold text-gray-900">Color Scheme</h4>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        {[
                          { id: "default", name: "Default", primary: "#1A365D", accent: "#3182CE" },
                          { id: "warm", name: "Warm", primary: "#C53030", accent: "#E53E3E" },
                          { id: "cool", name: "Cool", primary: "#2D3748", accent: "#4299E1" },
                          { id: "nature", name: "Nature", primary: "#2F855A", accent: "#48BB78" },
                          { id: "sunset", name: "Sunset", primary: "#DD6B20", accent: "#ED8936" }
                        ].map((color) => (
                          <button
                            key={color.id}
                            onClick={() => handleDataChange({
                              customization: { ...resumeData.customization, colorScheme: color.id }
                            })}
                            className={`p-4 rounded-lg border-2 transition ${
                              resumeData.customization.colorScheme === color.id
                                ? 'border-brand-navy bg-brand-navy/5'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <div className="flex gap-2 mb-2 justify-center">
                              <div 
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: color.primary }}
                              />
                              <div 
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: color.accent }}
                              />
                            </div>
                            <p className="text-xs font-medium text-gray-900">{color.name}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Layout Selection */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Layout className="w-5 h-5 text-brand-navy" />
                        <h4 className="font-semibold text-gray-900">Layout</h4>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { id: "single-column", name: "Single Column", description: "Traditional vertical layout" },
                          { id: "two-column", name: "Two Column", description: "Sidebar with main content" }
                        ].map((layout) => (
                          <button
                            key={layout.id}
                            onClick={() => handleDataChange({
                              customization: { ...resumeData.customization, layout: layout.id }
                            })}
                            className={`p-4 rounded-lg border-2 transition text-left ${
                              resumeData.customization.layout === layout.id
                                ? 'border-brand-navy bg-brand-navy/5'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <div className="mb-3">
                              {layout.id === "single-column" ? (
                                <div className="w-full h-12 bg-gray-300 rounded"></div>
                              ) : (
                                <div className="flex gap-2">
                                  <div className="w-1/3 h-12 bg-gray-300 rounded"></div>
                                  <div className="w-2/3 h-12 bg-gray-200 rounded"></div>
                                </div>
                              )}
                            </div>
                            <p className="font-medium text-gray-900 text-sm">{layout.name}</p>
                            <p className="text-xs text-gray-600">{layout.description}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Photo Option */}
                    {selectedTemplate.supportsPhoto && (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Profile Photo</h4>
                        <div className="flex items-center gap-4">
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              checked={resumeData.customization.includePhoto}
                              onChange={(e) => handleDataChange({
                                customization: { ...resumeData.customization, includePhoto: e.target.checked }
                              })}
                              className="mr-2"
                            />
                            <span className="text-sm text-gray-700">Include profile photo</span>
                          </label>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {!selectedTemplate.allowsCustomization && (
                  <div className="text-center py-8">
                    <p className="text-gray-600">
                      The {selectedTemplate.name} template maintains a traditional professional appearance without customization options.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex justify-between">
                <button
                  onClick={prevStep}
                  className="flex items-center gap-2 text-brand-navy hover:text-brand-navy/80 transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Templates
                </button>
                <button
                  onClick={nextStep}
                  className="flex items-center gap-2 bg-brand-navy text-white px-6 py-3 rounded-lg hover:bg-brand-navy/90 transition"
                >
                  Continue to Content
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Content Creation */}
          {currentStep === 3 && selectedTemplate && (
            <div className="animate-fade-in">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-brand-navy mb-2">Build Your Resume</h2>
                <p className="text-gray-600">Fill in your details and watch your resume come to life</p>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center mb-8">
                <button
                  onClick={prevStep}
                  className="flex items-center gap-2 text-brand-navy hover:text-brand-navy/80 transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Customization
                </button>
                <div className="flex gap-3">
                  <button
                    onClick={generateWithAI}
                    disabled={loading}
                    className="flex items-center gap-2 bg-brand-orange text-white px-4 py-2 rounded-lg hover:bg-brand-orange/90 disabled:opacity-50 transition"
                  >
                    <Sparkles className="w-4 h-4" />
                    {loading ? "Generating..." : "AI Enhance"}
                  </button>
                  <button
                    onClick={downloadPDF}
                    className="flex items-center gap-2 bg-accent-green text-white px-4 py-2 rounded-lg hover:bg-accent-green/90 transition"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </button>
                  <button
                    onClick={saveResume}
                    className="flex items-center gap-2 bg-brand-navy text-white px-4 py-2 rounded-lg hover:bg-brand-navy/90 transition"
                  >
                    <Save className="w-4 h-4" />
                    Save Resume
                  </button>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Form */}
                <div className="animate-slide-in-left">
                  <ResumeForm
                    resumeData={resumeData}
                    onDataChange={handleDataChange}
                    allowsCustomization={selectedTemplate.allowsCustomization}
                    supportsPhoto={selectedTemplate.supportsPhoto}
                  />
                </div>

                {/* Preview */}
                <div className="lg:sticky lg:top-8 h-fit animate-slide-in-right">
                  <ResumePreview
                    resumeData={resumeData}
                    template={selectedTemplate}
                  />
                </div>
              </div>

              {/* ATS Tips */}
              <div className="mt-12 animate-fade-in">
                <ATSTips />
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
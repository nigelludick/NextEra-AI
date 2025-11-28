"use client";

import { useState } from "react";
import { resumeTemplates, ResumeTemplate } from "@/lib/resumeTemplates";
import { FileText, Palette, Zap, Minimize2, Code } from "lucide-react";

interface ResumeTemplateSelectorProps {
  onTemplateSelect: (template: ResumeTemplate) => void;
  selectedTemplateId?: string;
}

export default function ResumeTemplateSelector({ 
  onTemplateSelect, 
  selectedTemplateId 
}: ResumeTemplateSelectorProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string>(selectedTemplateId || "");

  const getTemplateIcon = (templateId: string) => {
    switch (templateId) {
      case "formal-corporate":
        return <FileText className="w-8 h-8" />;
      case "creative":
        return <Palette className="w-8 h-8" />;
      case "modern":
        return <Zap className="w-8 h-8" />;
      case "minimal":
        return <Minimize2 className="w-8 h-8" />;
      case "tech-focused":
        return <Code className="w-8 h-8" />;
      default:
        return <FileText className="w-8 h-8" />;
    }
  };

  const handleTemplateSelect = (template: ResumeTemplate) => {
    setSelectedTemplate(template.id);
    onTemplateSelect(template);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-brand-navy mb-2">Choose Your Resume Style</h2>
        <p className="text-gray-600">Select a template that matches your industry and personal brand</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resumeTemplates.map((template) => (
          <div
            key={template.id}
            className={`relative bg-white rounded-xl border-2 p-6 cursor-pointer transition-all duration-200 hover:shadow-lg ${
              selectedTemplate === template.id
                ? "border-brand-navy shadow-lg ring-2 ring-brand-navy/20"
                : "border-gray-200 hover:border-brand-navy/50"
            }`}
            onClick={() => handleTemplateSelect(template)}
          >
            {/* Template Preview */}
            <div className="flex flex-col items-center mb-4">
              <div 
                className="p-4 rounded-lg mb-3"
                style={{ 
                  backgroundColor: template.colorScheme.background,
                  border: `2px solid ${template.colorScheme.primary}20`
                }}
              >
                <div style={{ color: template.colorScheme.primary }}>
                  {getTemplateIcon(template.id)}
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-brand-navy mb-1">
                {template.name}
              </h3>
              
              <p className="text-sm text-gray-600 text-center mb-3">
                {template.description}
              </p>
            </div>

            {/* Color Scheme Preview */}
            <div className="flex justify-center gap-2 mb-4">
              <div 
                className="w-4 h-4 rounded-full border"
                style={{ backgroundColor: template.colorScheme.primary }}
                title="Primary Color"
              />
              <div 
                className="w-4 h-4 rounded-full border"
                style={{ backgroundColor: template.colorScheme.secondary }}
                title="Secondary Color"
              />
              <div 
                className="w-4 h-4 rounded-full border"
                style={{ backgroundColor: template.colorScheme.accent }}
                title="Accent Color"
              />
            </div>

            {/* Features */}
            <div className="space-y-2">
              <div className="flex flex-wrap gap-1 mb-2">
                {template.allowsCustomization && (
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                    🎨 Customizable
                  </span>
                )}
                {template.supportsPhoto && (
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                    📷 Photo Support
                  </span>
                )}
              </div>
              
              <p className="text-xs font-medium text-gray-700 mb-2">Best for:</p>
              <div className="flex flex-wrap gap-1">
                {template.bestFor.slice(0, 2).map((industry, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                  >
                    {industry}
                  </span>
                ))}
                {template.bestFor.length > 2 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                    +{template.bestFor.length - 2} more
                  </span>
                )}
              </div>
            </div>

            {/* Selection Indicator */}
            {selectedTemplate === template.id && (
              <div className="absolute top-3 right-3">
                <div className="w-6 h-6 bg-brand-navy rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Template Details */}
      {selectedTemplate && (
        <div className="bg-gray-50 rounded-xl p-6">
          {(() => {
            const template = resumeTemplates.find(t => t.id === selectedTemplate);
            if (!template) return null;
            
            return (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-brand-navy">
                  {template.name} Details
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Section Order:</h4>
                    <ol className="list-decimal list-inside text-sm text-gray-700 space-y-1">
                      {template.sections.order.map((section, index) => (
                        <li key={index} className="capitalize">
                          {section.replace('-', ' ')}
                        </li>
                      ))}
                    </ol>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Writing Style:</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li><strong>Tone:</strong> {template.toneGuidelines.style}</li>
                      <li><strong>Voice:</strong> {template.toneGuidelines.voice}</li>
                      <li><strong>Bullets:</strong> Max {template.formatting.maxBulletLength} lines</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Perfect for these industries:</h4>
                  <div className="flex flex-wrap gap-2">
                    {template.bestFor.map((industry, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-white border border-gray-200 text-gray-700 text-sm rounded-lg"
                      >
                        {industry}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
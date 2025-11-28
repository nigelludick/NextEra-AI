"use client";

import { ResumeData } from "./ResumeForm";
import { ResumeTemplate } from "@/lib/resumeTemplates";
import { Mail, Phone, MapPin, Globe, Linkedin, ExternalLink } from "lucide-react";

interface ResumePreviewProps {
  resumeData: ResumeData;
  template: ResumeTemplate;
}

export default function ResumePreview({ resumeData, template }: ResumePreviewProps) {
  const getColorScheme = () => {
    switch (resumeData.customization.colorScheme) {
      case "warm":
        return { 
          primary: "#C53030", 
          accent: "#E53E3E", 
          bg: "bg-red-50", 
          text: "text-red-900", 
          accentText: "text-red-600",
          borderColor: "border-red-200"
        };
      case "cool":
        return { 
          primary: "#2D3748", 
          accent: "#4299E1", 
          bg: "bg-blue-50", 
          text: "text-blue-900", 
          accentText: "text-blue-600",
          borderColor: "border-blue-200"
        };
      case "nature":
        return { 
          primary: "#2F855A", 
          accent: "#48BB78", 
          bg: "bg-green-50", 
          text: "text-green-900", 
          accentText: "text-green-600",
          borderColor: "border-green-200"
        };
      case "sunset":
        return { 
          primary: "#DD6B20", 
          accent: "#ED8936", 
          bg: "bg-orange-50", 
          text: "text-orange-900", 
          accentText: "text-orange-600",
          borderColor: "border-orange-200"
        };
      default:
        return { 
          primary: "#1A365D", 
          accent: "#3182CE", 
          bg: "bg-gray-50", 
          text: "text-gray-900", 
          accentText: "text-brand-navy",
          borderColor: "border-gray-200"
        };
    }
  };

  const colors = getColorScheme();
  const isMinimal = template.id === "minimal";
  const isFormal = template.id === "formal-corporate";
  const isTwoColumn = resumeData.customization.layout === "two-column" && !isFormal;

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const formatDateRange = (start: string, end: string, current: boolean = false) => {
    const startFormatted = formatDate(start);
    const endFormatted = current ? "Present" : formatDate(end);
    return `${startFormatted} - ${endFormatted}`;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-brand-navy mb-2">Resume Preview</h2>
        <p className="text-sm text-gray-600">{template.name} Template</p>
      </div>

      {/* Resume Content */}
      <div className="p-6">
        <div 
          className={`bg-white border rounded-lg p-8 min-h-[800px] ${colors.borderColor}`}
          style={{ 
            fontFamily: template.typography.bodyFont,
            fontSize: template.typography.bodySize 
          }}
        >
          {/* Header Section */}
          <div className={`mb-8 p-6 rounded-lg ${isFormal ? 'bg-white border-b-2 border-gray-200' : colors.bg} ${
            isTwoColumn ? "flex items-center gap-6" : "text-center"
          }`}>
            {/* Photo */}
            {resumeData.customization.includePhoto && resumeData.personalInfo.photo && (
              <div className={`${isTwoColumn ? "flex-shrink-0" : "mb-4"}`}>
                <img 
                  src={resumeData.personalInfo.photo} 
                  alt="Profile" 
                  className={`object-cover border-2 border-white shadow-lg ${
                    isTwoColumn 
                      ? "w-24 h-24 rounded-lg" 
                      : "w-32 h-32 rounded-full mx-auto"
                  }`}
                />
              </div>
            )}

            {/* Name and Contact */}
            <div className={isTwoColumn ? "flex-1" : ""}>
              <h1 
                className={`font-bold mb-2 ${colors.text}`}
                style={{ 
                  fontFamily: template.typography.headingFont,
                  fontSize: template.typography.headingSize === "14pt" ? "28px" : "32px"
                }}
              >
                {resumeData.personalInfo.fullName || "Your Name"}
              </h1>
              
              <h2 className={`text-lg font-medium mb-4 ${colors.accentText}`}>
                {resumeData.personalInfo.jobTitle || "Your Job Title"}
              </h2>

              {/* Contact Info */}
              <div className={`flex flex-wrap gap-4 text-sm text-gray-600 ${isTwoColumn ? "" : "justify-center"}`}>
                {resumeData.personalInfo.email && (
                  <div className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    {resumeData.personalInfo.email}
                  </div>
                )}
                {resumeData.personalInfo.phone && (
                  <div className="flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    {resumeData.personalInfo.phone}
                  </div>
                )}
                {resumeData.personalInfo.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {resumeData.personalInfo.location}
                  </div>
                )}
                {resumeData.personalInfo.linkedin && (
                  <div className="flex items-center gap-1">
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </div>
                )}
                {resumeData.personalInfo.website && (
                  <div className="flex items-center gap-1">
                    <Globe className="w-4 h-4" />
                    Portfolio
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Content Layout */}
          <div className={isTwoColumn ? "grid grid-cols-3 gap-8" : ""}>
            {/* Main Content */}
            <div className={isTwoColumn ? "col-span-2" : ""}>
              {/* Professional Summary */}
              {resumeData.summary && (
                <div className="mb-8">
                  <h2 className={`text-lg font-semibold mb-3 ${colors.accentText} border-b-2 ${colors.borderColor} pb-1`}>
                    Professional Summary
                  </h2>
                  <p className="text-gray-700 leading-relaxed">{resumeData.summary}</p>
                </div>
              )}

              {/* Experience */}
              {resumeData.experience.length > 0 && (
                <div className="mb-8">
                  <h2 className={`text-lg font-semibold mb-4 ${colors.accentText} border-b-2 ${colors.borderColor} pb-1`}>
                    Work Experience
                  </h2>
                  <div className="space-y-6">
                    {resumeData.experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                            <p className={`font-medium ${colors.accentText}`}>{exp.company}</p>
                            {exp.location && <p className="text-sm text-gray-600">{exp.location}</p>}
                          </div>
                          <span className="text-sm text-gray-500 whitespace-nowrap ml-4">
                            {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                          </span>
                        </div>
                        {exp.description && (
                          <p className="text-gray-700 text-sm leading-relaxed">{exp.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Certifications */}
              {resumeData.certifications.length > 0 && (
                <div className="mb-8">
                  <h2 className={`text-lg font-semibold mb-4 ${colors.accentText} border-b-2 ${colors.borderColor} pb-1`}>
                    Certifications
                  </h2>
                  <div className="space-y-3">
                    {resumeData.certifications.map((cert) => (
                      <div key={cert.id} className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                          <p className="text-gray-600">{cert.issuer}</p>
                          {cert.credentialId && (
                            <p className="text-xs text-gray-500">ID: {cert.credentialId}</p>
                          )}
                        </div>
                        <div className="text-right">
                          <span className="text-sm text-gray-500">{formatDate(cert.date)}</span>
                          {cert.url && (
                            <div className="mt-1">
                              <ExternalLink className="w-3 h-3 text-gray-400" />
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar for Two-Column Layout */}
            {isTwoColumn && (
              <div className="space-y-8">
                {/* Skills */}
                {resumeData.skills.length > 0 && (
                  <div>
                    <h2 className={`text-lg font-semibold mb-4 ${colors.accentText} border-b-2 ${colors.borderColor} pb-1`}>
                      Skills
                    </h2>
                    <div className="space-y-2">
                      {resumeData.skills.map((skill, index) => (
                        <div key={index} className="text-sm text-gray-700">
                          • {skill}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education */}
                {resumeData.education.length > 0 && (
                  <div>
                    <h2 className={`text-lg font-semibold mb-4 ${colors.accentText} border-b-2 ${colors.borderColor} pb-1`}>
                      Education
                    </h2>
                    <div className="space-y-4">
                      {resumeData.education.map((edu) => (
                        <div key={edu.id}>
                          <h3 className="font-semibold text-gray-900 text-sm">{edu.degree}</h3>
                          <p className="text-gray-600 text-sm">{edu.institution}</p>
                          {edu.field && <p className="text-gray-500 text-xs">{edu.field}</p>}
                          <p className="text-gray-500 text-xs">
                            {formatDateRange(edu.startDate, edu.endDate)}
                          </p>
                          {edu.gpa && <p className="text-gray-500 text-xs">GPA: {edu.gpa}</p>}
                          {edu.honors && <p className="text-gray-500 text-xs">{edu.honors}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Single Column Layout - Skills and Education */}
            {!isTwoColumn && (
              <>
                {/* Skills */}
                {resumeData.skills.length > 0 && (
                  <div className="mb-8">
                    <h2 className={`text-lg font-semibold mb-4 ${colors.accentText} border-b-2 ${colors.borderColor} pb-1`}>
                      Skills
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {resumeData.skills.map((skill, index) => (
                        <span 
                          key={index} 
                          className={`px-3 py-1 ${colors.bg} ${colors.accentText} rounded-full text-sm font-medium`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education */}
                {resumeData.education.length > 0 && (
                  <div className="mb-8">
                    <h2 className={`text-lg font-semibold mb-4 ${colors.accentText} border-b-2 ${colors.borderColor} pb-1`}>
                      Education
                    </h2>
                    <div className="space-y-4">
                      {resumeData.education.map((edu) => (
                        <div key={edu.id} className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                            <p className="text-gray-600">{edu.institution}</p>
                            {edu.field && <p className="text-gray-500 text-sm">{edu.field}</p>}
                            {edu.gpa && <p className="text-gray-500 text-sm">GPA: {edu.gpa}</p>}
                            {edu.honors && <p className="text-gray-500 text-sm">{edu.honors}</p>}
                          </div>
                          <span className="text-sm text-gray-500 whitespace-nowrap ml-4">
                            {formatDateRange(edu.startDate, edu.endDate)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
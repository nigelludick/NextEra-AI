"use client";

import { useState } from "react";
import { Plus, Trash2, Upload, X } from "lucide-react";

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  photo?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  achievements: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  honors?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  certifications: Certification[];
  customization: {
    colorScheme: string;
    layout: string;
    includePhoto: boolean;
  };
}

interface ResumeFormProps {
  resumeData: ResumeData;
  onDataChange: (data: Partial<ResumeData>) => void;
  allowsCustomization: boolean;
  supportsPhoto: boolean;
}

export default function ResumeForm({ 
  resumeData, 
  onDataChange, 
  allowsCustomization,
  supportsPhoto 
}: ResumeFormProps) {
  const [activeSection, setActiveSection] = useState("personal");

  const updatePersonalInfo = (field: keyof PersonalInfo, value: string) => {
    onDataChange({
      personalInfo: { ...resumeData.personalInfo, [field]: value }
    });
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: "",
      position: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
      achievements: [""]
    };
    onDataChange({
      experience: [...resumeData.experience, newExp]
    });
  };

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    const updated = resumeData.experience.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    );
    onDataChange({ experience: updated });
  };

  const removeExperience = (id: string) => {
    onDataChange({
      experience: resumeData.experience.filter(exp => exp.id !== id)
    });
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      gpa: "",
      honors: ""
    };
    onDataChange({
      education: [...resumeData.education, newEdu]
    });
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    const updated = resumeData.education.map(edu => 
      edu.id === id ? { ...edu, [field]: value } : edu
    );
    onDataChange({ education: updated });
  };

  const removeEducation = (id: string) => {
    onDataChange({
      education: resumeData.education.filter(edu => edu.id !== id)
    });
  };

  const addCertification = () => {
    const newCert: Certification = {
      id: Date.now().toString(),
      name: "",
      issuer: "",
      date: "",
      credentialId: "",
      url: ""
    };
    onDataChange({
      certifications: [...resumeData.certifications, newCert]
    });
  };

  const updateCertification = (id: string, field: keyof Certification, value: string) => {
    const updated = resumeData.certifications.map(cert => 
      cert.id === id ? { ...cert, [field]: value } : cert
    );
    onDataChange({ certifications: updated });
  };

  const removeCertification = (id: string) => {
    onDataChange({
      certifications: resumeData.certifications.filter(cert => cert.id !== id)
    });
  };

  const addSkill = (skill: string) => {
    if (skill.trim() && !resumeData.skills.includes(skill.trim())) {
      onDataChange({
        skills: [...resumeData.skills, skill.trim()]
      });
    }
  };

  const removeSkill = (skill: string) => {
    onDataChange({
      skills: resumeData.skills.filter(s => s !== skill)
    });
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const photoUrl = URL.createObjectURL(file);
    updatePersonalInfo("photo", photoUrl);
    onDataChange({
      customization: { ...resumeData.customization, includePhoto: true }
    });
  };

  const sections = [
    { id: "personal", name: "Personal Info", icon: "👤" },
    { id: "summary", name: "Summary", icon: "📝" },
    { id: "experience", name: "Experience", icon: "💼" },
    { id: "education", name: "Education", icon: "🎓" },
    { id: "skills", name: "Skills", icon: "⚡" },
    { id: "certifications", name: "Certifications", icon: "🏆" }
  ];

  return (
    <div className="space-y-6">
      {/* Section Navigation */}
      <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-lg">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
              activeSection === section.id
                ? "bg-brand-navy text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            <span>{section.icon}</span>
            {section.name}
          </button>
        ))}
      </div>

      {/* Personal Information */}
      {activeSection === "personal" && (
        <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
          <h3 className="text-lg font-semibold text-brand-navy mb-4">Personal Information</h3>
          
          {/* Photo Upload */}
          {supportsPhoto && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Photo (Optional)
              </label>
              {resumeData.personalInfo.photo ? (
                <div className="flex items-center gap-4">
                  <img 
                    src={resumeData.personalInfo.photo} 
                    alt="Profile" 
                    className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                  />
                  <button
                    onClick={() => updatePersonalInfo("photo", "")}
                    className="text-red-500 hover:text-red-600 text-sm font-medium"
                  >
                    Remove Photo
                  </button>
                </div>
              ) : (
                <div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                    id="photo-upload"
                  />
                  <label
                    htmlFor="photo-upload"
                    className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    Upload Photo
                  </label>
                </div>
              )}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                value={resumeData.personalInfo.fullName || ""}
                onChange={(e) => updatePersonalInfo("fullName", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                placeholder="John Doe"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Job Title *
              </label>
              <input
                type="text"
                value={resumeData.personalInfo.jobTitle || ""}
                onChange={(e) => updatePersonalInfo("jobTitle", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                placeholder="Software Developer"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email *
              </label>
              <input
                type="email"
                value={resumeData.personalInfo.email || ""}
                onChange={(e) => updatePersonalInfo("email", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone *
              </label>
              <input
                type="tel"
                value={resumeData.personalInfo.phone || ""}
                onChange={(e) => updatePersonalInfo("phone", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location *
              </label>
              <input
                type="text"
                value={resumeData.personalInfo.location || ""}
                onChange={(e) => updatePersonalInfo("location", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                placeholder="Cape Town, South Africa"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                LinkedIn
              </label>
              <input
                type="url"
                value={resumeData.personalInfo.linkedin || ""}
                onChange={(e) => updatePersonalInfo("linkedin", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                placeholder="https://linkedin.com/in/johndoe"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Website/Portfolio
              </label>
              <input
                type="url"
                value={resumeData.personalInfo.website || ""}
                onChange={(e) => updatePersonalInfo("website", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                placeholder="https://johndoe.com"
              />
            </div>
          </div>
        </div>
      )}

      {/* Professional Summary */}
      {activeSection === "summary" && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-brand-navy mb-4">Professional Summary</h3>
          <textarea
            value={resumeData.summary || ""}
            onChange={(e) => onDataChange({ summary: e.target.value })}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
            placeholder="Write a compelling summary that highlights your key qualifications and career objectives..."
          />
          <p className="text-xs text-gray-500 mt-2">
            Tip: Keep it concise (2-3 sentences) and focus on your unique value proposition.
          </p>
        </div>
      )}

      {/* Experience Section */}
      {activeSection === "experience" && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-brand-navy">Work Experience</h3>
            <button
              onClick={addExperience}
              className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg hover:bg-brand-navy/90 transition"
            >
              <Plus className="w-4 h-4" />
              Add Experience
            </button>
          </div>

          <div className="space-y-6">
            {resumeData.experience.map((exp, index) => (
              <div key={exp.id} className="border border-gray-200 rounded-lg p-4 relative">
                <button
                  onClick={() => removeExperience(exp.id)}
                  className="absolute top-2 right-2 text-red-500 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={exp.company || ""}
                    onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Job Title"
                    value={exp.position || ""}
                    onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={exp.location || ""}
                    onChange={(e) => updateExperience(exp.id, "location", e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                  />
                  <div className="flex gap-2">
                    <input
                      type="month"
                      placeholder="Start Date"
                      value={exp.startDate || ""}
                      onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                    />
                    <input
                      type="month"
                      placeholder="End Date"
                      value={exp.endDate || ""}
                      onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                      disabled={exp.current}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent disabled:bg-gray-100"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={exp.current || false}
                      onChange={(e) => updateExperience(exp.id, "current", e.target.checked)}
                      className="rounded"
                    />
                    <span className="text-sm text-gray-700">I currently work here</span>
                  </label>
                </div>

                <textarea
                  placeholder="Describe your role and key achievements..."
                  value={exp.description || ""}
                  onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education Section */}
      {activeSection === "education" && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-brand-navy">Education</h3>
            <button
              onClick={addEducation}
              className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg hover:bg-brand-navy/90 transition"
            >
              <Plus className="w-4 h-4" />
              Add Education
            </button>
          </div>

          <div className="space-y-6">
            {resumeData.education.map((edu) => (
              <div key={edu.id} className="border border-gray-200 rounded-lg p-4 relative">
                <button
                  onClick={() => removeEducation(edu.id)}
                  className="absolute top-2 right-2 text-red-500 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Institution"
                    value={edu.institution || ""}
                    onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Degree"
                    value={edu.degree || ""}
                    onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Field of Study"
                    value={edu.field || ""}
                    onChange={(e) => updateEducation(edu.id, "field", e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                  />
                  <div className="flex gap-2">
                    <input
                      type="month"
                      placeholder="Start Date"
                      value={edu.startDate || ""}
                      onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                    />
                    <input
                      type="month"
                      placeholder="End Date"
                      value={edu.endDate || ""}
                      onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="GPA (Optional)"
                    value={edu.gpa || ""}
                    onChange={(e) => updateEducation(edu.id, "gpa", e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Honors/Awards (Optional)"
                    value={edu.honors || ""}
                    onChange={(e) => updateEducation(edu.id, "honors", e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills Section */}
      {activeSection === "skills" && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-brand-navy mb-4">Skills</h3>
          
          <div className="mb-4">
            <input
              type="text"
              placeholder="Add a skill and press Enter"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  addSkill(e.currentTarget.value);
                  e.currentTarget.value = '';
                }
              }}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {resumeData.skills.map((skill, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-2 px-3 py-1 bg-brand-navy/10 text-brand-navy rounded-full text-sm"
              >
                {skill}
                <button
                  onClick={() => removeSkill(skill)}
                  className="text-red-500 hover:text-red-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Certifications Section */}
      {activeSection === "certifications" && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-brand-navy">Certifications</h3>
            <button
              onClick={addCertification}
              className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg hover:bg-brand-navy/90 transition"
            >
              <Plus className="w-4 h-4" />
              Add Certification
            </button>
          </div>

          <div className="space-y-6">
            {resumeData.certifications.map((cert) => (
              <div key={cert.id} className="border border-gray-200 rounded-lg p-4 relative">
                <button
                  onClick={() => removeCertification(cert.id)}
                  className="absolute top-2 right-2 text-red-500 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Certification Name"
                    value={cert.name || ""}
                    onChange={(e) => updateCertification(cert.id, "name", e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Issuing Organization"
                    value={cert.issuer || ""}
                    onChange={(e) => updateCertification(cert.id, "issuer", e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                  />
                  <input
                    type="month"
                    placeholder="Issue Date"
                    value={cert.date || ""}
                    onChange={(e) => updateCertification(cert.id, "date", e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Credential ID (Optional)"
                    value={cert.credentialId || ""}
                    onChange={(e) => updateCertification(cert.id, "credentialId", e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                  />
                  <input
                    type="url"
                    placeholder="Credential URL (Optional)"
                    value={cert.url || ""}
                    onChange={(e) => updateCertification(cert.id, "url", e.target.value)}
                    className="md:col-span-2 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
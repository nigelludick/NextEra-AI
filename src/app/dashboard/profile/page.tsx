"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import DashboardNav from "@/components/DashboardNav";
import { Save, User, GraduationCap, Briefcase, Camera, Upload } from "lucide-react";
import NotificationSettings from "@/components/NotificationSettings";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);
  const [uploadingPicture, setUploadingPicture] = useState(false);
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    location: "",
    careerGoals: "",
    skills: [] as string[],
    education: {
      level: "",
      field: "",
      institution: "",
      year: "",
      gpa: ""
    },
    experience: {
      years: "",
      currentRole: "",
      industry: ""
    }
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/auth/signin");
    }
    
    if (status === "authenticated") {
      loadProfile();
    }
  }, [status]);

  const loadProfile = async () => {
    try {
      const response = await fetch("/api/profile/save");
      const data = await response.json();
      
      if (data.user) {
        setProfilePicture(data.user.profilePicture || null);
        setProfile({
          name: data.user.name || "",
          phone: data.user.phone || "",
          location: data.user.location || "",
          careerGoals: data.user.careerGoals || "",
          skills: data.profile?.skills || [],
          education: data.profile?.education || {
            level: "",
            field: "",
            institution: "",
            year: "",
            gpa: ""
          },
          experience: data.profile?.experience || {
            years: "",
            currentRole: "",
            industry: ""
          }
        });
      }
    } catch (error) {
      console.error("Failed to load profile:", error);
    }
  };

  const handleProfilePictureUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert("❌ Please upload an image file (JPG, PNG, or WebP)");
      return;
    }

    // Validate file size (2MB max)
    if (file.size > 2 * 1024 * 1024) {
      alert("❌ Image must be less than 2MB");
      return;
    }

    setUploadingPicture(true);
    try {
      const formData = new FormData();
      formData.append('profilePicture', file);

      const response = await fetch("/api/profile/upload-picture", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (response.ok) {
        setProfilePicture(data.profilePicture);
        alert("✅ Profile picture updated successfully!");
      } else {
        alert("❌ " + (data.error || "Failed to upload picture"));
      }
    } catch (error) {
      console.error("Failed to upload picture:", error);
      alert("❌ Network error. Please try again.");
    }
    setUploadingPicture(false);
  };

  const handleSkillsChange = (skillsText: string) => {
    const skillsArray = skillsText.split(",").map(skill => skill.trim()).filter(skill => skill);
    setProfile({ ...profile, skills: skillsArray });
  };

  const saveProfile = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/profile/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile)
      });
      
      const data = await response.json();
      
      if (response.ok) {
        alert("✅ Profile saved successfully! Your location and preferences have been updated.");
        // Reload to show updated data
        await loadProfile();
      } else {
        alert("❌ Failed to save profile: " + (data.error || "Unknown error"));
      }
    } catch (error) {
      console.error("Failed to save profile:", error);
      alert("❌ Network error. Please check your connection and try again.");
    }
    setLoading(false);
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-slate-50">
        <DashboardNav />
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardNav />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
            <p className="text-gray-600 mt-2">Complete your profile to get better AI-powered matches</p>
          </div>
          <button
            onClick={saveProfile}
            disabled={loading}
            className="flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 disabled:opacity-50 transition"
          >
            <Save className="w-4 h-4" />
            {loading ? "Saving..." : "Save Profile"}
          </button>
        </div>

        <div className="space-y-6">
          {/* Profile Picture */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <Camera className="w-5 h-5 text-primary-500" />
              <h2 className="text-xl font-semibold">Profile Picture</h2>
            </div>
            <div className="flex items-center gap-6">
              <div className="relative">
                {profilePicture ? (
                  <img
                    src={profilePicture}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover border-4 border-primary-100"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center border-4 border-gray-300">
                    <User className="w-16 h-16 text-gray-400" />
                  </div>
                )}
                <label
                  htmlFor="profile-picture-upload"
                  className="absolute bottom-0 right-0 bg-primary-500 text-white p-2 rounded-full cursor-pointer hover:bg-primary-600 transition shadow-lg"
                >
                  <Camera className="w-4 h-4" />
                  <input
                    id="profile-picture-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleProfilePictureUpload}
                    className="hidden"
                    disabled={uploadingPicture}
                  />
                </label>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Upload your photo</h3>
                <p className="text-sm text-gray-600 mb-3">
                  JPG, PNG or WebP. Max size 2MB.
                </p>
                <label
                  htmlFor="profile-picture-upload-btn"
                  className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  {uploadingPicture ? "Uploading..." : "Choose File"}
                  <input
                    id="profile-picture-upload-btn"
                    type="file"
                    accept="image/*"
                    onChange={handleProfilePictureUpload}
                    className="hidden"
                    disabled={uploadingPicture}
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-primary-500" />
              <h2 className="text-xl font-semibold">Personal Information</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input
                  type="text"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  placeholder="City, Country"
                  value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Skills</label>
                <input
                  type="text"
                  placeholder="JavaScript, React, Python (comma separated)"
                  value={profile.skills.join(", ")}
                  onChange={(e) => handleSkillsChange(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Career Goals</label>
              <textarea
                placeholder="Describe your career aspirations and goals..."
                value={profile.careerGoals}
                onChange={(e) => setProfile({ ...profile, careerGoals: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Education */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-primary-500" />
              <h2 className="text-xl font-semibold">Education</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Education Level</label>
                <select
                  value={profile.education.level}
                  onChange={(e) => setProfile({
                    ...profile,
                    education: { ...profile.education, level: e.target.value }
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Select level</option>
                  <option value="high-school">High School</option>
                  <option value="associate">Associate Degree</option>
                  <option value="bachelor">Bachelor's Degree</option>
                  <option value="master">Master's Degree</option>
                  <option value="phd">PhD</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Field of Study</label>
                <input
                  type="text"
                  placeholder="Computer Science, Business, etc."
                  value={profile.education.field}
                  onChange={(e) => setProfile({
                    ...profile,
                    education: { ...profile.education, field: e.target.value }
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Institution</label>
                <input
                  type="text"
                  placeholder="University name"
                  value={profile.education.institution}
                  onChange={(e) => setProfile({
                    ...profile,
                    education: { ...profile.education, institution: e.target.value }
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Graduation Year</label>
                <input
                  type="text"
                  placeholder="2024"
                  value={profile.education.year}
                  onChange={(e) => setProfile({
                    ...profile,
                    education: { ...profile.education, year: e.target.value }
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="w-5 h-5 text-primary-500" />
              <h2 className="text-xl font-semibold">Experience</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Years of Experience</label>
                <select
                  value={profile.experience.years}
                  onChange={(e) => setProfile({
                    ...profile,
                    experience: { ...profile.experience, years: e.target.value }
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Select experience</option>
                  <option value="0">No experience</option>
                  <option value="1">1 year</option>
                  <option value="2-3">2-3 years</option>
                  <option value="4-5">4-5 years</option>
                  <option value="6-10">6-10 years</option>
                  <option value="10+">10+ years</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Role</label>
                <input
                  type="text"
                  placeholder="Software Developer, Student, etc."
                  value={profile.experience.currentRole}
                  onChange={(e) => setProfile({
                    ...profile,
                    experience: { ...profile.experience, currentRole: e.target.value }
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
                <input
                  type="text"
                  placeholder="Technology, Healthcare, Finance, etc."
                  value={profile.experience.industry}
                  onChange={(e) => setProfile({
                    ...profile,
                    experience: { ...profile.experience, industry: e.target.value }
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <NotificationSettings />
        </div>
      </main>
    </div>
  );
}

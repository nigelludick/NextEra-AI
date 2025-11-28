"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import DashboardNav from "@/components/DashboardNav";
import { GraduationCap, MapPin, Calendar, DollarSign, ExternalLink, Bookmark, Sparkles } from "lucide-react";

interface Internship {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  deadline: string;
  duration: string;
  stipend: string;
  applyUrl: string;
  matchScore: number;
  matchReason: string;
}

const SAMPLE_INTERNSHIPS: Internship[] = [
  {
    id: "1",
    title: "Software Development Intern",
    company: "TechStart Inc.",
    location: "Remote",
    description: "Work on real-world projects using modern web technologies. Learn from senior developers and contribute to our product.",
    requirements: ["Computer Science student", "Basic JavaScript knowledge", "Git familiarity"],
    deadline: "2024-03-15",
    duration: "3 months",
    stipend: "$1,500/month",
    applyUrl: "https://example.com/internship/1",
    matchScore: 85,
    matchReason: "Your JavaScript skills and CS background make you a perfect fit for this role."
  },
  {
    id: "2",
    title: "Data Science Intern",
    company: "Analytics Pro",
    location: "New York, NY",
    description: "Analyze large datasets and build machine learning models. Great opportunity to apply statistical knowledge.",
    requirements: ["Statistics or Data Science student", "Python experience", "SQL knowledge"],
    deadline: "2024-04-01",
    duration: "4 months",
    stipend: "$2,000/month",
    applyUrl: "https://example.com/internship/2",
    matchScore: 70,
    matchReason: "Your analytical skills align well with data science requirements."
  },
  {
    id: "3",
    title: "UX Design Intern",
    company: "Creative Agency",
    location: "San Francisco, CA",
    description: "Design user interfaces and conduct user research. Work with cross-functional teams on exciting projects.",
    requirements: ["Design or HCI student", "Figma proficiency", "Portfolio required"],
    deadline: "2024-03-30",
    duration: "6 months",
    stipend: "$1,800/month",
    applyUrl: "https://example.com/internship/3",
    matchScore: 60,
    matchReason: "Your creative background could translate well to UX design."
  }
];

export default function InternshipsPage() {
  const { data: session, status } = useSession();
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/auth/signin");
    }
    
    if (status === "authenticated") {
      fetchInternships();
    }
  }, [status]);

  const fetchInternships = async () => {
    try {
      const response = await fetch("/api/internships/match");
      const data = await response.json();
      setInternships(data.internships || SAMPLE_INTERNSHIPS);
    } catch (error) {
      console.error("Failed to fetch internships:", error);
      setInternships(SAMPLE_INTERNSHIPS);
    }
    setLoading(false);
  };

  const getMatchColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-100";
    if (score >= 60) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  const isDeadlineSoon = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7;
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <DashboardNav />
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading internships...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardNav />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Internship Opportunities</h1>
          <p className="text-gray-600 mt-2">Discover internships tailored to your studies and career goals</p>
        </div>

        <div className="space-y-6">
          {internships.map((internship) => (
            <div key={internship.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{internship.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMatchColor(internship.matchScore)}`}>
                        {internship.matchScore}% Match
                      </span>
                      {isDeadlineSoon(internship.deadline) && (
                        <span className="px-2 py-1 bg-red-100 text-red-600 rounded-full text-xs font-medium">
                          Deadline Soon!
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <GraduationCap className="w-4 h-4" />
                        <span>{internship.company}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{internship.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{internship.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        <span>{internship.stipend}</span>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4">{internship.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">Requirements:</h4>
                      <div className="flex flex-wrap gap-2">
                        {internship.requirements.map((req, index) => (
                          <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                            {req}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                      <div className="flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-blue-600 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-blue-900 mb-1">Why you're a good match:</h4>
                          <p className="text-blue-800 text-sm">{internship.matchReason}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>Application Deadline: {new Date(internship.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={internship.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Apply Now
                  </a>
                  <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition">
                    <Bookmark className="w-4 h-4" />
                    Save Internship
                  </button>
                  <a
                    href={`/dashboard/applications?type=motivation-letter&title=${encodeURIComponent(internship.title)}&company=${encodeURIComponent(internship.company)}`}
                    className="text-primary-600 hover:text-primary-700 px-3 py-2 rounded-lg hover:bg-primary-50 transition"
                  >
                    Generate Motivation Letter
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {internships.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <GraduationCap className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No internships found</h3>
            <p className="text-gray-500 mb-6">Complete your profile to get personalized internship recommendations</p>
            <a
              href="/dashboard/profile"
              className="inline-flex items-center gap-2 bg-primary-500 text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition"
            >
              Complete Profile
            </a>
          </div>
        )}
      </main>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import DashboardNav from "@/components/DashboardNav";
import Breadcrumb from "@/components/Breadcrumb";
import { Briefcase, MapPin, DollarSign, ExternalLink, Bookmark, Sparkles } from "lucide-react";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  salary: string;
  jobType: string;
  applyUrl: string;
  matchScore: number;
  matchReason: string;
  source?: string;
}

export default function JobsPage() {
  const { data: session, status } = useSession();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/auth/signin");
    }
    
    if (status === "authenticated") {
      fetchJobs();
    }
  }, [status]);

  const fetchJobs = async () => {
    try {
      const response = await fetch("/api/jobs/match");
      const data = await response.json();
      setJobs(data.jobs || []);
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
    }
    setLoading(false);
  };

  const getMatchColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-100";
    if (score >= 60) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  const saveJob = async (job: Job) => {
    try {
      const response = await fetch("/api/saved/save-job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(job)
      });
      
      if (response.ok) {
        alert("✅ Job saved successfully! View it in Saved Items.");
      } else {
        alert("❌ Failed to save job");
      }
    } catch (error) {
      console.error("Failed to save job:", error);
      alert("❌ Error saving job");
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-brand-navy">
        <div className="bg-white min-h-screen">
          <DashboardNav />
          <div className="flex items-center justify-center h-64">
            <div className="text-gray-500">Loading job opportunities...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-navy">
      <div className="bg-white min-h-screen">
        <DashboardNav />
        <Breadcrumb />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Job Matches</h1>
          <p className="text-gray-600 mt-2">AI-powered job recommendations based on your profile</p>
        </div>

        <div className="space-y-6">
          {jobs.map((job) => (
            <div key={job.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMatchColor(job.matchScore)}`}>
                        {job.matchScore}% Match
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        <span>{job.company}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        <span>{job.salary}</span>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4">{job.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">Requirements:</h4>
                      <div className="flex flex-wrap gap-2">
                        {job.requirements.map((req, index) => (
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
                          <p className="text-blue-800 text-sm">{job.matchReason}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <a
                    href={job.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-brand-navy text-white px-6 py-3 rounded-lg hover:bg-brand-navy/90 transition font-medium"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Apply at {job.company}
                  </a>
                  <button 
                    onClick={() => saveJob(job)}
                    className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition"
                  >
                    <Bookmark className="w-4 h-4" />
                    Save Job
                  </button>
                  <a
                    href={`/dashboard/applications?type=cover-letter&title=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}`}
                    className="text-brand-orange hover:text-brand-orange/80 px-3 py-2 rounded-lg hover:bg-brand-orange/10 transition font-medium"
                  >
                    Generate Cover Letter
                  </a>
                </div>
                
                {job.source && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-xs text-gray-500">
                      Source: {job.source} • Real company career page
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {jobs.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No job matches yet</h3>
            <p className="text-gray-500 mb-6">Complete your profile to get personalized AI-powered job recommendations</p>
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
    </div>
  );
}

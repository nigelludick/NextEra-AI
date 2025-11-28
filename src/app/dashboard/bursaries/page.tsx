"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import DashboardNav from "@/components/DashboardNav";
import { Award, MapPin, Calendar, DollarSign, ExternalLink, Bookmark, Sparkles, GraduationCap } from "lucide-react";

interface Bursary {
  id: string;
  title: string;
  provider: string;
  amount: string;
  country: string;
  description: string;
  eligibility: string[];
  deadline: string;
  fieldOfStudy: string[];
  academicLevel: string[];
  applyUrl: string;
  matchScore: number;
  matchReason: string;
}

export default function BursariesPage() {
  const { data: session, status } = useSession();
  const [bursaries, setBursaries] = useState<Bursary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/auth/signin");
    }
    
    if (status === "authenticated") {
      fetchBursaries();
    }
  }, [status]);

  const fetchBursaries = async () => {
    try {
      const response = await fetch("/api/bursaries/match");
      const data = await response.json();
      setBursaries(data.bursaries || []);
    } catch (error) {
      console.error("Failed to fetch bursaries:", error);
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
    return diffDays <= 14;
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
        <DashboardNav />
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500 dark:text-gray-400">Loading bursaries...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
      <DashboardNav />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">South African Bursaries</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Find bursaries you qualify for based on your profile</p>
        </div>

        <div className="space-y-6">
          {bursaries.map((bursary) => (
            <div key={bursary.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{bursary.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMatchColor(bursary.matchScore)}`}>
                        {bursary.matchScore}% Match
                      </span>
                      {isDeadlineSoon(bursary.deadline) && (
                        <span className="px-2 py-1 bg-red-100 text-red-600 rounded-full text-xs font-medium">
                          Deadline Soon!
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400 mb-3">
                      <div className="flex items-center gap-1">
                        <Award className="w-4 h-4" />
                        <span>{bursary.provider}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{bursary.country}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        <span className="font-semibold text-green-600 dark:text-green-400">{bursary.amount}</span>
                      </div>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">{bursary.description}</p>
                    
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white mb-2">Eligibility Requirements:</h4>
                        <div className="space-y-1">
                          {bursary.eligibility.map((req, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div>
                              <span className="text-sm text-gray-700 dark:text-gray-300">{req}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white mb-2">Fields of Study:</h4>
                        <div className="flex flex-wrap gap-2">
                          {bursary.fieldOfStudy.map((field, index) => (
                            <span key={index} className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-xs">
                              {field}
                            </span>
                          ))}
                        </div>
                        <div className="mt-2">
                          <h4 className="font-medium text-gray-900 dark:text-white mb-1">Academic Level:</h4>
                          <div className="flex flex-wrap gap-2">
                            {bursary.academicLevel.map((level, index) => (
                              <span key={index} className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-xs">
                                {level}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3 mb-4">
                      <div className="flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-green-900 dark:text-green-300 mb-1">Why you qualify:</h4>
                          <p className="text-green-800 dark:text-green-400 text-sm">{bursary.matchReason}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                      <span>Application Deadline: {new Date(bursary.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={bursary.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Apply Now
                  </a>
                  <button className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                    <Bookmark className="w-4 h-4" />
                    Save Bursary
                  </button>
                  <a
                    href={`/dashboard/applications?type=scholarship-essay&title=${encodeURIComponent(bursary.title)}&company=${encodeURIComponent(bursary.provider)}`}
                    className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 px-3 py-2 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition"
                  >
                    Generate Application Essay
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {bursaries.length === 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 text-center">
            <GraduationCap className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No bursaries found</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Complete your profile to get personalized bursary recommendations</p>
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
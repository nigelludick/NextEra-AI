"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import DashboardNav from "@/components/DashboardNav";
import { BarChart3, TrendingUp, FileText, Briefcase, Award, Calendar, Trophy } from "lucide-react";

interface Analytics {
  overview: {
    totalResumes: number;
    totalApplications: number;
    totalSavedJobs: number;
    totalSavedInternships: number;
    totalSavedBursaries: number;
    totalSavedItems: number;
    daysSinceJoining: number;
  };
  recentActivity: {
    resumesLast30Days: number;
    applicationsLast30Days: number;
    savesLast30Days: number;
  };
  monthlyActivity: {
    month: string;
    resumes: number;
    applications: number;
  }[];
  achievements: {
    id: string;
    title: string;
    description: string;
    icon: string;
    earned: boolean;
  }[];
}

export default function AnalyticsPage() {
  const { data: session, status } = useSession();
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/auth/signin");
    }
    
    if (status === "authenticated") {
      fetchAnalytics();
    }
  }, [status]);

  const fetchAnalytics = async () => {
    try {
      const response = await fetch("/api/analytics/user");
      const data = await response.json();
      setAnalytics(data.analytics);
    } catch (error) {
      console.error("Failed to fetch analytics:", error);
    }
    setLoading(false);
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
        <DashboardNav />
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500 dark:text-gray-400">Loading analytics...</div>
        </div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
        <DashboardNav />
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500 dark:text-gray-400">Failed to load analytics</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
      <DashboardNav />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Your Analytics</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Track your progress and achievements on NextEra AI</p>
        </div>

        {/* Overview Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Resumes</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{analytics.overview.totalResumes}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-500" />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Applications Generated</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{analytics.overview.totalApplications}</p>
              </div>
              <Briefcase className="w-8 h-8 text-green-500" />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Saved Opportunities</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{analytics.overview.totalSavedItems}</p>
              </div>
              <Award className="w-8 h-8 text-orange-500" />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Days Active</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{analytics.overview.daysSinceJoining}</p>
              </div>
              <Calendar className="w-8 h-8 text-purple-500" />
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Recent Activity (Last 30 Days)
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Resumes Created</span>
                <span className="font-semibold text-gray-900 dark:text-white">{analytics.recentActivity.resumesLast30Days}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Applications Generated</span>
                <span className="font-semibold text-gray-900 dark:text-white">{analytics.recentActivity.applicationsLast30Days}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Items Saved</span>
                <span className="font-semibold text-gray-900 dark:text-white">{analytics.recentActivity.savesLast30Days}</span>
              </div>
            </div>
          </div>

          {/* Breakdown by Type */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Saved Items Breakdown
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Jobs</span>
                <span className="font-semibold text-blue-600">{analytics.overview.totalSavedJobs}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Internships</span>
                <span className="font-semibold text-purple-600">{analytics.overview.totalSavedInternships}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Bursaries</span>
                <span className="font-semibold text-orange-600">{analytics.overview.totalSavedBursaries}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Monthly Activity Chart */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Monthly Activity</h2>
          <div className="grid grid-cols-6 gap-4">
            {analytics.monthlyActivity.map((month, index) => (
              <div key={index} className="text-center">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">{month.month}</div>
                <div className="space-y-1">
                  <div className="bg-blue-100 dark:bg-blue-900 rounded p-2">
                    <div className="text-xs text-blue-600 dark:text-blue-400">Resumes</div>
                    <div className="font-semibold text-blue-700 dark:text-blue-300">{month.resumes}</div>
                  </div>
                  <div className="bg-green-100 dark:bg-green-900 rounded p-2">
                    <div className="text-xs text-green-600 dark:text-green-400">Applications</div>
                    <div className="font-semibold text-green-700 dark:text-green-300">{month.applications}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            Achievements
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {analytics.achievements.map((achievement) => (
              <div 
                key={achievement.id}
                className={`p-4 rounded-lg border-2 ${
                  achievement.earned 
                    ? 'border-yellow-200 bg-yellow-50 dark:border-yellow-700 dark:bg-yellow-900/20' 
                    : 'border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{achievement.icon}</span>
                  <div>
                    <h3 className={`font-semibold ${
                      achievement.earned 
                        ? 'text-yellow-800 dark:text-yellow-200' 
                        : 'text-gray-600 dark:text-gray-400'
                    }`}>
                      {achievement.title}
                    </h3>
                    <p className={`text-sm ${
                      achievement.earned 
                        ? 'text-yellow-600 dark:text-yellow-300' 
                        : 'text-gray-500 dark:text-gray-500'
                    }`}>
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
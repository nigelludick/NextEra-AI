"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import DashboardNav from "@/components/DashboardNav";
import { Briefcase, GraduationCap, Award, ExternalLink, Trash2, Sparkles } from "lucide-react";

interface SavedItem {
  id: string;
  type: 'job' | 'internship' | 'scholarship';
  title: string;
  company: string;
  location: string;
  description: string;
  matchScore: number;
  matchReason: string;
  applyUrl: string;
  savedAt: string;
}

export default function SavedItemsPage() {
  const { data: session, status } = useSession();
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'job' | 'internship' | 'scholarship'>('all');

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/auth/signin");
    }
    
    if (status === "authenticated") {
      fetchSavedItems();
    }
  }, [status]);

  const fetchSavedItems = async () => {
    try {
      const response = await fetch("/api/saved/items");
      const data = await response.json();
      setSavedItems(data.items || []);
    } catch (error) {
      console.error("Failed to fetch saved items:", error);
      // Show sample data for demonstration
      setSavedItems(getSampleSavedItems());
    }
    setLoading(false);
  };

  const removeSavedItem = async (itemId: string) => {
    try {
      await fetch(`/api/saved/items/${itemId}`, {
        method: "DELETE",
      });
      setSavedItems(savedItems.filter(item => item.id !== itemId));
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };

  const filteredItems = filter === 'all' 
    ? savedItems 
    : savedItems.filter(item => item.type === filter);

  const getIcon = (type: string) => {
    switch (type) {
      case 'job': return <Briefcase className="w-5 h-5" />;
      case 'internship': return <GraduationCap className="w-5 h-5" />;
      case 'scholarship': return <Award className="w-5 h-5" />;
      default: return <Briefcase className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'job': return 'bg-blue-100 text-blue-700';
      case 'internship': return 'bg-purple-100 text-purple-700';
      case 'scholarship': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getMatchColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-100";
    if (score >= 60) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <DashboardNav />
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading saved items...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardNav />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Saved Items</h1>
          <p className="text-gray-600 mt-2">Your bookmarked jobs, internships, and scholarships</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'all'
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            All ({savedItems.length})
          </button>
          <button
            onClick={() => setFilter('job')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'job'
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Jobs ({savedItems.filter(i => i.type === 'job').length})
          </button>
          <button
            onClick={() => setFilter('internship')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'internship'
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Internships ({savedItems.filter(i => i.type === 'internship').length})
          </button>
          <button
            onClick={() => setFilter('scholarship')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'scholarship'
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Scholarships ({savedItems.filter(i => i.type === 'scholarship').length})
          </button>
        </div>

        {/* Saved Items List */}
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              {getIcon(filter === 'all' ? 'job' : filter)}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No saved items yet</h3>
            <p className="text-gray-500 mb-6">
              {filter === 'all' 
                ? "Start saving jobs, internships, and scholarships you're interested in"
                : `You haven't saved any ${filter}s yet`
              }
            </p>
            <div className="flex gap-3 justify-center">
              <a
                href="/dashboard/jobs"
                className="inline-flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition"
              >
                Browse Jobs
              </a>
              <a
                href="/dashboard/internships"
                className="inline-flex items-center gap-2 bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition"
              >
                Browse Internships
              </a>
              <a
                href="/dashboard/scholarships"
                className="inline-flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
              >
                Browse Scholarships
              </a>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(item.type)}`}>
                        {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMatchColor(item.matchScore)}`}>
                        {item.matchScore}% Match
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-gray-600 mb-2">{item.company} • {item.location}</p>
                    <p className="text-gray-700 mb-3">{item.description}</p>
                    
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                      <div className="flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-blue-900 text-sm mb-1">Why you're a good match:</h4>
                          <p className="text-blue-800 text-sm">{item.matchReason}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <a
                        href={item.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition text-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Apply Now
                      </a>
                      <button
                        onClick={() => removeSavedItem(item.id)}
                        className="flex items-center gap-2 border border-red-300 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition text-sm"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                      <span className="text-sm text-gray-500">
                        Saved {new Date(item.savedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

// Sample saved items for demonstration
function getSampleSavedItems(): SavedItem[] {
  return [
    {
      id: "saved-1",
      type: "job",
      title: "Frontend Developer",
      company: "Takealot",
      location: "Cape Town, South Africa",
      description: "Build e-commerce experiences for millions of South African customers using modern web technologies",
      matchScore: 92,
      matchReason: "Your React and TypeScript skills align perfectly with this role. Your experience with modern web development makes you an excellent candidate.",
      applyUrl: "https://takealot.com/careers",
      savedAt: new Date().toISOString()
    },
    {
      id: "saved-2",
      type: "internship",
      title: "Software Development Intern",
      company: "Discovery",
      location: "Sandton, South Africa",
      description: "Join our fintech team building innovative insurance and banking solutions",
      matchScore: 85,
      matchReason: "Your computer science background and eagerness to learn make you a great fit for this internship opportunity.",
      applyUrl: "https://discovery.co.za/careers",
      savedAt: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: "saved-3",
      type: "scholarship",
      title: "Tech Excellence Scholarship",
      company: "Future Tech Foundation",
      location: "South Africa",
      description: "Supporting outstanding students pursuing computer science and technology degrees",
      matchScore: 88,
      matchReason: "Your computer science background and academic performance make you an excellent candidate for this scholarship.",
      applyUrl: "https://example.com/scholarship",
      savedAt: new Date(Date.now() - 172800000).toISOString()
    }
  ];
}
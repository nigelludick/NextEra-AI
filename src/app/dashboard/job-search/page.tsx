"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import DashboardNav from "@/components/DashboardNav";
import { Search, MapPin, Briefcase, ExternalLink, Clock, DollarSign, Building, Bookmark, BookmarkCheck } from "lucide-react";

interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  salary?: string;
  type: string;
  postedDate: string;
  applyUrl: string;
  source: string;
  saved?: boolean;
}

export default function JobSearchPage() {
  const { data: session, status } = useSession();
  const [jobTitle, setJobTitle] = useState("");
  const [location, setLocation] = useState("");
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [currentLocation, setCurrentLocation] = useState("");
  const [locationLoading, setLocationLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/auth/signin");
    }
    
    if (status === "authenticated") {
      detectUserLocation();
    }
  }, [status]);

  const detectUserLocation = async () => {
    try {
      // Try to get user's location from browser
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            
            // Reverse geocoding to get city name
            try {
              const response = await fetch(
                `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
              );
              const data = await response.json();
              const detectedLocation = `${data.city}, ${data.countryName}`;
              setCurrentLocation(detectedLocation);
              setLocation(detectedLocation);
            } catch (error) {
              console.error("Reverse geocoding failed:", error);
              setCurrentLocation("South Africa");
              setLocation("South Africa");
            }
            setLocationLoading(false);
          },
          (error) => {
            console.error("Geolocation failed:", error);
            setCurrentLocation("South Africa");
            setLocation("South Africa");
            setLocationLoading(false);
          }
        );
      } else {
        setCurrentLocation("South Africa");
        setLocation("South Africa");
        setLocationLoading(false);
      }
    } catch (error) {
      console.error("Location detection failed:", error);
      setCurrentLocation("South Africa");
      setLocation("South Africa");
      setLocationLoading(false);
    }
  };

  const searchJobs = async () => {
    if (!jobTitle.trim()) {
      alert("Please enter a job title");
      return;
    }

    setLoading(true);
    setSearchPerformed(true);
    
    try {
      const response = await fetch("/api/jobs/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle: jobTitle.trim(),
          location: location.trim() || "South Africa"
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setJobs(data.jobs || []);
      } else {
        console.error("Job search failed:", data.error);
        alert("Failed to search jobs. Please try again.");
      }
    } catch (error) {
      console.error("Job search error:", error);
      alert("Network error. Please check your connection and try again.");
    }
    
    setLoading(false);
  };

  const saveJob = async (job: JobListing) => {
    try {
      const response = await fetch("/api/jobs/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: job.id,
          title: job.title,
          company: job.company,
          location: job.location,
          description: job.description,
          applyUrl: job.applyUrl
        })
      });

      if (response.ok) {
        setJobs(jobs.map(j => 
          j.id === job.id ? { ...j, saved: true } : j
        ));
        alert("✅ Job saved successfully!");
      } else {
        alert("❌ Failed to save job");
      }
    } catch (error) {
      console.error("Save job error:", error);
      alert("❌ Network error");
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
        <DashboardNav />
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500 dark:text-gray-400">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
      <DashboardNav />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Job Search</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Find real job opportunities tailored to your skills and location</p>
        </div>

        {/* Search Form */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Job Title *
              </label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. Software Developer, Marketing Manager"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  onKeyPress={(e) => e.key === 'Enter' && searchJobs()}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={locationLoading ? "Detecting location..." : "e.g. Cape Town, South Africa"}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  onKeyPress={(e) => e.key === 'Enter' && searchJobs()}
                />
              </div>
              {currentLocation && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  📍 Detected: {currentLocation}
                </p>
              )}
            </div>
            
            <div className="flex items-end">
              <button
                onClick={searchJobs}
                disabled={loading || !jobTitle.trim()}
                className="w-full flex items-center justify-center gap-2 bg-primary-500 text-white px-6 py-3 rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <Search className="w-5 h-5" />
                {loading ? "Searching..." : "Search Jobs"}
              </button>
            </div>
          </div>
        </div>

        {/* Search Results */}
        {searchPerformed && (
          <div className="space-y-6">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                <p className="text-gray-600 dark:text-gray-400 mt-4">Searching for jobs...</p>
              </div>
            ) : jobs.length > 0 ? (
              <>
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                    Found {jobs.length} job{jobs.length !== 1 ? 's' : ''} for "{jobTitle}"
                  </h2>
                </div>
                
                <div className="grid gap-6">
                  {jobs.map((job) => (
                    <div key={job.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 hover:shadow-md transition">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                            {job.title}
                          </h3>
                          <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400 mb-3">
                            <div className="flex items-center gap-1">
                              <Building className="w-4 h-4" />
                              <span>{job.company}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              <span>{job.location}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{job.postedDate}</span>
                            </div>
                          </div>
                          {job.salary && (
                            <div className="flex items-center gap-1 text-green-600 dark:text-green-400 mb-3">
                              <DollarSign className="w-4 h-4" />
                              <span className="font-medium">{job.salary}</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-2 ml-4">
                          <button
                            onClick={() => saveJob(job)}
                            disabled={job.saved}
                            className={`p-2 rounded-lg transition ${
                              job.saved 
                                ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400' 
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600'
                            }`}
                            title={job.saved ? "Saved" : "Save job"}
                          >
                            {job.saved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
                          </button>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                        {job.description}
                      </p>
                      
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 rounded-full text-sm">
                            {job.type}
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            via {job.source}
                          </span>
                        </div>
                        
                        <a
                          href={job.applyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition"
                        >
                          Apply Now
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No jobs found</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Try adjusting your search terms or location
                </p>
                <button
                  onClick={() => {
                    setJobTitle("");
                    setLocation(currentLocation);
                    setJobs([]);
                    setSearchPerformed(false);
                  }}
                  className="text-primary-500 hover:text-primary-600 font-medium"
                >
                  Start a new search
                </button>
              </div>
            )}
          </div>
        )}

        {/* Initial State */}
        {!searchPerformed && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Ready to find your next opportunity?</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Enter a job title and location to discover real job opportunities
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
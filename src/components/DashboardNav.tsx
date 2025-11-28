"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LogOut, User, ArrowLeft, Moon, Sun, BarChart3 } from "lucide-react";
import { useState, useEffect } from "react";

export default function DashboardNav() {
  const router = useRouter();
  const pathname = usePathname();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const initialTheme = savedTheme || systemTheme;
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };
  
  // Show back button if not on main dashboard
  const showBackButton = pathname !== "/dashboard";
  
  const handleBack = () => {
    router.back();
  };

  // Get page title based on current path
  const getPageTitle = () => {
    if (pathname.includes("/resume")) return "Resume Builder";
    if (pathname.includes("/job-search")) return "Job Search";
    if (pathname.includes("/jobs")) return "Job Matches";
    if (pathname.includes("/internships")) return "Internships";
    if (pathname.includes("/bursaries")) return "Bursaries";
    if (pathname.includes("/scholarships")) return "Scholarships";
    if (pathname.includes("/applications")) return "Application Generator";
    if (pathname.includes("/analytics")) return "Analytics";
    if (pathname.includes("/profile")) return "Profile Settings";
    return "";
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-4">
            {showBackButton && (
              <button
                onClick={handleBack}
                className="flex items-center gap-2 text-nextera-navy hover:text-nextera-lightblue transition"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="hidden sm:inline">Back</span>
              </button>
            )}
            
            <Link href="/dashboard" className="flex items-center gap-2">
              <Image 
                src="/nextera-logo.svg" 
                alt="NextEra AI Logo" 
                width={120} 
                height={40}
                className="object-contain"
              />
            </Link>
            
            {showBackButton && (
              <div className="hidden md:block">
                <span className="text-gray-400 mx-2">/</span>
                <span className="text-nextera-navy font-medium">{getPageTitle()}</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            {mounted && (
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 text-nextera-navy hover:text-nextera-lightblue transition"
                title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </button>
            )}
            <Link href="/dashboard/analytics" className="flex items-center gap-2 text-nextera-navy hover:text-nextera-lightblue transition">
              <BarChart3 className="w-5 h-5" />
              <span className="hidden sm:inline">Analytics</span>
            </Link>
            <Link href="/dashboard/profile" className="flex items-center gap-2 text-nextera-navy hover:text-nextera-lightblue transition">
              <User className="w-5 h-5" />
              <span className="hidden sm:inline">Profile</span>
            </Link>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="flex items-center gap-2 text-nextera-navy hover:text-nextera-orange transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

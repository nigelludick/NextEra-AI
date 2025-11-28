"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Home, Search, Bell, User } from "lucide-react";

interface MobileLayoutProps {
  children: ReactNode;
  showBottomNav?: boolean;
}

export default function MobileLayout({ children, showBottomNav = true }: MobileLayoutProps) {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/dashboard" && pathname === "/dashboard") return true;
    if (path !== "/dashboard" && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="min-h-screen bg-brand-navy flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-brand-navy to-primary-800 shadow-lg">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <Image 
              src="/nextera-logo.svg" 
              alt="NextEra AI" 
              width={120} 
              height={32}
              className="object-contain brightness-0 invert"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition">
              <Bell className="w-5 h-5 text-white" />
            </button>
            <Link href="/dashboard/profile" className="p-1 rounded-full bg-white/10 hover:bg-white/20 transition">
              <User className="w-6 h-6 text-white" />
            </Link>
          </div>
        </div>
      </header>

      {/* Content Area */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      {showBottomNav && (
        <nav className="bg-brand-navy border-t border-white/10 px-4 py-2 safe-area-pb">
          <div className="flex items-center justify-around">
            <Link 
              href="/dashboard"
              className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition ${
                isActive("/dashboard") 
                  ? "bg-white/20" 
                  : "hover:bg-white/10"
              }`}
            >
              <Home className={`w-6 h-6 ${isActive("/dashboard") ? "text-brand-orange" : "text-white"}`} />
              <span className={`text-xs font-medium ${isActive("/dashboard") ? "text-brand-orange" : "text-white"}`}>
                Home
              </span>
            </Link>

            <Link 
              href="/dashboard/job-search"
              className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition ${
                isActive("/dashboard/job-search") || isActive("/dashboard/jobs") || isActive("/dashboard/internships") || isActive("/dashboard/bursaries")
                  ? "bg-white/20" 
                  : "hover:bg-white/10"
              }`}
            >
              <Search className={`w-6 h-6 ${
                isActive("/dashboard/job-search") || isActive("/dashboard/jobs") || isActive("/dashboard/internships") || isActive("/dashboard/bursaries")
                  ? "text-brand-orange" 
                  : "text-white"
              }`} />
              <span className={`text-xs font-medium ${
                isActive("/dashboard/job-search") || isActive("/dashboard/jobs") || isActive("/dashboard/internships") || isActive("/dashboard/bursaries")
                  ? "text-brand-orange" 
                  : "text-white"
              }`}>
                Explore
              </span>
            </Link>

            <Link 
              href="/dashboard/saved"
              className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition ${
                isActive("/dashboard/saved") 
                  ? "bg-white/20" 
                  : "hover:bg-white/10"
              }`}
            >
              <Bell className={`w-6 h-6 ${isActive("/dashboard/saved") ? "text-brand-orange" : "text-white"}`} />
              <span className={`text-xs font-medium ${isActive("/dashboard/saved") ? "text-brand-orange" : "text-white"}`}>
                Saved
              </span>
            </Link>

            <Link 
              href="/dashboard/profile"
              className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition ${
                isActive("/dashboard/profile") || isActive("/dashboard/analytics")
                  ? "bg-white/20" 
                  : "hover:bg-white/10"
              }`}
            >
              <User className={`w-6 h-6 ${
                isActive("/dashboard/profile") || isActive("/dashboard/analytics")
                  ? "text-brand-orange" 
                  : "text-white"
              }`} />
              <span className={`text-xs font-medium ${
                isActive("/dashboard/profile") || isActive("/dashboard/analytics")
                  ? "text-brand-orange" 
                  : "text-white"
              }`}>
                Profile
              </span>
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
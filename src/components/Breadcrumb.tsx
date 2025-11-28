"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumb() {
  const pathname = usePathname();
  
  // Don't show breadcrumb on main dashboard
  if (pathname === "/dashboard") return null;
  
  const pathSegments = pathname.split("/").filter(Boolean);
  
  const breadcrumbItems: Array<{
    name: string;
    href: string;
    icon: React.ReactNode;
  }> = [
    { 
      name: "Dashboard", 
      href: "/dashboard", 
      icon: <Home className="w-4 h-4" />
    }
  ];
  
  // Build breadcrumb path
  let currentPath = "";
  pathSegments.forEach((segment, index) => {
    if (segment === "dashboard") return; // Skip dashboard segment
    
    currentPath += `/${segment}`;
    const fullPath = `/dashboard${currentPath}`;
    
    let name = segment.charAt(0).toUpperCase() + segment.slice(1);
    
    // Custom names for specific routes
    if (segment === "resume") name = "Resume Builder";
    if (segment === "jobs") name = "Job Matches";
    if (segment === "internships") name = "Internships";
    if (segment === "scholarships") name = "Scholarships";
    if (segment === "applications") name = "Application Generator";
    if (segment === "profile") name = "Profile Settings";
    if (segment === "create") name = "Create New";
    
    breadcrumbItems.push({
      name,
      href: fullPath,
      icon: <></>
    });
  });
  
  return (
    <nav className="bg-slate-50 border-b border-gray-200 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-2 text-sm">
          {breadcrumbItems.map((item, index) => (
            <div key={item.href} className="flex items-center">
              {index > 0 && (
                <ChevronRight className="w-4 h-4 text-gray-400 mx-2" />
              )}
              
              {index === breadcrumbItems.length - 1 ? (
                // Current page - not clickable
                <span className="flex items-center gap-1 text-gray-900 font-medium">
                  {item.icon}
                  {item.name}
                </span>
              ) : (
                // Clickable breadcrumb
                <Link
                  href={item.href}
                  className="flex items-center gap-1 text-gray-600 hover:text-primary-500 transition"
                >
                  {item.icon}
                  {item.name}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
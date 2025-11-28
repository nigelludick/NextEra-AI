"use client";

import Link from "next/link";
import Image from "next/image";
import { signOut } from "next-auth/react";
import { LogOut, Settings, BarChart3 } from "lucide-react";

export default function AdminNav() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/admin" className="flex items-center gap-2">
            <Image 
              src="/nextera-logo.svg" 
              alt="NextEra AI Logo" 
              width={120} 
              height={40}
              className="object-contain"
            />
            <span className="text-sm bg-red-100 text-red-600 px-2 py-1 rounded-full ml-2">Admin</span>
          </Link>
          
          <div className="flex items-center gap-6">
            <Link href="/admin/analytics" className="flex items-center gap-2 text-gray-700 hover:text-primary-500">
              <BarChart3 className="w-5 h-5" />
              <span>Analytics</span>
            </Link>
            <Link href="/admin/settings" className="flex items-center gap-2 text-gray-700 hover:text-primary-500">
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </Link>
            <Link href="/dashboard" className="text-gray-700 hover:text-primary-500">
              User View
            </Link>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="flex items-center gap-2 text-gray-700 hover:text-red-500"
            >
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
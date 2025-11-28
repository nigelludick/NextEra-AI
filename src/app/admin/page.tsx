import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminNav from "@/components/AdminNav";
import AdminJobMatcher from "@/components/AdminJobMatcher";
import { Users, FileText, Briefcase, Award, TrendingUp } from "lucide-react";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);
  
  // Check if user is admin (you can implement admin role checking)
  if (!session || !isAdmin(session.user.email)) {
    redirect("/");
  }

  // Get dashboard statistics
  const stats = await getDashboardStats();

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNav />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage NextEra AI platform</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Users"
            value={stats.totalUsers}
            icon={<Users className="w-8 h-8" />}
            color="bg-blue-500"
            change="+12%"
          />
          <StatCard
            title="Resumes Created"
            value={stats.totalResumes}
            icon={<FileText className="w-8 h-8" />}
            color="bg-green-500"
            change="+8%"
          />
          <StatCard
            title="Job Applications"
            value={stats.totalApplications}
            icon={<Briefcase className="w-8 h-8" />}
            color="bg-purple-500"
            change="+15%"
          />
          <StatCard
            title="Active Scholarships"
            value={stats.activeScholarships}
            icon={<Award className="w-8 h-8" />}
            color="bg-orange-500"
            change="+5%"
          />
        </div>

        {/* Job Matching Control Panel */}
        <div className="mb-8">
          <AdminJobMatcher />
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AdminCard
            title="User Management"
            description="View and manage user accounts"
            href="/admin/users"
            icon={<Users className="w-6 h-6" />}
          />
          <AdminCard
            title="Job Listings"
            description="Add and manage job opportunities"
            href="/admin/jobs"
            icon={<Briefcase className="w-6 h-6" />}
          />
          <AdminCard
            title="Scholarships"
            description="Manage scholarship database"
            href="/admin/scholarships"
            icon={<Award className="w-6 h-6" />}
          />
          <AdminCard
            title="Analytics"
            description="View platform analytics and reports"
            href="/admin/analytics"
            icon={<TrendingUp className="w-6 h-6" />}
          />
          <AdminCard
            title="Email Templates"
            description="Manage email templates and notifications"
            href="/admin/emails"
            icon={<FileText className="w-6 h-6" />}
          />
          <AdminCard
            title="System Settings"
            description="Configure platform settings"
            href="/admin/settings"
            icon={<Users className="w-6 h-6" />}
          />
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, icon, color, change }: any) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-green-600">{change} from last month</p>
        </div>
        <div className={`${color} p-3 rounded-lg text-white`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function AdminCard({ title, description, href, icon }: any) {
  return (
    <a
      href={href}
      className="block bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="text-primary-500">{icon}</div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      <p className="text-gray-600">{description}</p>
    </a>
  );
}

async function getDashboardStats() {
  const [totalUsers, totalResumes, totalApplications] = await Promise.all([
    prisma.user.count(),
    prisma.resume.count(),
    prisma.application.count(),
  ]);

  return {
    totalUsers,
    totalResumes,
    totalApplications,
    activeScholarships: 25 // This would come from scholarship database
  };
}

function isAdmin(email?: string | null): boolean {
  const adminEmails = process.env.ADMIN_EMAILS?.split(',') || [];
  return email ? adminEmails.includes(email) : false;
}
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import MobileLayout from "@/components/MobileLayout";
import AnimatedDashboardHeader from "@/components/AnimatedDashboardHeader";
import { FileText, Briefcase, GraduationCap, Award, TrendingUp, Zap, Target, Brain, Bookmark } from "lucide-react";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/auth/signin");
  }

  return (
    <MobileLayout>
      <div className="p-4 space-y-6">
        {/* Animated Welcome Header */}
        <AnimatedDashboardHeader />

        {/* Main Features Grid */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white mb-3">Explore</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <FeatureCard
              href="/dashboard/resume"
              icon={<FileText className="w-6 h-6" />}
              title="My Resume"
              description="Build & optimize"
              status="active"
              color="green"
            />
            <FeatureCard
              href="/dashboard/jobs"
              icon={<Briefcase className="w-6 h-6" />}
              title="Job Opportunities"
              description="Browse openings"
              status="default"
              color="blue"
            />
            <FeatureCard
              href="/dashboard/job-search"
              icon={<Target className="w-6 h-6" />}
              title="Job Matches"
              description="AI-powered matches"
              status="new"
              color="orange"
            />
            <FeatureCard
              href="/dashboard/internships"
              icon={<GraduationCap className="w-6 h-6" />}
              title="Internships"
              description="Gain experience"
              status="default"
              color="purple"
            />
            <FeatureCard
              href="/dashboard/bursaries"
              icon={<Award className="w-6 h-6" />}
              title="Bursaries"
              description="Fund your studies"
              status="new"
              color="yellow"
            />
            <FeatureCard
              href="/dashboard/analytics"
              icon={<TrendingUp className="w-6 h-6" />}
              title="Analytics"
              description="Track progress"
              status="default"
              color="teal"
            />
            <FeatureCard
              href="/dashboard/saved"
              icon={<Bookmark className="w-6 h-6" />}
              title="Saved"
              description="Your bookmarks"
              status="default"
              color="indigo"
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white mb-3">Quick Actions</h2>
          
          <div className="grid grid-cols-2 gap-3">
            <QuickActionButton
              href="/dashboard/applications"
              icon={<Zap className="w-5 h-5" />}
              title="Generate Cover Letter"
              color="orange"
            />
            <QuickActionButton
              href="/dashboard/resume"
              icon={<FileText className="w-5 h-5" />}
              title="Analyze Resume"
              color="green"
            />
          </div>
        </div>

        {/* AI Insights Cards */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white mb-3">AI Insights</h2>
          
          <AIInsightCard
            icon={<Brain className="w-6 h-6" />}
            title="Resume Score: 85%"
            description="Your resume is strong! Consider adding more keywords."
            status="success"
            action="Optimize Now"
            href="/dashboard/resume"
          />
          
          <AIInsightCard
            icon={<Target className="w-6 h-6" />}
            title="3 New Job Matches"
            description="Found positions matching your skills in Cape Town"
            status="new"
            action="View Matches"
            href="/dashboard/jobs"
          />
          
          <AIInsightCard
            icon={<TrendingUp className="w-6 h-6" />}
            title="Profile Strength: 92%"
            description="Complete your skills section to reach 100%"
            status="warning"
            action="Complete Profile"
            href="/dashboard/profile"
          />
        </div>
      </div>
    </MobileLayout>
  );
}

type AIInsightStatus = 'success' | 'warning' | 'new' | 'error';

interface AIInsightCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  status: AIInsightStatus;
  action: string;
  href: string;
}

function AIInsightCard({ icon, title, description, status, action, href }: AIInsightCardProps) {
  const statusColors: Record<AIInsightStatus, string> = {
    success: "border-accent-green bg-accent-green/10",
    warning: "border-brand-orange bg-brand-orange/10", 
    new: "border-brand-orange bg-brand-orange/10",
    error: "border-accent-red bg-accent-red/10"
  };

  const actionColors: Record<AIInsightStatus, string> = {
    success: "bg-accent-green hover:bg-accent-green/90",
    warning: "bg-brand-orange hover:bg-brand-orange/90",
    new: "bg-brand-orange hover:bg-brand-orange/90", 
    error: "bg-accent-red hover:bg-accent-red/90"
  };

  return (
    <div className={`bg-white rounded-xl p-4 border-l-4 ${statusColors[status]} shadow-card`}>
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${status === 'success' ? 'bg-accent-green' : status === 'error' ? 'bg-accent-red' : 'bg-brand-orange'} text-white`}>
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-brand-navy text-sm mb-1">{title}</h3>
          <p className="text-gray-600 text-xs mb-3">{description}</p>
          <a
            href={href}
            className={`inline-block px-3 py-1 rounded-lg text-white text-xs font-medium transition ${actionColors[status]}`}
          >
            {action}
          </a>
        </div>
      </div>
    </div>
  );
}

type QuickActionColor = 'orange' | 'green' | 'red';

interface QuickActionButtonProps {
  href: string;
  icon: React.ReactNode;
  title: string;
  color: QuickActionColor;
}

function QuickActionButton({ href, icon, title, color }: QuickActionButtonProps) {
  const colorClasses: Record<QuickActionColor, string> = {
    orange: "bg-brand-orange hover:bg-brand-orange/90",
    green: "bg-accent-green hover:bg-accent-green/90",
    red: "bg-accent-red hover:bg-accent-red/90"
  };

  return (
    <a
      href={href}
      className={`flex flex-col items-center gap-2 p-4 rounded-xl text-white transition shadow-button ${colorClasses[color]}`}
    >
      {icon}
      <span className="text-xs font-medium text-center">{title}</span>
    </a>
  );
}

type FeatureStatus = 'new' | 'active' | 'expiring' | 'default';
type FeatureColor = 'green' | 'blue' | 'orange' | 'purple' | 'yellow' | 'teal' | 'indigo';

interface FeatureCardProps {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  status: FeatureStatus;
  color: FeatureColor;
}

function FeatureCard({ href, icon, title, description, status, color }: FeatureCardProps) {
  const getStatusIndicator = () => {
    switch (status) {
      case 'new':
        return <div className="absolute top-2 right-2 w-2 h-2 bg-brand-orange rounded-full"></div>;
      case 'active':
        return <div className="absolute top-2 right-2 w-2 h-2 bg-accent-green rounded-full"></div>;
      case 'expiring':
        return <div className="absolute top-2 right-2 w-2 h-2 bg-accent-red rounded-full"></div>;
      default:
        return null;
    }
  };

  const getColorClasses = () => {
    switch (color) {
      case 'green':
        return {
          bg: 'bg-gradient-to-br from-green-50 to-green-100',
          iconBg: 'bg-green-500',
          iconText: 'text-white',
          title: 'text-green-800',
          border: 'border-green-200'
        };
      case 'blue':
        return {
          bg: 'bg-gradient-to-br from-blue-50 to-blue-100',
          iconBg: 'bg-blue-500',
          iconText: 'text-white',
          title: 'text-blue-800',
          border: 'border-blue-200'
        };
      case 'orange':
        return {
          bg: 'bg-gradient-to-br from-orange-50 to-orange-100',
          iconBg: 'bg-brand-orange',
          iconText: 'text-white',
          title: 'text-orange-800',
          border: 'border-orange-200'
        };
      case 'purple':
        return {
          bg: 'bg-gradient-to-br from-purple-50 to-purple-100',
          iconBg: 'bg-purple-500',
          iconText: 'text-white',
          title: 'text-purple-800',
          border: 'border-purple-200'
        };
      case 'yellow':
        return {
          bg: 'bg-gradient-to-br from-yellow-50 to-yellow-100',
          iconBg: 'bg-yellow-500',
          iconText: 'text-white',
          title: 'text-yellow-800',
          border: 'border-yellow-200'
        };
      case 'teal':
        return {
          bg: 'bg-gradient-to-br from-teal-50 to-teal-100',
          iconBg: 'bg-teal-500',
          iconText: 'text-white',
          title: 'text-teal-800',
          border: 'border-teal-200'
        };
      case 'indigo':
        return {
          bg: 'bg-gradient-to-br from-indigo-50 to-indigo-100',
          iconBg: 'bg-indigo-500',
          iconText: 'text-white',
          title: 'text-indigo-800',
          border: 'border-indigo-200'
        };
      default:
        return {
          bg: 'bg-white',
          iconBg: 'bg-brand-navy/10',
          iconText: 'text-brand-navy',
          title: 'text-brand-navy',
          border: 'border-gray-200'
        };
    }
  };

  const colorClasses = getColorClasses();

  return (
    <a
      href={href}
      className={`relative ${colorClasses.bg} rounded-xl p-4 shadow-card hover:shadow-card-hover transition-all duration-200 border ${colorClasses.border} hover:scale-105`}
    >
      {getStatusIndicator()}
      <div className="flex flex-col items-center text-center gap-2">
        <div className={`p-3 ${colorClasses.iconBg} rounded-lg ${colorClasses.iconText}`}>
          {icon}
        </div>
        <div>
          <h3 className={`font-semibold ${colorClasses.title} text-sm`}>{title}</h3>
          <p className="text-gray-600 text-xs">{description}</p>
        </div>
      </div>
    </a>
  );
}

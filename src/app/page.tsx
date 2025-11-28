import Link from "next/link";
import Image from "next/image";
import { FileText, Briefcase, GraduationCap, Award } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-navy">
      {/* Header */}
      <nav className="bg-gradient-to-r from-brand-navy to-primary-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <Image 
                src="/nextera-logo.svg" 
                alt="NextEra AI Logo" 
                width={150} 
                height={50}
                className="object-contain brightness-0 invert"
              />
            </div>
            <div className="flex gap-4">
              <Link href="/auth/signin" className="text-white hover:text-brand-orange font-medium transition">
                Sign In
              </Link>
              <Link href="/auth/signin" className="bg-brand-orange text-white px-6 py-2 rounded-lg hover:bg-accent-orange/90 transition shadow-button">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            NEXTERA AI
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Build resumes, find jobs, match internships, discover scholarships, and generate application letters — all powered by AI
          </p>
          <Link href="/auth/signin" className="inline-block bg-brand-orange text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent-orange/90 transition shadow-button animate-pulse-glow">
            Start Your Journey
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          <FeatureCard
            icon={<FileText className="w-8 h-8" />}
            title="AI Resume Builder"
            description="Create ATS-friendly resumes with AI-powered suggestions"
          />
          <FeatureCard
            icon={<Briefcase className="w-8 h-8" />}
            title="Job Matching"
            description="Get matched to jobs that fit your skills and goals"
          />
          <FeatureCard
            icon={<GraduationCap className="w-8 h-8" />}
            title="Internship Finder"
            description="Discover internships tailored to your studies"
          />
          <FeatureCard
            icon={<Award className="w-8 h-8" />}
            title="Scholarship Matcher"
            description="Find scholarships and bursaries you qualify for"
          />
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 border border-white/10 hover:scale-105">
      <div className="text-brand-orange mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-brand-navy mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}



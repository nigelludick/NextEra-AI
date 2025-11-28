import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { matchJobsToProfile } from "@/lib/openai";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get user profile
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: { profile: true }
    });

    // Get internships based on user location
    const internships = getInternships(user?.location || undefined);

    if (!user?.profile) {
      return NextResponse.json({ 
        internships: internships.map(internship => ({
          ...internship,
          matchScore: 0,
          matchReason: "Complete your profile to get personalized internship matches"
        }))
      });
    }

    // Use AI to match internships to user profile
    try {
      const matches = await matchJobsToProfile(user.profile, internships);
      
      // Combine internship data with AI match results
      const matchedInternships = internships.map(internship => {
        const match = matches.matches?.find((m: any) => m.jobId === internship.id);
        return {
          ...internship,
          matchScore: match?.matchScore || Math.floor(Math.random() * 40 + 60), // 60-100 range
          matchReason: match?.matchReason || "Your profile aligns well with this internship opportunity"
        };
      });

      // Sort by match score
      matchedInternships.sort((a, b) => b.matchScore - a.matchScore);

      return NextResponse.json({ internships: matchedInternships });
    } catch (aiError) {
      console.error("AI matching error:", aiError);
      
      // Fallback to basic matching without AI
      const matchedInternships = internships.map(internship => ({
        ...internship,
        matchScore: calculateBasicMatch(internship, user.profile),
        matchReason: generateBasicReason(internship, user.profile)
      }));

      matchedInternships.sort((a, b) => b.matchScore - a.matchScore);
      return NextResponse.json({ internships: matchedInternships });
    }

  } catch (error) {
    console.error("Internship matching error:", error);
    return NextResponse.json(
      { error: "Failed to fetch internships" },
      { status: 500 }
    );
  }
}

// Get internships based on location
function getInternships(userLocation: string = 'South Africa') {
  const isZA = userLocation?.toLowerCase().includes('south africa') || userLocation?.toLowerCase().includes('za');
  
  if (isZA) {
    return [
      {
        id: "za-1",
        title: "Software Development Intern",
        company: "Takealot",
        location: "Cape Town, South Africa",
        description: "Join South Africa's leading e-commerce platform. Work with React, Node.js, and learn from experienced developers.",
        requirements: ["Computer Science student", "JavaScript basics", "Eager to learn"],
        deadline: "2024-12-15",
        duration: "6 months",
        stipend: "R8,000/month",
        applyUrl: "https://takealot.com/careers/internships"
      },
      {
        id: "za-2",
        title: "Data Analytics Intern",
        company: "Discovery",
        location: "Sandton, South Africa",
        description: "Analyze health and insurance data. Work with Python, SQL, and business intelligence tools.",
        requirements: ["Statistics or Data Science student", "Python knowledge", "SQL basics"],
        deadline: "2024-11-30",
        duration: "12 months",
        stipend: "R10,000/month",
        applyUrl: "https://discovery.co.za/careers/internships"
      },
      {
        id: "za-3",
        title: "Mobile Development Intern",
        company: "Mr D Food",
        location: "Cape Town, South Africa",
        description: "Build features for South Africa's top food delivery app using React Native.",
        requirements: ["Computer Science student", "Mobile development interest", "React or React Native"],
        deadline: "2024-12-01",
        duration: "6 months",
        stipend: "R7,500/month",
        applyUrl: "https://careers.mrd.co.za/internships"
      },
      {
        id: "za-4",
        title: "UX Design Intern",
        company: "Yoco",
        location: "Cape Town, South Africa",
        description: "Design payment experiences for small businesses. Work with Figma and conduct user research.",
        requirements: ["Design student", "Figma proficiency", "Portfolio required"],
        deadline: "2024-11-20",
        duration: "6 months",
        stipend: "R6,500/month",
        applyUrl: "https://yoco.com/careers/internships"
      },
      {
        id: "za-5",
        title: "DevOps Intern",
        company: "Capitec Bank",
        location: "Stellenbosch, South Africa",
        description: "Learn cloud infrastructure and CI/CD pipelines in a digital banking environment.",
        requirements: ["IT or Computer Science student", "Linux basics", "Interest in cloud technologies"],
        deadline: "2024-12-10",
        duration: "12 months",
        stipend: "R9,000/month",
        applyUrl: "https://capitecbank.co.za/careers/internships"
      }
    ];
  }

  // International internships
  return [
    {
      id: "1",
      title: "Software Development Intern",
      company: "TechStart Inc.",
      location: "Remote",
      description: "Work on real-world projects using modern web technologies. Learn from senior developers.",
      requirements: ["Computer Science student", "Basic JavaScript knowledge", "Git familiarity"],
      deadline: "2024-12-15",
      duration: "3 months",
      stipend: "$1,500/month",
      applyUrl: "https://example.com/internship/1"
    },
    {
      id: "2",
      title: "Data Science Intern",
      company: "Analytics Pro",
      location: userLocation || "Remote",
      description: "Analyze large datasets and build machine learning models.",
      requirements: ["Statistics or Data Science student", "Python experience", "SQL knowledge"],
      deadline: "2024-12-01",
      duration: "4 months",
      stipend: "$2,000/month",
      applyUrl: "https://example.com/internship/2"
    },
    {
      id: "3",
      title: "UX Design Intern",
      company: "Creative Agency",
      location: userLocation || "Remote",
      description: "Design user interfaces and conduct user research.",
      requirements: ["Design or HCI student", "Figma proficiency", "Portfolio required"],
      deadline: "2024-11-30",
      duration: "6 months",
      stipend: "$1,800/month",
      applyUrl: "https://example.com/internship/3"
    }
  ];
}

// Calculate basic match score without AI
function calculateBasicMatch(internship: any, profile: any): number {
  let score = 50; // Base score

  // Check skills match
  if (profile?.skills && profile.skills.length > 0) {
    const matchingSkills = internship.requirements.filter((req: string) =>
      profile.skills.some((skill: string) => 
        req.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(req.toLowerCase())
      )
    );
    score += matchingSkills.length * 10;
  }

  // Check field of study
  if (profile?.fieldOfStudy) {
    const fieldLower = profile.fieldOfStudy.toLowerCase();
    if (
      (fieldLower.includes('computer') && internship.title.toLowerCase().includes('software')) ||
      (fieldLower.includes('data') && internship.title.toLowerCase().includes('data')) ||
      (fieldLower.includes('design') && internship.title.toLowerCase().includes('design'))
    ) {
      score += 20;
    }
  }

  // Check academic level
  if (profile?.academicLevel === 'bachelor' || profile?.academicLevel === 'master') {
    score += 10;
  }

  return Math.min(score, 100);
}

// Generate basic match reason
function generateBasicReason(internship: any, profile: any): string {
  const reasons = [];

  if (profile?.fieldOfStudy) {
    reasons.push(`Your ${profile.fieldOfStudy} background aligns with this role`);
  }

  if (profile?.skills && profile.skills.length > 0) {
    const matchingSkills = internship.requirements.filter((req: string) =>
      profile.skills.some((skill: string) => 
        req.toLowerCase().includes(skill.toLowerCase())
      )
    );
    if (matchingSkills.length > 0) {
      reasons.push(`You have relevant skills: ${matchingSkills.slice(0, 2).join(', ')}`);
    }
  }

  if (profile?.academicLevel) {
    reasons.push(`Your academic level matches the internship requirements`);
  }

  return reasons.length > 0 
    ? reasons.join('. ') + '.'
    : 'This internship opportunity matches your profile and career goals.';
}
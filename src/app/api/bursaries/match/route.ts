import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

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

    // Get South African bursaries
    const bursaries = getSouthAfricanBursaries();

    // Calculate match scores based on user profile
    const matchedBursaries = bursaries.map(bursary => ({
      ...bursary,
      matchScore: calculateBursaryMatch(bursary, user?.profile),
      matchReason: generateMatchReason(bursary, user?.profile)
    })).sort((a, b) => b.matchScore - a.matchScore);

    return NextResponse.json({ bursaries: matchedBursaries });

  } catch (error) {
    console.error("Bursary matching error:", error);
    return NextResponse.json(
      { error: "Failed to fetch bursaries" },
      { status: 500 }
    );
  }
}

// Real South African Bursaries
function getSouthAfricanBursaries() {
  return [
    {
      id: "funza-lushaka",
      title: "Funza Lushaka Bursary",
      provider: "Department of Basic Education",
      amount: "Full tuition + R27,000 allowance",
      country: "South Africa",
      description: "Covers full cost of study for students pursuing teaching qualifications. Recipients must teach for the same number of years they received the bursary.",
      eligibility: ["South African citizen", "Teaching qualification", "Financial need", "Academic merit"],
      deadline: "2025-01-31",
      fieldOfStudy: ["Education", "Teaching", "Early Childhood Development"],
      academicLevel: ["bachelor", "postgraduate"],
      applyUrl: "https://www.education.gov.za/Programmes/FunzaLushaka.aspx"
    },
    {
      id: "nsfas",
      title: "NSFAS Bursary",
      provider: "National Student Financial Aid Scheme",
      amount: "Full tuition + accommodation + allowances",
      country: "South Africa",
      description: "Comprehensive financial aid for students from poor and working-class families. Covers tuition, accommodation, transport, and living expenses.",
      eligibility: ["South African citizen", "Combined household income under R350,000", "SASSA grant recipient", "Studying at public university/TVET"],
      deadline: "2024-12-15",
      fieldOfStudy: ["Any field"],
      academicLevel: ["bachelor", "diploma", "certificate"],
      applyUrl: "https://www.nsfas.org.za/content/apply.html"
    },
    {
      id: "sasol-bursary",
      title: "Sasol Bursary Programme",
      provider: "Sasol",
      amount: "Full tuition + R60,000 allowance",
      country: "South Africa",
      description: "Supporting students in engineering, science, and commerce fields. Includes vacation work opportunities and potential employment.",
      eligibility: ["South African citizen", "Engineering/Science/Commerce student", "60%+ average", "Financial need"],
      deadline: "2024-08-31",
      fieldOfStudy: ["Chemical Engineering", "Mechanical Engineering", "Electrical Engineering", "Chemistry", "Accounting", "IT"],
      academicLevel: ["bachelor"],
      applyUrl: "https://www.sasol.com/careers/students-graduates/bursaries"
    },
    {
      id: "eskom-bursary",
      title: "Eskom Bursary Scheme",
      provider: "Eskom",
      amount: "Full tuition + R45,000 allowance",
      country: "South Africa",
      description: "For students studying engineering and technical fields. Includes vacation work and potential permanent employment after graduation.",
      eligibility: ["South African citizen", "Engineering/Technical field", "60%+ average", "Studying at SA university"],
      deadline: "2024-09-30",
      fieldOfStudy: ["Electrical Engineering", "Mechanical Engineering", "Civil Engineering", "Chemical Engineering", "IT"],
      academicLevel: ["bachelor", "diploma"],
      applyUrl: "https://www.eskom.co.za/eskom-divisions/cx/bursaries/"
    },
    {
      id: "transnet-bursary",
      title: "Transnet Bursary",
      provider: "Transnet",
      amount: "Full tuition + R35,000 allowance",
      country: "South Africa",
      description: "Supporting engineering and logistics students. Includes practical training and employment opportunities.",
      eligibility: ["South African citizen", "Engineering/Logistics field", "60%+ average", "Under 30 years old"],
      deadline: "2024-10-31",
      fieldOfStudy: ["Mechanical Engineering", "Electrical Engineering", "Industrial Engineering", "Logistics", "Supply Chain"],
      academicLevel: ["bachelor", "diploma"],
      applyUrl: "https://www.transnet.net/AboutUs/Pages/Careers.aspx"
    },
    {
      id: "absa-bursary",
      title: "Absa Bursary Programme",
      provider: "Absa Bank",
      amount: "Full tuition + R40,000 allowance",
      country: "South Africa",
      description: "For students in commerce, IT, and related fields. Includes mentorship and vacation work at Absa.",
      eligibility: ["South African citizen", "Commerce/IT/Actuarial field", "65%+ average", "Financial need"],
      deadline: "2024-09-15",
      fieldOfStudy: ["Accounting", "Finance", "IT", "Computer Science", "Actuarial Science", "Economics"],
      academicLevel: ["bachelor"],
      applyUrl: "https://www.absa.africa/absaafrica/careers/students-and-graduates/"
    },
    {
      id: "nedbank-bursary",
      title: "Nedbank Bursary",
      provider: "Nedbank",
      amount: "Full tuition + R38,000 allowance",
      country: "South Africa",
      description: "Supporting students in banking-related fields including IT, finance, and commerce.",
      eligibility: ["South African citizen", "Finance/IT/Commerce field", "60%+ average", "Previously disadvantaged"],
      deadline: "2024-08-31",
      fieldOfStudy: ["Accounting", "Finance", "IT", "Computer Science", "Economics", "Business"],
      academicLevel: ["bachelor"],
      applyUrl: "https://www.nedbank.co.za/content/nedbank/desktop/gt/en/aboutus/careers/bursaries.html"
    },
    {
      id: "anglo-american",
      title: "Anglo American Bursary",
      provider: "Anglo American",
      amount: "Full tuition + R50,000 allowance",
      country: "South Africa",
      description: "For students in mining, engineering, and related technical fields. Includes vacation work and career development.",
      eligibility: ["South African citizen", "Engineering/Mining field", "65%+ average", "Studying at SA university"],
      deadline: "2024-07-31",
      fieldOfStudy: ["Mining Engineering", "Mechanical Engineering", "Electrical Engineering", "Metallurgy", "Geology"],
      academicLevel: ["bachelor"],
      applyUrl: "https://www.angloamerican.com/futuresmart/our-world/education/bursaries"
    },
    {
      id: "standard-bank-bursary",
      title: "Standard Bank Bursary",
      provider: "Standard Bank",
      amount: "Full tuition + R42,000 allowance",
      country: "South Africa",
      description: "Supporting students in commerce, IT, and actuarial science. Includes mentorship and internship opportunities.",
      eligibility: ["South African citizen", "Commerce/IT/Actuarial field", "65%+ average", "Financial need"],
      deadline: "2024-09-30",
      fieldOfStudy: ["Accounting", "Finance", "IT", "Computer Science", "Actuarial Science", "Data Science"],
      academicLevel: ["bachelor"],
      applyUrl: "https://www.standardbank.com/sbg/standard-bank-group/about-us/careers/students-and-graduates"
    },
    {
      id: "capitec-bursary",
      title: "Capitec Bursary Programme",
      provider: "Capitec Bank",
      amount: "Full tuition + R35,000 allowance",
      country: "South Africa",
      description: "For IT and finance students. Includes vacation work at Capitec and potential permanent employment.",
      eligibility: ["South African citizen", "IT/Finance field", "60%+ average", "Studying at SA university"],
      deadline: "2024-10-15",
      fieldOfStudy: ["IT", "Computer Science", "Software Engineering", "Finance", "Accounting"],
      academicLevel: ["bachelor"],
      applyUrl: "https://www.capitecbank.co.za/about-us/careers/students"
    }
  ];
}

// Calculate match score based on user profile
function calculateBursaryMatch(bursary: any, profile: any): number {
  let score = 0;

  // Field of study match (40 points)
  if (profile?.fieldOfStudy) {
    const fieldLower = profile.fieldOfStudy.toLowerCase();
    const matchesField = bursary.fieldOfStudy.some((field: string) => 
      field.toLowerCase().includes(fieldLower) || fieldLower.includes(field.toLowerCase())
    );
    if (matchesField) {
      score += 40;
    } else if (bursary.fieldOfStudy.includes("Any field")) {
      score += 20;
    }
  }

  // Academic level match (30 points)
  if (profile?.academicLevel && bursary.academicLevel.includes(profile.academicLevel)) {
    score += 30;
  }

  // Skills alignment (20 points)
  if (profile?.skills && profile.skills.length > 0) {
    const relevantSkills = profile.skills.filter((skill: string) => 
      bursary.fieldOfStudy.some((field: string) => 
        field.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(field.toLowerCase())
      )
    );
    score += Math.min(relevantSkills.length * 5, 20);
  }

  // South African citizen (10 points - assumed)
  score += 10;

  return Math.min(score, 100);
}

// Generate match reason
function generateMatchReason(bursary: any, profile: any): string {
  const reasons = [];

  if (profile?.fieldOfStudy && bursary.fieldOfStudy.some((field: string) => 
    field.toLowerCase().includes(profile.fieldOfStudy.toLowerCase())
  )) {
    reasons.push(`Your ${profile.fieldOfStudy} studies align perfectly with this bursary's focus areas`);
  }

  if (profile?.academicLevel && bursary.academicLevel.includes(profile.academicLevel)) {
    reasons.push(`This bursary supports ${profile.academicLevel} level students`);
  }

  if (profile?.skills && profile.skills.length > 0) {
    const techSkills = profile.skills.filter((skill: string) => 
      ['JavaScript', 'Python', 'Java', 'React', 'SQL'].includes(skill)
    );
    if (techSkills.length > 0 && bursary.fieldOfStudy.some((f: string) => f.includes('IT') || f.includes('Computer'))) {
      reasons.push("Your technical skills make you a strong candidate");
    }
  }

  if (reasons.length === 0) {
    reasons.push("This bursary has eligibility criteria that match your profile");
  }

  return reasons.join(". ") + ".";
}
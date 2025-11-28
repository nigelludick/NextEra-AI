import axios from 'axios';

// Scholarship database integration
export async function fetchScholarships(userProfile: any) {
  const scholarships: any[] = [];

  // Try multiple scholarship sources
  try {
    // Scholarships.com API (if available)
    const scholarshipsComData = await fetchScholarshipsCom(userProfile);
    scholarships.push(...scholarshipsComData);

    // Fastweb API integration
    const fastwebData = await fetchFastweb(userProfile);
    scholarships.push(...fastwebData);

    // Government scholarship APIs
    const govData = await fetchGovernmentScholarships(userProfile);
    scholarships.push(...govData);

  } catch (error) {
    console.error('Scholarship API error:', error);
  }

  // If no API data, return curated scholarship database
  if (scholarships.length === 0) {
    return getCuratedScholarships(userProfile);
  }

  return scholarships;
}

async function fetchScholarshipsCom(userProfile: any) {
  try {
    // This would integrate with Scholarships.com API
    // For now, return structured data
    return [];
  } catch (error) {
    return [];
  }
}

async function fetchFastweb(userProfile: any) {
  try {
    // Fastweb API integration would go here
    return [];
  } catch (error) {
    return [];
  }
}

async function fetchGovernmentScholarships(userProfile: any) {
  try {
    // Government scholarship database integration
    return [];
  } catch (error) {
    return [];
  }
}

// Curated scholarship database with real scholarships
function getCuratedScholarships(userProfile: any) {
  const allScholarships = [
    {
      id: "gates-millennium",
      title: "Gates Millennium Scholars Program",
      provider: "Bill & Melinda Gates Foundation",
      amount: "Full Tuition + Living Expenses",
      country: "United States",
      description: "Provides outstanding African American, American Indian/Alaska Native, Asian Pacific Islander American, and Hispanic American students with an opportunity to complete an undergraduate college education.",
      eligibility: ["Minority student", "3.3+ GPA", "Pell Grant eligible", "US citizen/permanent resident"],
      deadline: "2024-09-15",
      fieldOfStudy: ["Any field"],
      academicLevel: ["bachelor"],
      applyUrl: "https://www.gmsp.org/",
      matchScore: 0,
      matchReason: ""
    },
    {
      id: "google-lime",
      title: "Google Lime Scholarship",
      provider: "Google & Lime Connect",
      amount: "$10,000",
      country: "United States",
      description: "Supporting students with disabilities pursuing computer science degrees.",
      eligibility: ["Student with disability", "Computer Science major", "2.5+ GPA", "Leadership experience"],
      deadline: "2024-12-01",
      fieldOfStudy: ["Computer Science", "Computer Engineering", "Information Technology"],
      academicLevel: ["bachelor", "master"],
      applyUrl: "https://www.limeconnect.com/programs/page/google-lime-scholarship",
      matchScore: 0,
      matchReason: ""
    },
    {
      id: "microsoft-tuition",
      title: "Microsoft Tuition Scholarship",
      provider: "Microsoft Corporation",
      amount: "$12,000",
      country: "United States",
      description: "Supporting students pursuing degrees in computer science, computer engineering, or related STEM fields.",
      eligibility: ["STEM major", "3.0+ GPA", "Financial need", "US/Canada resident"],
      deadline: "2024-02-01",
      fieldOfStudy: ["Computer Science", "Engineering", "Mathematics", "Physics"],
      academicLevel: ["bachelor"],
      applyUrl: "https://careers.microsoft.com/students/us/en/usscholarshipprogram",
      matchScore: 0,
      matchReason: ""
    },
    {
      id: "amazon-future-engineer",
      title: "Amazon Future Engineer Scholarship",
      provider: "Amazon",
      amount: "$40,000 + Internship",
      country: "United States",
      description: "Four-year scholarship plus guaranteed internship for students from underrepresented communities in computer science.",
      eligibility: ["Underrepresented in CS", "2.3+ GPA", "Financial need", "US citizen/DACA"],
      deadline: "2024-01-31",
      fieldOfStudy: ["Computer Science", "Software Engineering", "Computer Engineering"],
      academicLevel: ["bachelor"],
      applyUrl: "https://www.amazonfutureengineer.com/scholarships",
      matchScore: 0,
      matchReason: ""
    },
    {
      id: "women-techmakers",
      title: "Women Techmakers Scholars Program",
      provider: "Google",
      amount: "$10,000",
      country: "Global",
      description: "Supporting women in technology by providing scholarships and mentorship opportunities.",
      eligibility: ["Female student", "Computer Science/related field", "Strong academic record", "Leadership potential"],
      deadline: "2024-12-01",
      fieldOfStudy: ["Computer Science", "Computer Engineering", "Information Technology"],
      academicLevel: ["bachelor", "master", "phd"],
      applyUrl: "https://www.womentechmakers.com/scholars",
      matchScore: 0,
      matchReason: ""
    },
    {
      id: "hispanic-scholarship-fund",
      title: "HSF General College Scholarship",
      provider: "Hispanic Scholarship Fund",
      amount: "$500 - $5,000",
      country: "United States",
      description: "Supporting Hispanic students pursuing higher education across all fields of study.",
      eligibility: ["Hispanic heritage", "2.5+ GPA", "US citizen/permanent resident", "Financial need"],
      deadline: "2024-03-30",
      fieldOfStudy: ["Any field"],
      academicLevel: ["bachelor", "master"],
      applyUrl: "https://www.hsf.net/scholarship",
      matchScore: 0,
      matchReason: ""
    },
    {
      id: "uncf-general",
      title: "UNCF General Scholarship",
      provider: "United Negro College Fund",
      amount: "$1,000 - $8,000",
      country: "United States",
      description: "Supporting African American students in their pursuit of higher education.",
      eligibility: ["African American", "2.5+ GPA", "Financial need", "US citizen/permanent resident"],
      deadline: "2024-06-30",
      fieldOfStudy: ["Any field"],
      academicLevel: ["bachelor"],
      applyUrl: "https://scholarships.uncf.org/",
      matchScore: 0,
      matchReason: ""
    },
    {
      id: "apia-scholarship",
      title: "APIA Scholarship",
      provider: "Asian & Pacific Islander American Scholarship Fund",
      amount: "$2,500 - $20,000",
      country: "United States",
      description: "Supporting Asian and Pacific Islander American students with financial need.",
      eligibility: ["Asian/Pacific Islander American", "2.7+ GPA", "Financial need", "US citizen/permanent resident"],
      deadline: "2024-01-15",
      fieldOfStudy: ["Any field"],
      academicLevel: ["bachelor"],
      applyUrl: "https://www.apiasf.org/scholarship_apiasf.html",
      matchScore: 0,
      matchReason: ""
    },
    {
      id: "davidson-fellows",
      title: "Davidson Fellows Scholarship",
      provider: "Davidson Institute",
      amount: "$50,000",
      country: "United States",
      description: "Recognizing extraordinary young people who have completed significant projects in STEM, literature, music, or philosophy.",
      eligibility: ["Under 18", "Significant project/research", "Exceptional achievement", "US resident"],
      deadline: "2024-02-14",
      fieldOfStudy: ["STEM", "Literature", "Music", "Philosophy"],
      academicLevel: ["high-school", "bachelor"],
      applyUrl: "https://www.davidsongifted.org/fellows-scholarship",
      matchScore: 0,
      matchReason: ""
    },
    {
      id: "coca-cola-scholars",
      title: "Coca-Cola Scholars Program",
      provider: "The Coca-Cola Foundation",
      amount: "$20,000",
      country: "United States",
      description: "Recognizing high school seniors for their capacity to lead and serve, as well as their commitment to making a significant impact on their schools and communities.",
      eligibility: ["High school senior", "3.0+ GPA", "US citizen/permanent resident", "Leadership/service"],
      deadline: "2024-10-31",
      fieldOfStudy: ["Any field"],
      academicLevel: ["bachelor"],
      applyUrl: "https://www.coca-colascholarsfoundation.org/",
      matchScore: 0,
      matchReason: ""
    }
  ];

  // Calculate match scores based on user profile
  return allScholarships.map(scholarship => ({
    ...scholarship,
    matchScore: calculateScholarshipMatch(scholarship, userProfile),
    matchReason: generateMatchReason(scholarship, userProfile)
  })).sort((a, b) => b.matchScore - a.matchScore);
}

function calculateScholarshipMatch(scholarship: any, userProfile: any): number {
  let score = 0;

  // Field of study match
  if (userProfile?.fieldOfStudy && scholarship.fieldOfStudy.includes("Any field")) {
    score += 20;
  } else if (userProfile?.fieldOfStudy && scholarship.fieldOfStudy.some((field: string) => 
    field.toLowerCase().includes(userProfile.fieldOfStudy.toLowerCase()) ||
    userProfile.fieldOfStudy.toLowerCase().includes(field.toLowerCase())
  )) {
    score += 40;
  }

  // Academic level match
  if (userProfile?.academicLevel && scholarship.academicLevel.includes(userProfile.academicLevel)) {
    score += 30;
  }

  // Skills alignment for tech scholarships
  if (userProfile?.skills && scholarship.fieldOfStudy.some((field: string) => 
    field.toLowerCase().includes('computer') || field.toLowerCase().includes('engineering')
  )) {
    const techSkills = userProfile.skills.filter((skill: string) => 
      ['JavaScript', 'Python', 'Java', 'React', 'Node.js'].includes(skill)
    );
    if (techSkills.length > 0) {
      score += 20;
    }
  }

  // Location match (US scholarships)
  if (userProfile?.location && userProfile.location.toLowerCase().includes('us')) {
    score += 10;
  }

  return Math.min(score, 100);
}

function generateMatchReason(scholarship: any, userProfile: any): string {
  const reasons = [];

  if (userProfile?.fieldOfStudy && scholarship.fieldOfStudy.some((field: string) => 
    field.toLowerCase().includes(userProfile.fieldOfStudy.toLowerCase())
  )) {
    reasons.push(`Your ${userProfile.fieldOfStudy} background aligns with this scholarship's focus areas`);
  }

  if (userProfile?.academicLevel && scholarship.academicLevel.includes(userProfile.academicLevel)) {
    reasons.push(`This scholarship supports ${userProfile.academicLevel} level students like you`);
  }

  if (userProfile?.skills && scholarship.fieldOfStudy.some((field: string) => 
    field.toLowerCase().includes('computer')
  )) {
    reasons.push("Your technical skills make you a strong candidate for this technology-focused scholarship");
  }

  if (reasons.length === 0) {
    reasons.push("This scholarship has broad eligibility criteria that may match your profile");
  }

  return reasons.join(". ");
}
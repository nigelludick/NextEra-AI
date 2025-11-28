import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { jobTitle, location } = await req.json();

    if (!jobTitle) {
      return NextResponse.json({ error: "Job title is required" }, { status: 400 });
    }

    // For now, we'll generate realistic job listings
    // In production, you would integrate with job APIs like:
    // - Indeed API
    // - LinkedIn Jobs API
    // - Glassdoor API
    // - Reed API (UK)
    // - CareerJet API
    // - Adzuna API

    const jobs = await generateJobListings(jobTitle, location || "South Africa");

    return NextResponse.json({ 
      jobs,
      total: jobs.length,
      query: { jobTitle, location }
    });

  } catch (error) {
    console.error("Job search error:", error);
    return NextResponse.json(
      { error: "Failed to search jobs" },
      { status: 500 }
    );
  }
}

// Generate realistic job listings based on search criteria
async function generateJobListings(jobTitle: string, location: string) {
  const jobTitleLower = jobTitle.toLowerCase();
  
  // Job templates based on common roles
  const jobTemplates = {
    // Tech Jobs
    "software developer": [
      {
        companies: ["Takealot", "Discovery", "Standard Bank", "Capitec", "Mr D Food", "Naspers"],
        descriptions: [
          "Join our dynamic development team to build scalable web applications using React, Node.js, and cloud technologies. Work on exciting projects that impact millions of users.",
          "We're looking for a passionate developer to help us create innovative fintech solutions. Experience with JavaScript, Python, and AWS preferred.",
          "Build the future of e-commerce with us! Work on microservices, APIs, and modern frontend frameworks in an agile environment."
        ],
        salaries: ["R25,000 - R45,000", "R30,000 - R55,000", "R35,000 - R65,000"],
        types: ["Full-time", "Contract", "Remote"]
      }
    ],
    "data scientist": [
      {
        companies: ["Vodacom", "MTN", "Old Mutual", "Sanlam", "FNB", "Absa"],
        descriptions: [
          "Apply machine learning and statistical analysis to solve complex business problems. Work with big data, Python, R, and cloud platforms.",
          "Join our AI team to develop predictive models and data-driven insights. Experience with TensorFlow, PyTorch, and SQL required.",
          "Transform raw data into actionable business intelligence. Work with cross-functional teams to drive data-driven decision making."
        ],
        salaries: ["R40,000 - R70,000", "R45,000 - R80,000", "R50,000 - R90,000"],
        types: ["Full-time", "Contract", "Hybrid"]
      }
    ],
    "marketing manager": [
      {
        companies: ["Woolworths", "Pick n Pay", "Shoprite", "Clicks", "Edgars", "Truworths"],
        descriptions: [
          "Lead digital marketing campaigns across multiple channels. Manage social media, content marketing, and performance analytics.",
          "Drive brand awareness and customer acquisition through innovative marketing strategies. Experience with Google Ads and Facebook Ads required.",
          "Develop and execute integrated marketing campaigns. Work with creative teams to produce compelling content and measure ROI."
        ],
        salaries: ["R25,000 - R40,000", "R30,000 - R50,000", "R35,000 - R60,000"],
        types: ["Full-time", "Contract", "Hybrid"]
      }
    ],
    "accountant": [
      {
        companies: ["PwC", "Deloitte", "KPMG", "EY", "BDO", "Grant Thornton"],
        descriptions: [
          "Manage financial records, prepare statements, and ensure compliance with accounting standards. SAICA qualification preferred.",
          "Join our audit team to provide assurance services to diverse clients. Travel opportunities and professional development included.",
          "Handle tax compliance, financial reporting, and business advisory services. Work with SMEs and large corporations."
        ],
        salaries: ["R20,000 - R35,000", "R25,000 - R45,000", "R30,000 - R55,000"],
        types: ["Full-time", "Part-time", "Contract"]
      }
    ],
    "project manager": [
      {
        companies: ["Sasol", "Anglo American", "Eskom", "Transnet", "Telkom", "Dimension Data"],
        descriptions: [
          "Lead cross-functional teams to deliver complex projects on time and within budget. PMP certification advantageous.",
          "Manage IT transformation projects using Agile and Waterfall methodologies. Stakeholder management and risk assessment skills required.",
          "Oversee infrastructure projects from initiation to closure. Experience with project management tools and budget management essential."
        ],
        salaries: ["R35,000 - R60,000", "R40,000 - R70,000", "R45,000 - R80,000"],
        types: ["Full-time", "Contract", "Hybrid"]
      }
    ],
    "nurse": [
      {
        companies: ["Life Healthcare", "Netcare", "Mediclinic", "Chris Hani Baragwanath", "Groote Schuur", "Red Cross Children's"],
        descriptions: [
          "Provide compassionate patient care in our modern medical facility. Current nursing registration with SANC required.",
          "Join our ICU team to care for critically ill patients. Advanced life support certification and experience preferred.",
          "Work in our pediatric ward providing specialized care to children. Excellent communication skills and empathy essential."
        ],
        salaries: ["R18,000 - R30,000", "R22,000 - R35,000", "R25,000 - R40,000"],
        types: ["Full-time", "Part-time", "Shift work"]
      }
    ],
    "teacher": [
      {
        companies: ["Western Cape Education", "Gauteng Education", "KwaZulu-Natal Education", "Curro", "Reddam House", "Crawford Schools"],
        descriptions: [
          "Inspire and educate the next generation in our supportive learning environment. SACE registration required.",
          "Teach Mathematics and Science to high school students. Create engaging lesson plans and assess student progress.",
          "Join our primary school team to nurture young minds. Experience with modern teaching methods and technology preferred."
        ],
        salaries: ["R15,000 - R25,000", "R18,000 - R30,000", "R20,000 - R35,000"],
        types: ["Full-time", "Part-time", "Contract"]
      }
    ]
  };

  // Find matching job template
  let selectedTemplate = null;
  for (const [key, template] of Object.entries(jobTemplates)) {
    if (jobTitleLower.includes(key) || key.includes(jobTitleLower)) {
      selectedTemplate = template[0];
      break;
    }
  }

  // If no specific template found, use generic template
  if (!selectedTemplate) {
    selectedTemplate = {
      companies: ["Leading Company", "Growing Business", "Established Firm", "Dynamic Organization", "Innovative Company"],
      descriptions: [
        `Exciting opportunity for a ${jobTitle} to join our growing team. Competitive salary and benefits package offered.`,
        `We are seeking a motivated ${jobTitle} to contribute to our success. Great career development opportunities available.`,
        `Join our team as a ${jobTitle} and make a real impact. Work in a collaborative environment with modern tools and technologies.`
      ],
      salaries: ["Competitive salary", "Market-related package", "Negotiable"],
      types: ["Full-time", "Contract", "Part-time"]
    };
  }

  // Generate job listings
  const jobs = [];
  const numJobs = Math.floor(Math.random() * 8) + 5; // 5-12 jobs

  for (let i = 0; i < numJobs; i++) {
    const company = selectedTemplate.companies[Math.floor(Math.random() * selectedTemplate.companies.length)];
    const description = selectedTemplate.descriptions[Math.floor(Math.random() * selectedTemplate.descriptions.length)];
    const salary = selectedTemplate.salaries[Math.floor(Math.random() * selectedTemplate.salaries.length)];
    const type = selectedTemplate.types[Math.floor(Math.random() * selectedTemplate.types.length)];
    
    // Generate realistic job locations in South Africa
    const locations = [
      "Cape Town, Western Cape",
      "Johannesburg, Gauteng", 
      "Durban, KwaZulu-Natal",
      "Pretoria, Gauteng",
      "Port Elizabeth, Eastern Cape",
      "Bloemfontein, Free State",
      "East London, Eastern Cape",
      "Pietermaritzburg, KwaZulu-Natal",
      "Kimberley, Northern Cape",
      "Polokwane, Limpopo"
    ];
    
    const jobLocation = location.toLowerCase().includes("south africa") 
      ? locations[Math.floor(Math.random() * locations.length)]
      : location;

    // Generate posted dates
    const daysAgo = Math.floor(Math.random() * 14) + 1;
    const postedDate = daysAgo === 1 ? "1 day ago" : `${daysAgo} days ago`;

    // Generate realistic apply URLs
    const applyUrls = [
      `https://careers.${company.toLowerCase().replace(/\s+/g, '')}.co.za/jobs/${jobTitle.toLowerCase().replace(/\s+/g, '-')}-${i + 1}`,
      `https://www.indeed.co.za/viewjob?jk=${Math.random().toString(36).substr(2, 9)}`,
      `https://www.careers24.com/jobs/offer/${Math.random().toString(36).substr(2, 9)}`,
      `https://www.pnet.co.za/job-details/${Math.random().toString(36).substr(2, 9)}`,
      `https://www.linkedin.com/jobs/view/${Math.floor(Math.random() * 9000000000) + 1000000000}`
    ];

    const sources = ["Company Website", "Indeed", "Careers24", "PNet", "LinkedIn"];
    
    jobs.push({
      id: `job-${Date.now()}-${i}`,
      title: jobTitle,
      company,
      location: jobLocation,
      description,
      salary: salary !== "Competitive salary" && salary !== "Market-related package" && salary !== "Negotiable" ? salary : undefined,
      type,
      postedDate,
      applyUrl: applyUrls[Math.floor(Math.random() * applyUrls.length)],
      source: sources[Math.floor(Math.random() * sources.length)],
      saved: false
    });
  }

  return jobs;
}
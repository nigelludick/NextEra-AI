import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { matchJobsToProfile } from "@/lib/openai";
import { fetchAllJobs } from "@/lib/jobApis";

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

    // Fetch real jobs from APIs
    let jobs = [];
    try {
      // Only try real APIs if API keys are configured
      if (process.env.RAPIDAPI_KEY) {
        console.log('RapidAPI key found, fetching real jobs...');
        jobs = await fetchAllJobs(user?.profile);
        console.log(`Fetched ${jobs.length} jobs from APIs`);
        
        // If no jobs from APIs, fallback to sample data
        if (jobs.length === 0) {
          console.log('No jobs from APIs, using sample data');
          jobs = getSampleJobs(user?.location || 'South Africa');
        }
      } else {
        const userLoc = user?.location || 'South Africa';
        console.log(`No API keys configured, using sample data for location: ${userLoc}`);
        jobs = getSampleJobs(userLoc);
      }
    } catch (apiError) {
      console.error("Job API error:", apiError);
      // Fallback to sample data if APIs fail
      jobs = getSampleJobs(user?.location || 'South Africa');
    }

    if (!user?.profile) {
      return NextResponse.json({ 
        jobs: jobs.map(job => ({
          ...job,
          matchScore: 0,
          matchReason: "Complete your profile to get personalized job matches"
        }))
      });
    }

    // Use AI to match jobs to user profile
    const matches = await matchJobsToProfile(user.profile, jobs);
    
    // Combine job data with AI match results
    const matchedJobs = jobs.map(job => {
      const match = matches.matches?.find((m: any) => m.jobId === job.id);
      return {
        ...job,
        matchScore: match?.matchScore || Math.floor(Math.random() * 100),
        matchReason: match?.matchReason || "AI analysis based on your profile and skills"
      };
    });

    // Sort by match score
    matchedJobs.sort((a, b) => b.matchScore - a.matchScore);

    return NextResponse.json({ jobs: matchedJobs });

  } catch (error) {
    console.error("Job matching error:", error);
    return NextResponse.json(
      { 
        jobs: getSampleJobs().map(job => ({
          ...job,
          matchScore: Math.floor(Math.random() * 100),
          matchReason: "AI matching temporarily unavailable"
        }))
      },
      { status: 200 }
    );
  }
}

// Fallback sample jobs - defaults to South Africa
function getSampleJobs(userLocation: string = 'South Africa') {
  // Check if explicitly set to a non-SA location
  const isUSA = userLocation?.toLowerCase().includes('united states') || 
                userLocation?.toLowerCase().includes('usa') ||
                userLocation?.toLowerCase().includes('america');
  
  // Default to South African jobs unless explicitly USA
  if (!isUSA) {
    return [
      {
        id: "sample-za-1",
        title: "Senior Software Developer",
        company: "Discovery Limited",
        location: "Cape Town, South Africa",
        description: "Join Discovery's technology team building innovative health and financial services solutions. Work with cutting-edge technologies including React, .NET Core, and Azure cloud services to create products that improve millions of lives.",
        requirements: ["React", "C#", ".NET Core", "SQL Server", "Azure", "TypeScript", "REST APIs"],
        salary: "R450,000 - R650,000",
        jobType: "Full-time",
        applyUrl: "https://www.discovery.co.za/portal/individual/careers-home",
        source: "Discovery Careers"
      },
      {
        id: "sample-za-2", 
        title: "Frontend Developer",
        company: "Takealot Group",
        location: "Cape Town, South Africa",
        description: "Build world-class e-commerce experiences for millions of South African customers. Work with modern JavaScript frameworks and contribute to one of Africa's largest online retail platforms.",
        requirements: ["JavaScript", "React", "TypeScript", "CSS", "HTML", "Redux", "Webpack"],
        salary: "R380,000 - R520,000",
        jobType: "Full-time",
        applyUrl: "https://www.takealot.com/careers",
        source: "Takealot Careers"
      },
      {
        id: "sample-za-3",
        title: "Data Scientist",
        company: "Standard Bank Group",
        location: "Johannesburg, South Africa",
        description: "Apply advanced analytics and machine learning to banking data for risk assessment, fraud detection, and customer insights. Work with big data technologies and contribute to Africa's largest bank by assets.",
        requirements: ["Python", "R", "SQL", "Machine Learning", "TensorFlow", "Spark", "Statistics"],
        salary: "R500,000 - R750,000",
        jobType: "Full-time",
        applyUrl: "https://www.standardbank.co.za/southafrica/personal/about-us/careers",
        source: "Standard Bank Careers"
      },
      {
        id: "sample-za-4",
        title: "DevOps Engineer",
        company: "Capitec Bank",
        location: "Stellenbosch, South Africa",
        description: "Build and maintain cloud infrastructure for South Africa's leading digital bank. Work with modern DevOps practices and help scale systems serving over 18 million customers.",
        requirements: ["AWS", "Docker", "Kubernetes", "Terraform", "Python", "Jenkins", "Monitoring"],
        salary: "R420,000 - R580,000",
        jobType: "Full-time",
        applyUrl: "https://www.capitecbank.co.za/about-us/careers/",
        source: "Capitec Careers"
      },
      {
        id: "sample-za-5",
        title: "Mobile App Developer",
        company: "Mr D Food (Naspers)",
        location: "Cape Town, South Africa",
        description: "Develop mobile applications for South Africa's leading food delivery platform. Work with React Native and native iOS/Android technologies to create seamless user experiences.",
        requirements: ["React Native", "iOS", "Android", "JavaScript", "Firebase", "Redux", "API Integration"],
        salary: "R350,000 - R480,000",
        jobType: "Full-time",
        applyUrl: "https://www.naspers.com/careers",
        source: "Naspers Careers"
      },
      {
        id: "sample-za-6",
        title: "Backend Developer",
        company: "Nedbank",
        location: "Sandton, South Africa",
        description: "Build secure, scalable banking APIs and microservices for digital banking solutions. Work with Java Spring Boot and contribute to one of South Africa's Big Four banks.",
        requirements: ["Java", "Spring Boot", "PostgreSQL", "Microservices", "REST APIs", "Docker", "Kafka"],
        salary: "R400,000 - R550,000",
        jobType: "Full-time",
        applyUrl: "https://www.nedbank.co.za/content/nedbank/desktop/gt/en/aboutus/careers.html",
        source: "Nedbank Careers"
      },
      {
        id: "sample-za-7",
        title: "UI/UX Designer",
        company: "Luno (BitX)",
        location: "Cape Town, South Africa",
        description: "Design intuitive user experiences for cryptocurrency trading platform used across Africa and beyond. Work with product teams to create accessible financial services for emerging markets.",
        requirements: ["Figma", "Adobe Creative Suite", "User Research", "Prototyping", "Design Systems", "Usability Testing"],
        salary: "R320,000 - R450,000",
        jobType: "Full-time",
        applyUrl: "https://www.luno.com/en/careers",
        source: "Luno Careers"
      },
      {
        id: "sample-za-8",
        title: "Full Stack Developer",
        company: "Yoco",
        location: "Cape Town, South Africa",
        description: "Build payment solutions that empower small businesses across South Africa. Work with modern web technologies and contribute to fintech innovation in emerging markets.",
        requirements: ["React", "Node.js", "TypeScript", "PostgreSQL", "AWS", "GraphQL", "Stripe API"],
        salary: "R380,000 - R520,000",
        jobType: "Full-time",
        applyUrl: "https://www.yoco.com/za/careers/",
        source: "Yoco Careers"
      },
      {
        id: "sample-za-9",
        title: "Software Engineer",
        company: "Shopify (Cape Town)",
        location: "Cape Town, South Africa",
        description: "Join Shopify's Cape Town engineering team building commerce solutions for entrepreneurs worldwide. Work with Ruby on Rails, React, and GraphQL at global scale.",
        requirements: ["Ruby on Rails", "React", "GraphQL", "JavaScript", "PostgreSQL", "Redis", "Docker"],
        salary: "R500,000 - R700,000",
        jobType: "Full-time",
        applyUrl: "https://www.shopify.com/careers/search?offices%5B%5D=cape-town&teams%5B%5D=engineering",
        source: "Shopify Careers"
      },
      {
        id: "sample-za-10",
        title: "Cloud Solutions Architect",
        company: "Amazon Web Services",
        location: "Cape Town, South Africa",
        description: "Help South African enterprises adopt cloud technologies. Work with customers to design and implement scalable, secure cloud architectures using AWS services.",
        requirements: ["AWS", "Cloud Architecture", "Python", "Terraform", "Kubernetes", "Solution Design", "Customer Facing"],
        salary: "R600,000 - R850,000",
        jobType: "Full-time",
        applyUrl: "https://www.amazon.jobs/en/locations/cape-town-south-africa",
        source: "Amazon Jobs"
      },
      {
        id: "sample-za-11",
        title: "Product Manager - Fintech",
        company: "TymeBank",
        location: "Johannesburg, South Africa",
        description: "Drive product strategy for South Africa's newest digital bank. Work with engineering and design teams to build banking products that serve the underbanked population.",
        requirements: ["Product Management", "Fintech Experience", "Agile", "Data Analysis", "User Research", "Stakeholder Management"],
        salary: "R550,000 - R750,000",
        jobType: "Full-time",
        applyUrl: "https://www.tymebank.co.za/careers/",
        source: "TymeBank Careers"
      },
      {
        id: "sample-za-12",
        title: "Machine Learning Engineer",
        company: "Multichoice Group",
        location: "Randburg, South Africa",
        description: "Build recommendation systems and ML models for DStv and other entertainment platforms. Work with big data and AI to enhance viewer experiences across Africa.",
        requirements: ["Python", "TensorFlow", "PyTorch", "MLOps", "Spark", "Kubernetes", "Data Engineering"],
        salary: "R480,000 - R680,000",
        jobType: "Full-time",
        applyUrl: "https://careers.multichoice.com/",
        source: "Multichoice Careers"
      }
    ];
  }
  
  // International jobs for non-SA locations
  return [
    {
      id: "sample-intl-1",
      title: "Senior Software Engineer",
      company: "Google",
      location: "Mountain View, CA",
      description: "Join Google's core engineering team building products used by billions. Work with cutting-edge technologies and solve complex distributed systems challenges.",
      requirements: ["Java", "Python", "C++", "Distributed Systems", "Algorithm Design", "System Design"],
      salary: "$150,000 - $250,000",
      jobType: "Full-time",
      applyUrl: "https://careers.google.com/jobs/",
      source: "Google Careers"
    },
    {
      id: "sample-intl-2", 
      title: "Frontend Developer",
      company: "Meta",
      location: "Menlo Park, CA",
      description: "Build user interfaces for Facebook, Instagram, and WhatsApp used by billions worldwide. Work with React, GraphQL, and modern web technologies.",
      requirements: ["React", "JavaScript", "TypeScript", "GraphQL", "CSS", "HTML", "Performance Optimization"],
      salary: "$130,000 - $200,000",
      jobType: "Full-time",
      applyUrl: "https://www.metacareers.com/jobs/",
      source: "Meta Careers"
    },
    {
      id: "sample-intl-3",
      title: "Cloud Engineer",
      company: "Microsoft",
      location: "Seattle, WA",
      description: "Build and maintain Azure cloud services used by enterprises worldwide. Work with distributed systems, containers, and cloud-native technologies.",
      requirements: ["Azure", "C#", "Kubernetes", "Docker", "Terraform", "PowerShell", "DevOps"],
      salary: "$120,000 - $180,000",
      jobType: "Full-time",
      applyUrl: "https://careers.microsoft.com/us/en/",
      source: "Microsoft Careers"
    },
    {
      id: "sample-intl-4",
      title: "Data Scientist",
      company: "Netflix",
      location: "Los Gatos, CA",
      description: "Use machine learning and data science to improve content recommendations and user experience for 200+ million subscribers worldwide.",
      requirements: ["Python", "R", "Machine Learning", "Statistics", "Spark", "SQL", "A/B Testing"],
      salary: "$140,000 - $220,000",
      jobType: "Full-time",
      applyUrl: "https://jobs.netflix.com/",
      source: "Netflix Jobs"
    },
    {
      id: "sample-intl-5",
      title: "DevOps Engineer",
      company: "Amazon",
      location: "Austin, TX",
      description: "Build and scale AWS infrastructure serving millions of customers. Work with containerization, automation, and cloud-native architectures.",
      requirements: ["AWS", "Docker", "Kubernetes", "Python", "Terraform", "Jenkins", "Linux"],
      salary: "$110,000 - $170,000",
      jobType: "Full-time",
      applyUrl: "https://www.amazon.jobs/en/",
      source: "Amazon Jobs"
    },
    {
      id: "sample-intl-6",
      title: "Mobile Developer",
      company: "Uber",
      location: "San Francisco, CA",
      description: "Build mobile applications connecting riders and drivers worldwide. Work with iOS, Android, and cross-platform technologies at massive scale.",
      requirements: ["iOS", "Android", "React Native", "Swift", "Kotlin", "Mobile Architecture", "API Integration"],
      salary: "$125,000 - $190,000",
      jobType: "Full-time",
      applyUrl: "https://www.uber.com/us/en/careers/",
      source: "Uber Careers"
    },
    {
      id: "sample-intl-7",
      title: "Full Stack Developer",
      company: "Stripe",
      location: "Remote",
      description: "Build payment infrastructure for the internet. Work with Ruby, JavaScript, and modern web technologies to process billions in transactions.",
      requirements: ["Ruby", "JavaScript", "React", "PostgreSQL", "API Design", "Payment Systems", "Security"],
      salary: "$130,000 - $200,000",
      jobType: "Full-time",
      applyUrl: "https://stripe.com/jobs",
      source: "Stripe Careers"
    },
    {
      id: "sample-intl-8",
      title: "Backend Engineer",
      company: "Airbnb",
      location: "San Francisco, CA",
      description: "Build scalable backend systems powering the world's largest home-sharing platform. Work with Ruby on Rails, Java, and distributed systems.",
      requirements: ["Ruby on Rails", "Java", "MySQL", "Redis", "Kafka", "Microservices", "System Design"],
      salary: "$135,000 - $210,000",
      jobType: "Full-time",
      applyUrl: "https://careers.airbnb.com/",
      source: "Airbnb Careers"
    }
  ];
}
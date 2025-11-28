import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateCoverLetter } from "@/lib/openai";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { type, jobTitle, companyName, jobDescription, tone } = await req.json();

    // Get user profile for personalization
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: { profile: true }
    });

    const userProfile = {
      name: user?.name || "User",
      email: user?.email,
      location: user?.location,
      careerGoals: user?.careerGoals,
      skills: user?.profile?.skills || [],
      education: user?.profile?.education,
      experience: user?.profile?.experience
    };

    const jobDetails = {
      title: jobTitle,
      company: companyName,
      description: jobDescription,
      type: type
    };

    // Generate different types of letters based on type
    let systemPrompt = "";
    let userPrompt = "";

    switch (type) {
      case "cover-letter":
        systemPrompt = `You are an expert cover letter writer. Write a compelling, professional cover letter that highlights the candidate's relevant skills and experience. Use a ${tone} tone.`;
        userPrompt = `Write a cover letter for the position of ${jobTitle} at ${companyName}. 

Job Description: ${jobDescription}

Candidate Profile: ${JSON.stringify(userProfile)}

Make it personalized, specific, and compelling. Include:
1. Strong opening that grabs attention
2. Relevant skills and experience alignment
3. Why they want to work at this company
4. Professional closing with call to action`;
        break;

      case "motivation-letter":
        systemPrompt = `You are an expert at writing motivation letters for internships and academic programs. Write a compelling letter that shows passion and fit. Use a ${tone} tone.`;
        userPrompt = `Write a motivation letter for ${jobTitle} at ${companyName}.

Requirements/Description: ${jobDescription}

Candidate Profile: ${JSON.stringify(userProfile)}

Focus on:
1. Motivation and passion for the field
2. Relevant academic background and skills
3. Career goals alignment
4. What they can contribute`;
        break;

      case "scholarship-essay":
        systemPrompt = `You are an expert at writing scholarship application essays. Write a compelling essay that demonstrates merit, need, and potential impact. Use a ${tone} tone.`;
        userPrompt = `Write a scholarship application essay for ${jobTitle} from ${companyName}.

Scholarship Criteria: ${jobDescription}

Candidate Profile: ${JSON.stringify(userProfile)}

Address:
1. Academic achievements and goals
2. Financial need (if applicable)
3. Community involvement and leadership
4. How the scholarship will help achieve goals
5. Future impact and contribution to society`;
        break;

      case "statement-of-purpose":
        systemPrompt = `You are an expert at writing statements of purpose for academic applications. Write a clear, focused statement that demonstrates academic readiness and research interests. Use a ${tone} tone.`;
        userPrompt = `Write a statement of purpose for ${jobTitle} at ${companyName}.

Program Requirements: ${jobDescription}

Candidate Profile: ${JSON.stringify(userProfile)}

Include:
1. Academic background and preparation
2. Research interests and experience
3. Career goals and how this program fits
4. Specific faculty or resources of interest
5. Long-term contribution to the field`;
        break;

      default:
        systemPrompt = `You are an expert writer. Create a professional application letter with a ${tone} tone.`;
        userPrompt = `Write an application letter for ${jobTitle} at ${companyName} based on: ${jobDescription}`;
    }

    const letter = await generateCoverLetter(
      { systemPrompt, userPrompt },
      userProfile,
      tone
    );

    // Save the generated application
    await prisma.application.create({
      data: {
        userId: session.user.id,
        type: type,
        title: `${type} - ${jobTitle} at ${companyName}`,
        content: letter || "",
        targetId: `${companyName}-${jobTitle}`
      }
    });

    return NextResponse.json({ 
      success: true, 
      letter: letter 
    });

  } catch (error) {
    console.error("Application generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate application letter" },
      { status: 500 }
    );
  }
}
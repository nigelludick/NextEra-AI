import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { generateResumeContent } from "@/lib/openai";
import { getResumeTemplate } from "@/lib/resumeTemplates";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { template: templateId, ...resumeData } = await req.json();
    
    // Get template configuration
    const template = templateId ? getResumeTemplate(templateId) : null;
    
    // Generate AI-enhanced content based on template guidelines
    const templateGuidelines = template ? `
      Template: ${template.name}
      Writing Style: ${template.toneGuidelines.style}
      Voice: ${template.toneGuidelines.voice}
      Preferred Keywords: ${template.toneGuidelines.keywords.join(', ')}
      Avoid: ${template.toneGuidelines.avoid.join(', ')}
      Max Bullet Length: ${template.formatting.maxBulletLength} lines
      Section Order: ${template.sections.order.join(' → ')}
    ` : '';

    const aiPrompt = `
      Enhance this resume data with professional language and formatting:
      
      ${templateGuidelines}
      
      Personal Info: ${JSON.stringify(resumeData.personalInfo)}
      Experience: ${JSON.stringify(resumeData.experience)}
      Education: ${JSON.stringify(resumeData.education)}
      Skills: ${resumeData.skills}
      
      Please return the enhanced resume in the same JSON structure but with:
      1. Professional summary rewritten according to template style
      2. Experience descriptions enhanced with appropriate action verbs
      3. Skills organized and optimized
      4. Content tailored to template guidelines
    `;

    const enhancedContent = await generateResumeContent(aiPrompt);
    
    // Parse the AI response and merge with original data
    let enhancedResume = resumeData;
    
    try {
      const aiResponse = JSON.parse(enhancedContent || "{}");
      enhancedResume = { ...resumeData, ...aiResponse };
    } catch (parseError) {
      // If AI response isn't valid JSON, enhance specific fields
      if (enhancedContent) {
        enhancedResume.personalInfo.summary = enhancedContent.substring(0, 300);
      }
    }

    return NextResponse.json({ 
      success: true, 
      resume: enhancedResume 
    });

  } catch (error) {
    console.error("Resume generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate resume" },
      { status: 500 }
    );
  }
}
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const jobData = await req.json();

    // First, create or get the job
    const job = await prisma.job.upsert({
      where: { id: jobData.id },
      update: {},
      create: {
        id: jobData.id,
        title: jobData.title,
        company: jobData.company,
        location: jobData.location || "",
        description: jobData.description || "",
        requirements: Array.isArray(jobData.requirements) 
          ? jobData.requirements.join(', ') 
          : (jobData.requirements || ""),
        salary: jobData.salary || "",
        jobType: jobData.jobType || "full-time",
        applyUrl: jobData.applyUrl,
        source: jobData.source || "Manual"
      }
    });

    // Then save it for the user
    const savedJob = await prisma.savedJob.create({
      data: {
        userId: session.user.id,
        jobId: job.id,
        title: jobData.title,
        company: jobData.company,
        location: jobData.location,
        matchScore: jobData.matchScore,
        matchReason: jobData.matchReason
      }
    });

    return NextResponse.json({ success: true, savedJob });

  } catch (error: any) {
    // Check if already saved
    if (error.code === 'P2002') {
      return NextResponse.json({ 
        success: true, 
        message: "Job already saved" 
      });
    }
    
    console.error("Save job error:", error);
    return NextResponse.json(
      { error: "Failed to save job" },
      { status: 500 }
    );
  }
}